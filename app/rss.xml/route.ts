import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";
import { absoluteUrl, subUrl } from "@/lib/subdomains";

export const dynamic = "force-static";

const escape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function GET() {
  const items = getPosts()
    .map(
      p => `    <item>
      <title>${escape(p.title)}</title>
      <link>${absoluteUrl(subUrl("blog", `/${p.slug}`))}</link>
      <guid>${absoluteUrl(subUrl("blog", `/${p.slug}`))}</guid>
      <pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(p.description)}</description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(site.name)}</title>
    <link>${site.url}</link>
    <description>${escape(site.description)}</description>
    <language>en-ca</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
