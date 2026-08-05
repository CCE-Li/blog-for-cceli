import type { APIRoute } from "astro";
import {
	deleteAdminImage,
	getAdminSiteConfig,
	saveAdminSiteConfig,
} from "@/lib/services/admin-site-config";
import { getRuntimeSiteConfig } from "@/lib/services/runtime-config";
import { ADMIN_SESSION_COOKIE, requireAdmin } from "@/lib/supabase/admin-auth";

function getStoragePathFromUrl(imageUrl: string) {
	const marker = "/storage/v1/object/public/images/";
	const index = imageUrl.indexOf(marker);
	if (index === -1) return null;
	return imageUrl.slice(index + marker.length);
}

export const POST: APIRoute = async ({ cookies, redirect, request }) => {
	const accessToken = cookies.get(ADMIN_SESSION_COOKIE)?.value;

	try {
		await requireAdmin(accessToken);
	} catch {
		return redirect("/admin/login/");
	}

	const form = await request.formData();
	const field = String(form.get("field") || "desktop").trim();
	const imageUrl = String(form.get("imageUrl") || "").trim();

	if (!imageUrl) {
		return redirect("/admin/config/banner/");
	}

	const current = await getAdminSiteConfig("site", accessToken);
	const runtimeSiteConfig = await getRuntimeSiteConfig();
	const currentValue = (current?.value ?? {}) as Record<string, unknown>;
	const currentBanner = (currentValue.banner ?? {}) as Record<string, unknown>;
	const runtimeBanner = runtimeSiteConfig.banner as Record<string, unknown>;
	const runtimeSrc = (runtimeBanner.src ?? {}) as Record<string, unknown>;
	const currentSrc = (currentBanner.src ?? {}) as Record<string, unknown>;
	const runtimeDesktop = Array.isArray(runtimeSrc.desktop)
		? [...(runtimeSrc.desktop as string[])]
		: [];
	const runtimeMobile = Array.isArray(runtimeSrc.mobile)
		? [...(runtimeSrc.mobile as string[])]
		: [];

	const nextDesktop =
		field === "desktop"
			? runtimeDesktop.filter((item) => item !== imageUrl)
			: runtimeDesktop;
	const nextMobile =
		field === "mobile"
			? runtimeMobile.filter((item) => item !== imageUrl)
			: runtimeMobile;

	await saveAdminSiteConfig(
		"site",
		{
			...currentValue,
			banner: {
				...currentBanner,
				src: {
					...currentSrc,
					desktop: nextDesktop,
					mobile: nextMobile,
				},
			},
		},
		accessToken,
	);

	const storagePath = getStoragePathFromUrl(imageUrl);
	if (storagePath?.startsWith("banner/")) {
		await deleteAdminImage(storagePath, accessToken);
	}

	return redirect("/admin/config/banner/?status=deleted");
};
