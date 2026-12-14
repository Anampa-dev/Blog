import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import { categories, getCategory } from "@/lib/categories";
import { getAllPosts } from "@/lib/mdx";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCategory(slug);
  return c ? { title: c.name, description: c.description, alternates: { canonical: `/blog/categoria/${slug}` } } : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return notFound();
  const posts = (await getAllPosts()).filter((p) => p.category === slug);
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <nav aria-label="Migas de pan" className="hud mb-2 text-lg text-subtle">
        <Link href="/blog" className="hover:underline">Blog</Link> / {cat.name}
      </nav>
      <PageHeader kicker="Categoría" title={cat.name}><p>{cat.description}</p></PageHeader>
      <ul className="mb-8 flex flex-wrap gap-2" aria-label="Categorías">
        <li><Link href="/blog" className="chip !text-sm">Todo</Link></li>
        {categories.map((c) => (
          <li key={c.slug}><Link href={`/blog/categoria/${c.slug}`} className={`chip !text-sm ${c.slug === slug ? "on" : ""}`}>{c.name}</Link></li>
        ))}
      </ul>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} category={p.category} />
        ))}
      </div>
      {posts.length === 0 && <p className="text-muted">Pronto habrá artículos aquí.</p>}
    </section>
  );
}
