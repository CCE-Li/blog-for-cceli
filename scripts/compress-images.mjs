import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const rootDir = process.cwd();
const targetDirs = [
	path.join(rootDir, "public"),
	path.join(rootDir, "src"),
];
const supportedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const skipSegments = new Set(["node_modules", "dist", ".astro", ".git"]);
const maxParallel = 1;

async function walk(dir) {
	const entries = await fs.readdir(dir, { withFileTypes: true });
	const files = [];

	for (const entry of entries) {
		if (skipSegments.has(entry.name)) {
			continue;
		}

		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await walk(fullPath)));
			continue;
		}

		if (supportedExtensions.has(path.extname(entry.name).toLowerCase())) {
			files.push(fullPath);
		}
	}

	return files;
}

async function compressImage(filePath) {
	try {
		const extension = path.extname(filePath).toLowerCase();
		const before = (await fs.stat(filePath)).size;
		const image = sharp(filePath, { animated: false });

		let pipeline;
		switch (extension) {
			case ".jpg":
			case ".jpeg":
				pipeline = image.jpeg({ quality: 76, mozjpeg: true });
				break;
			case ".png":
				pipeline = image.png({ quality: 80, compressionLevel: 9, palette: true });
				break;
			case ".webp":
				pipeline = image.webp({ quality: 76, effort: 6 });
				break;
			default:
				return null;
		}

		const buffer = await pipeline.toBuffer();
		if (buffer.length >= before) {
			return {
				filePath,
				before,
				after: before,
				saved: 0,
				skipped: true,
			};
		}

		const tempPath = `${filePath}.tmp`;
		await fs.writeFile(tempPath, buffer);
		await fs.rename(tempPath, filePath);

		return {
			filePath,
			before,
			after: buffer.length,
			saved: before - buffer.length,
			skipped: false,
		};
	} catch (error) {
		return {
			filePath,
			before: 0,
			after: 0,
			saved: 0,
			skipped: true,
			error: error instanceof Error ? error.message : String(error),
		};
	}
}

function formatBytes(value) {
	if (value < 1024) return `${value} B`;
	if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
	return `${(value / (1024 * 1024)).toFixed(2)} MB`;
}

async function main() {
	const candidates = [];
	for (const dir of targetDirs) {
		candidates.push(...(await walk(dir)));
	}

	candidates.sort();
	const changed = [];
	const skipped = [];
	const failed = [];

	for (let i = 0; i < candidates.length; i += maxParallel) {
		const batch = candidates.slice(i, i + maxParallel);
		const results = await Promise.all(batch.map(compressImage));
		for (const result of results) {
			if (!result) continue;
			if (result.error) failed.push(result);
			else if (result.skipped) skipped.push(result);
			else changed.push(result);
		}
	}

	changed.sort((a, b) => b.saved - a.saved);

	const totalBefore = changed.reduce((sum, item) => sum + item.before, 0);
	const totalAfter = changed.reduce((sum, item) => sum + item.after, 0);
	const totalSaved = totalBefore - totalAfter;

	console.log(`Compressed ${changed.length} image(s), skipped ${skipped.length}, failed ${failed.length}.`);
	console.log(`Saved ${formatBytes(totalSaved)} (${totalBefore ? ((totalSaved / totalBefore) * 100).toFixed(1) : "0.0"}%).`);

	for (const item of changed.slice(0, 20)) {
		console.log(
			`${path.relative(rootDir, item.filePath)} | ${formatBytes(item.before)} -> ${formatBytes(item.after)} | -${formatBytes(item.saved)}`,
		);
	}

	for (const item of failed.slice(0, 20)) {
		console.log(`FAILED ${path.relative(rootDir, item.filePath)} | ${item.error}`);
	}
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
