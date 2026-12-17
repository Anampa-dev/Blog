import { site } from "@/config/site";
import { getCategory } from "@/lib/categories";
import { getAllPosts, renderMarkdownToHtml } from "@/lib/mdx";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cdata = (s: string) => `<![CDATA[${s.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;

/** HTML del artículo listo para un lector: sin el "#" de las anclas y con enlaces absolutos. */
function paraFeed(html: string) {
  return html
    .replace(/<a class="anchor"[^>]*>[\s\S]*?<\/a>/g, "")
    .replace(/(href|src)="\/(?!\/)/g, `$1="${site.siteUrl}/`);
}

export async function GET() {
  const posts = await getAllPosts();
  const items = (
    await Promise.all(
      posts.map(async (p) => {
        const url = `${site.siteUrl}/blog/${p.slug}`;
        const cat = getCategory(p.category)?.name;
        const cuerpo = paraFeed(await renderMarkdownToHtml(p.content));
        const pie = `<hr><p>¿Te sirvió? Lee más en <a href="${site.siteUrl}/blog">el blog</a> o recibe un correo a la semana en el <a href="${site.siteUrl}/newsletter">newsletter</a>.</p>`;
        return `<item>
<title>${esc(p.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<pubDate>${new Date(p.date).toUTCString()}</pubDate>
<dc:creator>${esc(site.name)}</dc:creator>
<description>${esc(p.description ?? "")}</description>
${cat ? `<category>${esc(cat)}</category>` : ""}${p.tags.map((t) => `<category>${esc(t)}</category>`).join("")}
<content:encoded>${cdata(cuerpo + pie)}</content:encoded>
</item>`;
      })
    )
  ).join("\n");
  const ultima = posts[0] ? new Date(posts[0].date).toUTCString() : new Date().toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/feed.xsl"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel>
<title>${esc(`${site.shortName} · Blog`)}</title>
<link>${site.siteUrl}</link>
<atom:link href="${site.siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
<description>${esc(site.description)}</description>
<language>es-PE</language>
<lastBuildDate>${ultima}</lastBuildDate>
<ttl>720</ttl>
<image><url>${site.siteUrl}/fotos/gustavo-retrato.webp</url><title>${esc(`${site.shortName} · Blog`)}</title><link>${site.siteUrl}</link></image>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" } });
}
