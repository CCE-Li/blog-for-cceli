import type { RSSFeedItem } from "@astrojs/rss";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { siteConfig } from "@/config";
import { getFeedPosts } from "@/lib/services/feed";

export async function GET(context: APIContext) {
	if (!context.site) {
		throw Error("site not set");
	}

	const posts = await getFeedPosts(context);
	const items: RSSFeedItem[] = posts.map((post) => ({
		content: post.content,
		description: post.description,
		link: post.link,
		pubDate: post.pubDate,
		title: post.title,
	}));

	return rss({
		customData: `<language>${siteConfig.lang}</language>`,
		description: siteConfig.subtitle || "No description",
		items,
		site: context.site,
		title: siteConfig.title,
	});
}
