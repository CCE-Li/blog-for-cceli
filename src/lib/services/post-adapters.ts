import { getPostUrlBySlug } from "@utils/url-utils";
import type { MarkdownPostEntry, PostListItem } from "@/types/posts";

/**
 * 基于未渲染的原始 markdown 文本估算阅读统计（与 supabase 分支口径一致）：
 * - CJK 字符逐个计数，拉丁/数字单词按 token 计数
 * - 阅读时长按每 250 词约 1 分钟估算
 */
export function estimateStatsFromBody(body: string) {
	const compact = body.trim();
	const cjkMatches = compact.match(/[\u4e00-\u9fff]/g) ?? [];
	const wordMatches = compact
		.replace(/[\u4e00-\u9fff]/g, " ")
		.match(/[\p{L}\p{N}_]+/gu);
	const words = cjkMatches.length + (wordMatches?.length ?? 0);
	const minutes = Math.max(1, Math.ceil(words / 250));

	return { words, minutes };
}

/**
 * 从原始 markdown 文本提取摘要：优先使用 frontmatter summary，
 * 否则剥离代码块与常见 markdown 语法后截取前 160 字符。
 */
export function createExcerptFromBody(body: string, summary?: string) {
	if (summary) return summary;

	return body
		.replace(/```[\s\S]*?```/g, "")
		.replace(/[#>*_`\-[\]()]/g, "")
		.replace(/\s+/g, " ")
		.trim()
		.slice(0, 160);
}

export type MarkdownPostListItemOptions = {
	/**
	 * true 时对文章执行 entry.render() 获取精确的 words/minutes/excerpt
	 * （方案 A 的精确渲染路径，仅适合在分页后对当前页少量文章使用）；
	 * 默认 false 时基于 entry.body 近似估算，不触发全量 markdown 渲染（方案 B）。
	 */
	precise?: boolean;
};

export async function markdownEntryToPostListItem(
	entry: MarkdownPostEntry,
	options?: MarkdownPostListItemOptions,
): Promise<PostListItem> {
	const base = {
		source: "markdown" as const,
		id: entry.id,
		slug: entry.slug,
		title: entry.data.title,
		url: getPostUrlBySlug(entry.slug),
		published: entry.data.published,
		updated: entry.data.updated,
		tags: entry.data.tags,
		category: entry.data.category,
		image: entry.data.image,
		description: entry.data.description,
		draft: entry.data.draft,
		pinned: entry.data.pinned,
	};

	if (options?.precise) {
		const { remarkPluginFrontmatter } = await entry.render();
		return {
			...base,
			words: remarkPluginFrontmatter.words,
			minutes: remarkPluginFrontmatter.minutes,
			excerpt: remarkPluginFrontmatter.excerpt,
			entry,
		};
	}

	// 方案 B：基于 entry.body 近似，避免全量 markdown 渲染
	const { words, minutes } = estimateStatsFromBody(entry.body ?? "");
	const excerpt = createExcerptFromBody(entry.body ?? "", entry.data.description);

	return { ...base, words, minutes, excerpt };
}
