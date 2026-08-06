import type { CollectionEntry } from "astro:content";

export type MarkdownPostEntry = CollectionEntry<"posts">;

export type Post = {
	id: string;
	title: string;
	slug: string;
	content?: string;
	summary: string;
	cover?: string;
	published: boolean;
	published_at: Date;
	updated_at?: Date;
	tags: string[];
	category?: string | null;
	pinned: boolean;
};

export type DbPost = {
	id: string;
	title: string;
	slug: string;
	content: string | null;
	summary: string | null;
	cover: string | null;
	published: boolean;
	created_at: string;
	updated_at: string | null;
	published_at: string | null;
	tags: string[] | null;
	category: string | null;
	pinned: boolean | null;
};

export type PostSource = "markdown" | "supabase";

export type PostDetail = {
	source: PostSource;
	id: string;
	slug: string;
	title: string;
	content: string;
	summary: string;
	cover: string;
	published: Date;
	updated?: Date;
	tags: string[];
	category: string | null;
	pinned: boolean;
	entry?: MarkdownPostEntry;
	dbPost?: DbPost;
	nextSlug?: string;
	nextTitle?: string;
	prevSlug?: string;
	prevTitle?: string;
};

export type PostListItem = {
	source: PostSource;
	id: string;
	slug: string;
	title: string;
	url: string;
	published: Date;
	updated?: Date;
	tags: string[];
	category: string | null;
	image: string;
	description: string;
	draft: boolean;
	pinned: boolean;
	words?: number;
	minutes?: number;
	excerpt?: string;
	entry?: MarkdownPostEntry;
};

export type PostForList = {
	slug: string;
	data: MarkdownPostEntry["data"];
};

export type ArchivePost = {
	slug: string;
	title: string;
	url?: string;
	published: string;
	tags: string[];
	category: string | null;
};

export type HomePageResult = {
	posts: PostListItem[];
	total: number;
	lastPage: number;
};

export type Tag = {
	name: string;
	count: number;
};

export type Category = {
	name: string;
	count: number;
	url: string;
};
