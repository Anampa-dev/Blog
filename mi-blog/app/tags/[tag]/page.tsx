import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/mdx";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return Array.from(new Set(posts.flatMap((p) => p.tags))).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  return { title: `#${tag}` };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const list = (await getAllPosts()).filter((p) => p.tags.includes(tag));
  if (list.length === 0) return notFound();
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Etiqueta" title={`#${tag}`} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} />
        ))}
      </div>
      <Link href="/tags" className="px-btn mt-10">← Todas las etiquetas</Link>
    </section>
  );
}
