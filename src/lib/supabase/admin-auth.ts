import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
export const ADMIN_SESSION_COOKIE = "admin-access-token";

export const adminAuthClient =
	supabaseUrl && supabaseAnonKey
		? createClient(supabaseUrl, supabaseAnonKey, {
				auth: {
					autoRefreshToken: false,
					detectSessionInUrl: false,
					persistSession: false,
				},
			})
		: null;

export function createAuthedSupabaseClient(accessToken?: string) {
	if (!supabaseUrl || !supabaseAnonKey || !accessToken) return null;

	return createClient(supabaseUrl, supabaseAnonKey, {
		auth: {
			autoRefreshToken: false,
			detectSessionInUrl: false,
			persistSession: false,
		},
		global: {
			headers: {
				Authorization: `Bearer ${accessToken}`,
			},
		},
	});
}

export async function getAdminProfile(accessToken?: string) {
	if (!adminAuthClient || !accessToken) return null;

	const {
		data: { user },
		error: userError,
	} = await adminAuthClient.auth.getUser(accessToken);

	if (userError || !user) return null;

	const { data: profile, error: profileError } = await adminAuthClient
		.from("profiles")
		.select("role,email")
		.eq("id", user.id)
		.maybeSingle();

	if (profileError || profile?.role !== "admin") return null;

	return {
		email: profile.email ?? user.email ?? "",
		id: user.id,
		role: profile.role,
	};
}

export async function requireAdmin(accessToken?: string) {
	const profile = await getAdminProfile(accessToken);

	if (!profile) {
		throw new Error("Unauthorized");
	}

	return profile;
}
