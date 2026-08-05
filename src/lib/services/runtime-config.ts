import { announcementConfig } from "@/config/announcement";
import { navBarConfig } from "@/config/navbar";
import { profileConfig } from "@/config/profile";
import { siteConfig } from "@/config/site";
import { supabase } from "@/lib/supabase/client";

type PlainObject = Record<string, unknown>;

function isObject(value: unknown): value is PlainObject {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeConfig<T extends PlainObject>(base: T, override?: unknown): T {
	if (!isObject(override)) return base;

	const result: PlainObject = { ...base };
	for (const [key, value] of Object.entries(override)) {
		const baseValue = result[key];
		result[key] =
			isObject(baseValue) && isObject(value)
				? mergeConfig(baseValue, value)
				: value;
	}

	return result as T;
}

async function getSiteConfigValue(key: string) {
	if (!supabase) return null;

	const { data, error } = await supabase
		.from("site_config")
		.select("value")
		.eq("key", key)
		.maybeSingle();

	if (error) {
		console.warn(`Failed to load runtime config "${key}":`, error.message);
		return null;
	}

	return data?.value ?? null;
}

export async function getRuntimeSiteConfig() {
	const runtimeValue = await getSiteConfigValue("site");
	return mergeConfig(siteConfig, runtimeValue);
}

export async function getRuntimeProfileConfig() {
	const runtimeValue = await getSiteConfigValue("profile");
	return mergeConfig(profileConfig, runtimeValue);
}

export async function getRuntimeAnnouncementConfig() {
	const runtimeValue = await getSiteConfigValue("announcement");

	if (isObject(runtimeValue)) {
		const normalized = {
			...runtimeValue,
			link: isObject(runtimeValue.link)
				? runtimeValue.link
				: {
						enable: Boolean(runtimeValue.linkText || runtimeValue.linkUrl),
						external: false,
						text: runtimeValue.linkText,
						url: runtimeValue.linkUrl,
					},
		};

		return mergeConfig(announcementConfig, normalized);
	}

	return announcementConfig;
}

export async function getRuntimeNavBarConfig() {
	const runtimeValue = await getSiteConfigValue("navbar");
	return mergeConfig(navBarConfig, runtimeValue);
}
