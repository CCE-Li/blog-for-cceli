import type { APIRoute } from "astro";
import { saveAdminSiteConfig } from "@/lib/services/admin-site-config";
import { ADMIN_SESSION_COOKIE, requireAdmin } from "@/lib/supabase/admin-auth";

export const POST: APIRoute = async ({ cookies, redirect, request }) => {
	const accessToken = cookies.get(ADMIN_SESSION_COOKIE)?.value;

	try {
		await requireAdmin(accessToken);
	} catch {
		return redirect("/admin/login/");
	}

	const form = await request.formData();
	const linksJson = String(form.get("linksJson") || "[]");

	let links: unknown[];
	try {
		links = JSON.parse(linksJson);
	} catch {
		return redirect("/admin/config/navbar/?status=invalid");
	}

	await saveAdminSiteConfig(
		"navbar",
		{
			links,
		},
		accessToken,
	);

	return redirect("/admin/config/?status=saved");
};
