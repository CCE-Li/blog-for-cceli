import type { APIRoute } from "astro";
import {
	ADMIN_SESSION_COOKIE,
	adminAuthClient,
	getAdminProfile,
} from "@/lib/supabase/admin-auth";

export const POST: APIRoute = async ({ cookies, redirect, request, url }) => {
	if (!adminAuthClient) {
		return redirect("/admin/login/?error=config");
	}

	const form = await request.formData();
	const email = String(form.get("email") || "").trim();
	const password = String(form.get("password") || "");

	const { data, error } = await adminAuthClient.auth.signInWithPassword({
		email,
		password,
	});

	if (error || !data.session?.access_token) {
		return redirect("/admin/login/?error=auth");
	}

	const profile = await getAdminProfile(data.session.access_token);

	if (!profile) {
		return redirect("/admin/login/?error=role");
	}

	cookies.set(ADMIN_SESSION_COOKIE, data.session.access_token, {
		httpOnly: true,
		path: "/",
		sameSite: "lax",
		secure: url.protocol === "https:",
	});

	return redirect("/admin/");
};
