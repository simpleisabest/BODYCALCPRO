import { postPath, sortedPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export function GET() {
  const items = sortedPosts
    .map(
      (post) => `    <item>
      <title>${esc(post.title)}</title>
      <link>${site.url}${postPath(post.slug)}</link>
      <guid isPermaLink="true">${site.url}${postPath(post.slug)}</guid>
      <description>${esc(post.description)}</description>
      <category>${esc(post.category)}</category>
      <pubDate>${new Date(`${post.published}T09:00:00Z`).toUTCString()}</pubDate>
    </item>`,
    )
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)} Journal</title>
    <link>${site.url}/blog/</link>
    <atom:link href="${site.url}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc("Guides to calorie, body-composition, fasting, sleep and blood-sugar numbers that show the formula behind the answer.")}</description>
    <language>en</language>
    <lastBuildDate>${new Date(`${sortedPosts[0]?.updated ?? "2026-12-13"}T09:00:00Z`).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
