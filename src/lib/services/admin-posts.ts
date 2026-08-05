import { createAuthedSupabaseClient } from "@/lib/supabase/admin-auth";

export type AdminPostInput = {
	category?: string | null;
	content: string;
	cover?: string | null;
	pinned: boolean;
	published: boolean;
	slug: string;
	summary?: string | null;
	tags: string[];
	title: string;
};

function requireAdminClient(accessToken?: string) {
	const client = createAuthedSupabaseClient(accessToken);

	if (!client) {
		throw new Error("Admin session is not configured.");
	}

	return client;
}

export async function getAdminPosts(accessToken?: string) {
	const supabase = requireAdminClient(accessToken);

	const { data, error } = await supabase
		.from("posts")
		.select(
			"id,title,slug,summary,published,published_at,updated_at,tags,category,pinned",
		)
		.order("updated_at", { ascending: false });

	if (error) {
		throw new Error(`Failed to load admin posts: ${error.message}`);
	}

	return data ?? [];
}

export async function getAdminPostBySlug(slug: string, accessToken?: string) {
	const supabase = requireAdminClient(accessToken);

	const { data, error } = await supabase
		.from("posts")
		.select(
			"id,title,slug,summary,content,cover,published,published_at,updated_at,tags,category,pinned",
		)
		.eq("slug", slug)
		.maybeSingle();

	if (error) {
		throw new Error(`Failed to load admin post: ${error.message}`);
	}

	return data;
}

export async function upsertAdminPost(
	input: AdminPostInput,
	accessToken?: string,
) {
	const supabase = requireAdminClient(accessToken);

	const payload = {
		category: input.category || null,
		content: input.content,
		cover: input.cover || null,
		pinned: input.pinned,
		published: input.published,
		published_at: input.published ? new Date().toISOString() : null,
		slug: input.slug,
		summary: input.summary || null,
		tags: input.tags,
		title: input.title,
	};

	const { data, error } = await supabase
		.from("posts")
		.upsert(payload, { onConflict: "slug" })
		.select("id,slug")
		.single();

	if (error) {
		throw new Error(`Failed to save post: ${error.message}`);
	}

	return data;
}

export async function deleteAdminPost(slug: string, accessToken?: string) {
	const supabase = requireAdminClient(accessToken);

	const { error } = await supabase.from("posts").delete().eq("slug", slug);

	if (error) {
		throw new Error(`Failed to delete post: ${error.message}`);
	}
}
