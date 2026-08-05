import type { APIRoute } from "astro";
import { upsertAdminPost } from "@/lib/services/admin-posts";
import { ADMIN_SESSION_COOKIE, requireAdmin } from "@/lib/supabase/admin-auth";
import { slugify } from "@/lib/utils/slug";

export const POST: APIRoute = async ({ cookies, redirect, request }) => {
	const accessToken = cookies.get(ADMIN_SESSION_COOKIE)?.value;

	try {
		await requireAdmin(accessToken);
	} catch {
		return redirect("/admin/login/");
	}

	const form = await request.formData();
	const title = String(form.get("title") || "").trim();
	const rawSlug = String(form.get("slug") || "").trim();
	const slug = slugify(rawSlug || title);

	if (!title || !slug) {
		return redirect("/admin/?status=invalid");
	}

	await upsertAdminPost(
		{
			category: String(form.get("category") || "").trim() || null,
			content: String(form.get("content") || ""),
			cover: String(form.get("cover") || "").trim() || null,
			pinned: form.get("pinned") === "true",
			published: form.get("published") === "true",
			slug,
			summary: String(form.get("summary") || "").trim() || null,
			tags: String(form.get("tags") || "")
				.split(",")
				.map((tag) => tag.trim())
				.filter(Boolean),
			title,
		},
		accessToken,
	);

	return redirect(`/admin/?status=saved&slug=${encodeURIComponent(slug)}`);
};
