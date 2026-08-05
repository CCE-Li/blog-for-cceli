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
	const key = String(form.get("key") || "").trim();

	if (!key) {
		return redirect("/admin/config/");
	}

	const value = Object.fromEntries(
		[...form.entries()]
			.filter(([entryKey]) => entryKey !== "key")
			.map(([entryKey, entryValue]) => [entryKey, String(entryValue).trim()]),
	);

	await saveAdminSiteConfig(key, value, accessToken);

	return redirect("/admin/config/?status=saved");
};
