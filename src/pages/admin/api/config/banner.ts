import type { APIRoute } from "astro";
import {
	getAdminSiteConfig,
	saveAdminSiteConfig,
} from "@/lib/services/admin-site-config";
import { ADMIN_SESSION_COOKIE, requireAdmin } from "@/lib/supabase/admin-auth";

export const POST: APIRoute = async ({ cookies, redirect, request }) => {
	const accessToken = cookies.get(ADMIN_SESSION_COOKIE)?.value;

	try {
		await requireAdmin(accessToken);
	} catch {
		return redirect("/admin/login/");
	}

	const form = await request.formData();
	const current = await getAdminSiteConfig("site", accessToken);
	const currentValue = (current?.value ?? {}) as Record<string, unknown>;
	const currentBanner = (currentValue.banner ?? {}) as Record<string, unknown>;

	const desktopImages = String(form.get("desktopImages") || "")
		.split("\n")
		.map((item) => item.trim())
		.filter(Boolean);
	const mobileImages = String(form.get("mobileImages") || "")
		.split("\n")
		.map((item) => item.trim())
		.filter(Boolean);
	const homeSubtitle = String(form.get("homeSubtitle") || "")
		.split("\n")
		.map((item) => item.trim())
		.filter(Boolean);

	await saveAdminSiteConfig(
		"site",
		{
			...currentValue,
			banner: {
				...currentBanner,
				enable: form.get("enable") === "true",
				carousel: {
					...(currentBanner.carousel as Record<string, unknown> | undefined),
					enable: form.get("carouselEnable") === "true",
					interval: Number.parseInt(
						String(form.get("carouselInterval") || "5"),
						10,
					),
				},
				homeText: {
					...(currentBanner.homeText as Record<string, unknown> | undefined),
					enable: form.get("homeTextEnable") === "true",
					subtitle: homeSubtitle,
					title: String(form.get("homeTitle") || "").trim(),
				},
				src: {
					desktop: desktopImages,
					mobile: mobileImages,
				},
			},
		},
		accessToken,
	);

	return redirect("/admin/config/banner/?status=saved");
};
