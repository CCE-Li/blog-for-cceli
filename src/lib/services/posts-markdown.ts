import { getCollection } from "astro:content";
import type { MarkdownPostEntry, PostDetail, PostForList } from "@/types/posts";

export async function getMarkdownPosts(): Promise<MarkdownPostEntry[]> {
	return getCollection("posts", ({ data }) => {
		return import.meta.env.PROD ? data.draft !== true : true;
	});
}

export async function getRawSortedMarkdownPosts(): Promise<
	MarkdownPostEntry[]
> {
	const allBlogPosts = await getMarkdownPosts();

	return allBlogPosts.sort((a, b) => {
		if (a.data.pinned && !b.data.pinned) return -1;
		if (!a.data.pinned && b.data.pinned) return 1;

		const dateA = new Date(a.data.published);
		const dateB = new Date(b.data.published);
		return dateA > dateB ? -1 : 1;
	});
}

export async function getSortedMarkdownPosts(): Promise<MarkdownPostEntry[]> {
	const sorted = await getRawSortedMarkdownPosts();

	for (let i = 1; i < sorted.length; i++) {
		sorted[i].data.nextSlug = sorted[i - 1].slug;
		sorted[i].data.nextTitle = sorted[i - 1].data.title;
	}
	for (let i = 0; i < sorted.length - 1; i++) {
		sorted[i].data.prevSlug = sorted[i + 1].slug;
		sorted[i].data.prevTitle = sorted[i + 1].data.title;
	}

	return sorted;
}

export async function getSortedMarkdownPostsList(): Promise<PostForList[]> {
	const sortedFullPosts = await getRawSortedMarkdownPosts();

	return sortedFullPosts.map((post) => ({
		slug: post.slug,
		data: post.data,
	}));
}

export async function getMarkdownPostBySlug(
	slug: string,
): Promise<PostDetail | null> {
	const posts = await getSortedMarkdownPosts();
	const entry = posts.find((post) => post.slug === slug);

	if (!entry) return null;

	return {
		source: "markdown",
		id: entry.id,
		slug: entry.slug,
		title: entry.data.title,
		content: entry.body,
		summary: entry.data.description,
		cover: entry.data.image,
		published: entry.data.published,
		updated: entry.data.updated,
		tags: entry.data.tags,
		category: entry.data.category,
		pinned: entry.data.pinned,
		entry,
		nextSlug: entry.data.nextSlug,
		nextTitle: entry.data.nextTitle,
		prevSlug: entry.data.prevSlug,
		prevTitle: entry.data.prevTitle,
	};
}
