import type { APIContext } from "astro";
import { profileConfig, siteConfig } from "@/config";
import { escapeXml, getFeedPosts } from "@/lib/services/feed";

export async function GET(context: APIContext) {
	if (!context.site) {
		throw Error("site not set");
	}

	const posts = await getFeedPosts(context);
	const updated = posts[0]?.updated ?? posts[0]?.pubDate ?? new Date();
	let atomFeed = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(siteConfig.title)}</title>
  <subtitle>${escapeXml(siteConfig.subtitle || "No description")}</subtitle>
  <link href="${context.site}" rel="alternate" type="text/html"/>
  <link href="${new URL("atom.xml", context.site)}" rel="self" type="application/atom+xml"/>
  <id>${context.site}</id>
  <updated>${updated.toISOString()}</updated>
  <language>${escapeXml(siteConfig.lang)}</language>`;

	for (const post of posts) {
		const postUrl = new URL(post.link, context.site).href;
		atomFeed += `
  <entry>
    <title>${escapeXml(post.title)}</title>
    <link href="${postUrl}" rel="alternate" type="text/html"/>
    <id>${postUrl}</id>
    <published>${post.pubDate.toISOString()}</published>
    <updated>${(post.updated ?? post.pubDate).toISOString()}</updated>
    <summary>${escapeXml(post.description)}</summary>
    <author>
      <name>${escapeXml(profileConfig.name || siteConfig.title)}</name>
    </author>
    <content type="html"><![CDATA[${post.content}]]></content>
  </entry>`;
	}

	atomFeed += "\n</feed>";

	return new Response(atomFeed, {
		headers: {
			"Content-Type": "application/atom+xml; charset=utf-8",
		},
	});
}
