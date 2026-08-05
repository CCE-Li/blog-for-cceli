import type { APIRoute } from "astro";
import { deleteAdminPost } from "@/lib/services/admin-posts";
import { ADMIN_SESSION_COOKIE, requireAdmin } from "@/lib/supabase/admin-auth";

export const POST: APIRoute = async ({ cookies, redirect, request }) => {
	const accessToken = cookies.get(ADMIN_SESSION_COOKIE)?.value;

	try {
		await requireAdmin(accessToken);
	} catch {
		return redirect("/admin/login/");
	}

	const form = await request.formData();
	const slug = String(form.get("slug") || "").trim();

	if (slug) {
		await deleteAdminPost(slug, accessToken);
	}

	return redirect("/admin/");
};
