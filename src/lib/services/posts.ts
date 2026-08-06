import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import { getCategoryUrl, getPostUrlBySlug } from "@utils/url-utils";
import { contentSource } from "@/config/content";
import {
	markdownEntryToPostListItem,
	type MarkdownPostListItemOptions,
} from "@/lib/services/post-adapters";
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
	ArchivePost,
	Category,
	HomePageResult,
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
	return Promise.all(posts.map((entry) => markdownEntryToPostListItem(entry)));
}

/**
 * 首页/分页列表专用（方案 A + B）：
 * - 方案 A：先取排序后的全量列表，仅对「当前页」的文章做转换，
 *   传入 options.precise 时仅对当前页文章 entry.render() 获取精确统计。
 * - 方案 B：默认基于 entry.body 近似估算，不触发全量 markdown 渲染。
 */
export async function getHomePagePosts(
	page: number,
	pageSize: number,
	options?: MarkdownPostListItemOptions,
): Promise<HomePageResult> {
	const start = (page - 1) * pageSize;

	if (contentSource.useDatabase) {
		const posts = await getSupabasePostListItems();
		const total = posts.length;
		return {
			posts: posts.slice(start, start + pageSize),
			total,
			lastPage: Math.max(1, Math.ceil(total / pageSize)),
		};
	}

	const sorted = await getRawSortedMarkdownPosts();
	const total = sorted.length;
	const pageEntries = sorted.slice(start, start + pageSize);
	const posts = await Promise.all(
		pageEntries.map((entry) => markdownEntryToPostListItem(entry, options)),
	);

	return {
		posts,
		total,
		lastPage: Math.max(1, Math.ceil(total / pageSize)),
	};
}

/**
 * 轻量版文章列表（归档页专用）：
 * 只读取 frontmatter 字段，不调用 entry.render()，
 * 避免为每篇文章执行全量 markdown 渲染导致的 SSR 性能问题。
 */
export async function getArchiveList(): Promise<ArchivePost[]> {
	if (contentSource.useDatabase) {
		const posts = await getSupabasePostListItems();
		return posts.map((post) => ({
			slug: post.slug,
			title: post.title,
			url: post.url,
			published: new Date(post.published).toISOString(),
			tags: post.tags,
			category: post.category,
		}));
	}

	const posts = await getRawSortedMarkdownPosts();
	return posts.map((post) => ({
		slug: post.slug,
		title: post.data.title,
		url: getPostUrlBySlug(post.slug),
		published: post.data.published.toISOString(),
		tags: post.data.tags,
		category: post.data.category ?? null,
	}));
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
