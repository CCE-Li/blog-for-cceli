import type { APIContext } from "astro";
import { parse as htmlParser } from "node-html-parser";
import { renderMarkdownToHtml } from "@/lib/services/markdown-renderer";
import { getPostBySlug, getPostListItems } from "@/utils/content-utils";

export type FeedPost = {
	title: string;
	description: string;
	pubDate: Date;
	updated?: Date;
	link: string;
	content: string;
	slug: string;
};

function absolutizeFeedImages(htmlText: string, context: APIContext) {
	const html = htmlParser.parse(htmlText);
	const images = html.querySelectorAll("img");

	for (const img of images) {
		const src = img.getAttribute("src");
		if (!src || !context.site) continue;
		if (src.startsWith("http") || src.startsWith("data:")) continue;
		if (src.startsWith("/")) {
			img.setAttribute("src", new URL(src, context.site).href);
		}
	}

	return html.toString();
}

export async function getFeedPosts(context: APIContext): Promise<FeedPost[]> {
	const listPosts = await getPostListItems();
	const feedPosts: FeedPost[] = [];

	for (const listPost of listPosts) {
		const detail = await getPostBySlug(listPost.slug);
		if (!detail) continue;

		const html = absolutizeFeedImages(
			renderMarkdownToHtml(detail.content),
			context,
		);

		feedPosts.push({
			title: detail.title,
			description: detail.summary || listPost.description,
			pubDate: detail.published,
			updated: detail.updated,
			link: `/posts/${detail.slug}/`,
			content: html,
			slug: detail.slug,
		});
	}

	return feedPosts;
}

export function escapeXml(value: string) {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}
