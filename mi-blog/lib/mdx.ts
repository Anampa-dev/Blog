import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";
import type { Post, PostMeta, TagCount, TocItem } from "@/lib/types";
import { slugify } from "@/lib/utils";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSanitize from "rehype-sanitize";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

const Frontmatter = z.object({
  title: z.string(),
  description: z.string().optional(),
  date: z.union([z.string(), z.date()]),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().optional(),
  ogImage: z.string().optional(),
  category: z.string().optional(),
});

async function readPost(file: string): Promise<Post | null> {
  try {
    const raw = await fs.readFile(path.join(POSTS_DIR, file), "utf8");
    const { content, data } = matter(raw);
    const parsed = Frontmatter.parse(data);
    const meta: PostMeta = {
      title: parsed.title,
      description: parsed.description,
      date: new Date(parsed.date).toISOString(),
      tags: parsed.tags.map(slugify),
      draft: parsed.draft ?? false,
      readingTimeMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
      slug: file.replace(/\.(mdx|md)$/i, ""),
      ogImage: parsed.ogImage,
      category: parsed.category,
    };
    return meta.draft ? null : { ...meta, content };
  } catch {
    return null;
  }
}

export async function getPostSlugs(): Promise<string[]> {
  try {
    const files = await fs.readdir(POSTS_DIR);
    return files.filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  } catch {
    return [];
  }
}

export async function getAllPosts(): Promise<Post[]> {
  const files = await getPostSlugs();
  const posts = (await Promise.all(files.map(readPost))).filter((p): p is Post => p !== null);
  posts.sort((a, b) => (a.date < b.date ? 1 : -1));
  return posts;
}

/** Markdown → HTML. Se sanitiza primero; ids, anclas y resaltado se añaden después (son de confianza). */
export async function renderMarkdownToHtml(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSanitize)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: "append",
      properties: { className: ["anchor"], ariaLabel: "Enlace a esta sección" },
      content: { type: "text", value: "#" },
    })
    .use(rehypeHighlight, { detect: false, ignoreMissing: true })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

export function extractToc(html: string): TocItem[] {
  const out: TocItem[] = [];
  const re = /<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const text = m[3].replace(/<a[^>]*class="anchor"[\s\S]*?<\/a>/, "").replace(/<[^>]+>/g, "").trim();
    out.push({ id: m[2], text, level: Number(m[1]) as 2 | 3 });
  }
  return out;
}

export async function getPostBySlug(slug: string): Promise<(Post & { toc: TocItem[] }) | null> {
  const post = (await readPost(`${slug}.mdx`)) ?? (await readPost(`${slug}.md`));
  if (!post) return null;
  const html = await renderMarkdownToHtml(post.content);
  return { ...post, content: html, toc: extractToc(html) };
}

export function getRelatedPosts(all: Post[], current: { slug: string; tags: string[] }, limit = 2): Post[] {
  return all
    .filter((p) => p.slug !== current.slug)
    .map((p) => ({ p, score: p.tags.filter((t) => current.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, limit)
    .map((x) => x.p);
}

export async function getTagCounts(): Promise<TagCount> {
  const posts = await getAllPosts();
  const map: TagCount = {};
  for (const p of posts) for (const t of p.tags) map[t] = (map[t] ?? 0) + 1;
  return map;
}
