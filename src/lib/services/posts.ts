import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { getCategoryUrl } from "@utils/url-utils";
import { contentSource } from "@/config/content";
import { markdownEntryToPostListItem } from "@/lib/services/post-adapters";
import {
	getMarkdownPostBySlug,
	getMarkdownPosts,
	getRawSortedMarkdownPosts,
	getSortedMarkdownPosts,
	getSortedMarkdownPostsList,
} from "@/lib/services/posts-markdown";
import {
	getSupabasePostBySlug,
	getSupabasePostListItems,
	getSupabasePosts,
} from "@/lib/services/posts-supabase";
import type {
	Category,
	MarkdownPostEntry,
	PostDetail,
	PostForList,
	PostListItem,
	Tag,
} from "@/types/posts";

export async function getRawSortedPosts(): Promise<MarkdownPostEntry[]> {
	return getRawSortedMarkdownPosts();
}

export async function getSortedPosts(): Promise<MarkdownPostEntry[]> {
	return getSortedMarkdownPosts();
}

export async function getSortedPostsList(): Promise<PostForList[]> {
	return getSortedMarkdownPostsList();
}

export async function getPostListItems(): Promise<PostListItem[]> {
	if (contentSource.useDatabase) {
		return getSupabasePostListItems();
	}

	const posts = await getSortedMarkdownPosts();
	return Promise.all(posts.map(markdownEntryToPostListItem));
}

export async function getPostBySlug(slug: string): Promise<PostDetail | null> {
	if (contentSource.useDatabase) {
		return getSupabasePostBySlug(slug);
	}

	return getMarkdownPostBySlug(slug);
}

async function getCurrentSourceTaxonomy() {
	if (contentSource.useDatabase) {
		const posts = await getSupabasePosts();
		return posts.map((post) => ({
			category: post.category,
			tags: post.tags ?? [],
		}));
	}

	const posts = await getMarkdownPosts();
	return posts.map((post) => ({
		category: post.data.category,
		tags: post.data.tags,
	}));
}

export async function getTagList(): Promise<Tag[]> {
	const posts = await getCurrentSourceTaxonomy();
	const countMap: Record<string, number> = {};

	posts.forEach((post) => {
		post.tags.forEach((tag) => {
			countMap[tag] = (countMap[tag] ?? 0) + 1;
		});
	});

	return Object.keys(countMap)
		.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))
		.map((name) => ({ name, count: countMap[name] }));
}

export async function getCategoryList(): Promise<Category[]> {
	const posts = await getCurrentSourceTaxonomy();
	const count: Record<string, number> = {};

	posts.forEach((post) => {
		const category = post.category;
		const categoryName = category
			? String(category).trim()
			: i18n(I18nKey.uncategorized);
		count[categoryName] = (count[categoryName] ?? 0) + 1;
	});

	return Object.keys(count)
		.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))
		.map((name) => ({
			name,
			count: count[name],
			url: getCategoryUrl(name),
		}));
}
