/// <reference types="astro/client" />
/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
	readonly PUBLIC_CONTENT_SOURCE?: "markdown" | "supabase";
	readonly PUBLIC_SUPABASE_ANON_KEY?: string;
	readonly PUBLIC_SUPABASE_URL?: string;
	readonly UMAMI_API_KEY?: string;
	readonly BANGUMI_ACCESS_TOKEN?: string;
	readonly HTTPS_PROXY?: string;
	readonly HTTP_PROXY?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
