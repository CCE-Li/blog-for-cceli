import { createAuthedSupabaseClient } from "@/lib/supabase/admin-auth";

export type SiteConfigRecord = {
	key: string;
	value: Record<string, unknown>;
};

function requireAdminClient(accessToken?: string) {
	const client = createAuthedSupabaseClient(accessToken);

	if (!client) {
		throw new Error("Admin session is not configured.");
	}

	return client;
}

export async function getAdminSiteConfigs(accessToken?: string) {
	const supabase = requireAdminClient(accessToken);

	const { data, error } = await supabase
		.from("site_config")
		.select("key,value,updated_at")
		.order("key", { ascending: true });

	if (error) {
		throw new Error(`Failed to load site configs: ${error.message}`);
	}

	return data ?? [];
}

export async function getAdminSiteConfig(
	key: string,
	accessToken?: string,
): Promise<SiteConfigRecord | null> {
	const supabase = requireAdminClient(accessToken);

	const { data, error } = await supabase
		.from("site_config")
		.select("key,value")
		.eq("key", key)
		.maybeSingle();

	if (error) {
		throw new Error(`Failed to load config "${key}": ${error.message}`);
	}

	return data;
}

export async function saveAdminSiteConfig(
	key: string,
	value: Record<string, unknown>,
	accessToken?: string,
) {
	const supabase = requireAdminClient(accessToken);

	const { error } = await supabase.from("site_config").upsert(
		{
			key,
			value,
		},
		{ onConflict: "key" },
	);

	if (error) {
		throw new Error(`Failed to save config "${key}": ${error.message}`);
	}
}

export async function uploadAdminImage(
	file: File,
	accessToken?: string,
	options?: { folder?: string },
) {
	const supabase = requireAdminClient(accessToken);
	const extension = file.name.includes(".")
		? (file.name.split(".").pop()?.toLowerCase() ?? "bin")
		: "bin";
	const safeName = file.name
		.toLowerCase()
		.replace(/[^a-z0-9.-]/g, "-")
		.replace(/-+/g, "-");
	const folder = options?.folder ?? "site";
	const filePath = `${folder}/${Date.now()}-${safeName}`;

	const { error } = await supabase.storage
		.from("images")
		.upload(filePath, file, {
			contentType: file.type || undefined,
			upsert: true,
		});

	if (error) {
		throw new Error(`Failed to upload image: ${error.message}`);
	}

	const { data } = supabase.storage.from("images").getPublicUrl(filePath);

	return {
		extension,
		path: filePath,
		publicUrl: data.publicUrl,
	};
}

export async function deleteAdminImage(path: string, accessToken?: string) {
	const supabase = requireAdminClient(accessToken);

	const { error } = await supabase.storage.from("images").remove([path]);

	if (error) {
		throw new Error(`Failed to delete image: ${error.message}`);
	}
}
