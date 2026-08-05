import type { APIRoute } from "astro";
import { uploadAdminImage } from "@/lib/services/admin-site-config";
import { ADMIN_SESSION_COOKIE, requireAdmin } from "@/lib/supabase/admin-auth";

export const POST: APIRoute = async ({ cookies, redirect, request }) => {
	const accessToken = cookies.get(ADMIN_SESSION_COOKIE)?.value;

	try {
		await requireAdmin(accessToken);
	} catch {
		return redirect("/admin/login/");
	}

	const form = await request.formData();
	const field = String(form.get("field") || "desktop").trim();
	const file = form.get("image");

	if (!(file instanceof File)) {
		return redirect("/admin/config/banner/?status=missing-file");
	}

	const uploaded = await uploadAdminImage(file, accessToken, {
		folder: "banner",
	});

	return redirect(
		`/admin/config/banner/?status=uploaded&field=${encodeURIComponent(field)}&url=${encodeURIComponent(uploaded.publicUrl)}`,
	);
};
