export const contentSource = {
	name: import.meta.env.PUBLIC_CONTENT_SOURCE ?? "markdown",
	useDatabase: import.meta.env.PUBLIC_CONTENT_SOURCE === "supabase",
} as const;
