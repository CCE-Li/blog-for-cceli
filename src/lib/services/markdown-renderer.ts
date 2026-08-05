import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";

const markdownParser = new MarkdownIt({
	highlight(code, language) {
		return renderCodeBlock(code, language);
	},
	html: true,
	linkify: true,
	typographer: true,
});

function escapeHtml(value: string) {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");
}

function slugifyHeading(text: string) {
	return (
		text
			.toLowerCase()
			.trim()
			.replace(/[^\p{L}\p{N}\s-]/gu, "")
			.replace(/\s+/g, "-")
			.replace(/-+/g, "-") || "heading"
	);
}

function renderCopyButton() {
	return `<button class="copy-btn" type="button" aria-label="Copy code">
  <span class="copy-btn-icon copy-icon">⧉</span>
  <span class="copy-btn-icon success-icon">✓</span>
</button>`;
}

function renderCodeBlock(code: string, language = "") {
	const normalizedLanguage = language.trim() || "text";
	const escapedCode = escapeHtml(code).replace(/\n$/, "");
	const lines = escapedCode.split("\n");
	const renderedLines = lines
		.map((line) => `<span class="line"><span>${line || " "}</span></span>`)
		.join("\n");

	return `<div class="expressive-code"><figure class="frame not-content"><figcaption class="header"><span class="title">${escapeHtml(normalizedLanguage)}</span></figcaption><pre data-language="${escapeHtml(normalizedLanguage)}"><code>${renderedLines}</code></pre>${renderCopyButton()}</figure></div>`;
}

markdownParser.renderer.rules.heading_open = (
	tokens,
	index,
	options,
	_env,
	self,
) => {
	const token = tokens[index];
	const inline = tokens[index + 1];
	const title = inline?.content ?? "";
	const slug = slugifyHeading(title);
	token.attrSet("id", slug);
	return self.renderToken(tokens, index, options);
};

export function renderMarkdownToHtml(content: string) {
	return sanitizeHtml(markdownParser.render(content), {
		allowedAttributes: {
			...sanitizeHtml.defaults.allowedAttributes,
			a: ["href", "name", "target", "rel"],
			button: ["aria-label", "class", "type"],
			code: ["class"],
			div: ["class"],
			figcaption: ["class"],
			figure: ["class"],
			h1: ["id"],
			h2: ["id"],
			h3: ["id"],
			h4: ["id"],
			h5: ["id"],
			h6: ["id"],
			img: ["src", "alt", "title", "width", "height"],
			pre: ["class", "data-language"],
			span: ["class"],
		},
		allowedTags: sanitizeHtml.defaults.allowedTags.concat([
			"button",
			"figcaption",
			"figure",
			"img",
		]),
	});
}
