import { site } from "@/config/site";
import { getAllPosts } from "@/lib/mdx";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const posts = await getAllPosts();
  const items = posts
    .map(
      (p) => `<item>
<title>${esc(p.title)}</title>
<link>${site.siteUrl}/blog/${p.slug}</link>
<guid isPermaLink="true">${site.siteUrl}/blog/${p.slug}</guid>
<pubDate>${new Date(p.date).toUTCString()}</pubDate>
<description>${esc(p.description ?? "")}</description>
${p.tags.map((t) => `<category>${esc(t)}</category>`).join("")}
</item>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${esc(`${site.shortName} · Blog`)}</title>
<link>${site.siteUrl}</link>
<description>${esc(site.description)}</description>
<language>es-PE</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
