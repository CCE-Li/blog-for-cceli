import { getPostUrlBySlug } from "@utils/url-utils";
import { supabase } from "@/lib/supabase/client";
import type { DbPost, PostDetail, PostListItem } from "@/types/posts";

const postColumns =
	"id,title,slug,content,summary,cover,published,created_at,updated_at,published_at,tags,category,pinned";

function estimateReadingStats(content: string) {
	const compact = content.trim();
	const cjkMatches = compact.match(/[\u4e00-\u9fff]/g) ?? [];
	const wordMatches = compact
		.replace(/[\u4e00-\u9fff]/g, " ")
		.match(/[\p{L}\p{N}_]+/gu);
	const words = cjkMatches.length + (wordMatches?.length ?? 0);
	const minutes = Math.max(1, Math.ceil(words / 250));

	return { words, minutes };
}

function createExcerpt(post: DbPost) {
	if (post.summary) return post.summary;

	return (post.content ?? "")
		.replace(/```[\s\S]*?```/g, "")
		.replace(/[#>*_`\-[\]()]/g, "")
		.replace(/\s+/g, " ")
		.trim()
		.slice(0, 160);
}

function toPostDetail(
	post: DbPost,
	navigation?: Pick<
		PostDetail,
		"nextSlug" | "nextTitle" | "prevSlug" | "prevTitle"
	>,
): PostDetail {
	return {
		source: "supabase",
		id: post.id,
		slug: post.slug,
		title: post.title,
		content: post.content ?? "",
		summary: post.summary ?? "",
		cover: post.cover ?? "",
		published: new Date(post.published_at ?? post.created_at),
		updated: post.updated_at ? new Date(post.updated_at) : undefined,
		tags: post.tags ?? [],
		category: post.category,
		pinned: post.pinned ?? false,
		dbPost: post,
		...navigation,
	};
}

function toPostListItem(post: DbPost): PostListItem {
	const content = post.content ?? "";
	const { words, minutes } = estimateReadingStats(content);
	const excerpt = createExcerpt(post);

	return {
		source: "supabase",
		id: post.id,
		slug: post.slug,
		title: post.title,
		url: getPostUrlBySlug(post.slug),
		published: new Date(post.published_at ?? post.created_at),
		updated: post.updated_at ? new Date(post.updated_at) : undefined,
		tags: post.tags ?? [],
		category: post.category,
		image: post.cover ?? "",
		description: post.summary ?? "",
		draft: !post.published,
		pinned: post.pinned ?? false,
		words,
		minutes,
		excerpt,
	};
}

export async function getSupabasePosts(): Promise<DbPost[]> {
	if (!supabase) return [];

	const { data, error } = await supabase
		.from("posts")
		.select(postColumns)
		.eq("published", true)
		.order("pinned", { ascending: false })
		.order("published_at", { ascending: false })
		.order("created_at", { ascending: false });

	if (error) {
		throw new Error(`Failed to load posts from Supabase: ${error.message}`);
	}

	return data ?? [];
}

export async function getSupabasePostListItems(): Promise<PostListItem[]> {
	const posts = await getSupabasePosts();
	return posts.map(toPostListItem);
}

export async function getSupabasePostBySlug(
	slug: string,
): Promise<PostDetail | null> {
	if (!supabase) return null;

	const { data, error } = await supabase
		.from("posts")
		.select(postColumns)
		.eq("slug", slug)
		.eq("published", true)
		.maybeSingle();

	if (error) {
		throw new Error(`Failed to load post from Supabase: ${error.message}`);
	}

	if (!data) return null;

	const posts = await getSupabasePosts();
	const index = posts.findIndex((post) => post.slug === slug);
	const nextPost = index > 0 ? posts[index - 1] : undefined;
	const prevPost =
		index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;

	return toPostDetail(data, {
		nextSlug: nextPost?.slug,
		nextTitle: nextPost?.title,
		prevSlug: prevPost?.slug,
		prevTitle: prevPost?.title,
	});
}
