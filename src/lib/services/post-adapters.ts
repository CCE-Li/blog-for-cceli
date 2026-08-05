import { getPostUrlBySlug } from "@utils/url-utils";
import type { MarkdownPostEntry, PostListItem } from "@/types/posts";

export async function markdownEntryToPostListItem(
	entry: MarkdownPostEntry,
): Promise<PostListItem> {
	const { remarkPluginFrontmatter } = await entry.render();

	return {
		source: "markdown",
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
		words: remarkPluginFrontmatter.words,
		minutes: remarkPluginFrontmatter.minutes,
		excerpt: remarkPluginFrontmatter.excerpt,
		entry,
	};
}
