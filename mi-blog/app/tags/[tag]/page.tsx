import Link from "next/link";
import { notFound } from "next/navigation";
import NewsletterCard from "@/components/NewsletterCard";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import Tag from "@/components/Tag";
import { categories } from "@/lib/categories";
import { site } from "@/config/site";
import { getAllPosts } from "@/lib/mdx";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return Array.from(new Set(posts.flatMap((p) => p.tags))).map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  return { title: `#${tag}`, description: `Artículos del blog sobre ${tag}.`, alternates: { canonical: `/tags/${tag}` } };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const all = await getAllPosts();
  const list = all.filter((p) => p.tags.includes(tag));
  if (list.length === 0) return notFound();

  // Etiquetas que aparecen junto a esta, ordenadas por frecuencia.
  const rel: Record<string, number> = {};
  list.forEach((p) => p.tags.forEach((t) => { if (t !== tag) rel[t] = (rel[t] ?? 0) + 1; }));
  const relacionadas = Object.entries(rel).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10);

  const minutos = list.reduce((t, p) => t + (p.readingTimeMinutes ?? 0), 0);
  const cats = categories.filter((c) => list.some((p) => p.category === c.slug));
  const ld = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: `#${tag}`, url: `${site.siteUrl}/tags/${tag}`,
    mainEntity: { "@type": "ItemList", itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.siteUrl}/blog/${p.slug}`, name: p.title })) },
  };
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Migas de pan" className="hud mb-2 text-lg text-subtle">
        <Link href="/tags" className="hover:underline">Etiquetas</Link> / #{tag}
      </nav>
      <PageHeader kicker={`Etiqueta · ${list.length} ${list.length === 1 ? "artículo" : "artículos"}`} title={`#${tag}`}>
        <p>Todo lo que he escrito sobre {tag}, del más reciente al más antiguo.</p>
      </PageHeader>
      <div className="-mt-4 mb-8 flex flex-wrap items-center gap-3">
        <span className="hud text-lg text-subtle">Unos {minutos} min de lectura en total</span>
        {cats.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Categorías de estos artículos">
            {cats.map((c) => <li key={c.slug}><Link href={`/blog/categoria/${c.slug}`} className="chip !text-sm">{c.name}</Link></li>)}
          </ul>
        )}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} category={p.category} />
        ))}
      </div>

      {relacionadas.length > 0 && (
        <>
          <h2 className="pixel-font mt-14 text-2xl font-bold">Temas relacionados</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {relacionadas.map(([t, n]) => (<li key={t}><Tag tag={t} count={n} /></li>))}
          </ul>
        </>
      )}

      <NewsletterCard />
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/tags" className="px-btn">← Todas las etiquetas</Link>
        <Link href="/search" className="px-btn">Buscar en el blog</Link>
      </div>
    </section>
  );
}
