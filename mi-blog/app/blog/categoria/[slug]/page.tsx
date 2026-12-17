import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryCards from "@/components/CategoryCards";
import NewsletterCard from "@/components/NewsletterCard";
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
  const all = await getAllPosts();
  const posts = all.filter((p) => p.category === slug);
  const counts: Record<string, number> = {};
  all.forEach((p) => { if (p.category) counts[p.category] = (counts[p.category] ?? 0) + 1; });
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <nav aria-label="Migas de pan" className="hud mb-2 text-lg text-subtle">
        <Link href="/blog" className="hover:underline">Blog</Link> / {cat.name}
      </nav>
      <PageHeader kicker={`Categoría · ${posts.length} ${posts.length === 1 ? "artículo" : "artículos"}`} title={cat.name}><p>{cat.description}</p></PageHeader>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} category={p.category} />
        ))}
      </div>
      {posts.length === 0 && <p className="text-muted">Pronto habrá artículos aquí. Mientras tanto, mira las otras categorías.</p>}

      <h2 className="pixel-font mb-4 mt-14 text-2xl font-bold md:text-3xl">Más temas</h2>
      <CategoryCards counts={counts} active={slug} />

      <NewsletterCard />
    </section>
  );
}
