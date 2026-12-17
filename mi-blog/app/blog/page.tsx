import CategoryCards from "@/components/CategoryCards";
import NewsletterCard from "@/components/NewsletterCard";
import PageHeader from "@/components/PageHeader";
import BlogList from "@/components/BlogList";
import Tag from "@/components/Tag";
import Link from "next/link";
import { getCategory } from "@/lib/categories";
import { getAllPosts, getTagCounts } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

export const metadata = {
  alternates: { canonical: "/blog" },
  title: "Blog",
  description: "Guías, prompts y casos reales para usar la IA y la tecnología en tu trabajo o tu negocio, explicados en simple.",
};

export default async function BlogPage() {
  const [posts, counts] = await Promise.all([getAllPosts(), getTagCounts()]);
  const tags = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const porCategoria: Record<string, number> = {};
  posts.forEach((p) => { if (p.category) porCategoria[p.category] = (porCategoria[p.category] ?? 0) + 1; });
  const [destacado] = posts;
  const cat = getCategory(destacado?.category);
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Guías y casos reales" title="Blog">
        <p>Guías, prompts y casos reales para usar la IA y la tecnología en tu trabajo o tu negocio, explicados sin tecnicismos. {posts.length} artículos y creciendo.</p>
      </PageHeader>

      {destacado && (
        <article className="px-card hoverable relative mb-10 grid gap-3 p-6 md:p-8" style={{ background: "var(--accent)", color: "var(--on-accent)", boxShadow: "5px 5px 0 var(--shadow)" }}>
          <p className="hud text-xl">Lo más reciente{cat ? ` · ${cat.name}` : ""}</p>
          <h2 className="pixel-font text-3xl font-bold leading-tight md:text-4xl">
            <Link href={`/blog/${destacado.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:underline decoration-4 underline-offset-4">{destacado.title}</Link>
          </h2>
          {destacado.description && <p className="max-w-3xl text-lg font-medium">{destacado.description}</p>}
          <p className="hud text-lg"><time dateTime={destacado.date}>{formatDate(destacado.date)}</time> · {destacado.readingTimeMinutes} min de lectura</p>
        </article>
      )}

      <h2 className="pixel-font mb-4 text-2xl font-bold md:text-3xl">Elige un tema</h2>
      <CategoryCards counts={porCategoria} />
      <p className="mt-4 text-sm text-subtle">¿Recién empiezas? Sigue la ruta de <Link href="/empieza-aqui" className="font-bold underline underline-offset-4">Empieza aquí</Link> o <Link href="/search" className="font-bold underline underline-offset-4">busca por palabra</Link>. También puedes seguir el <a href="/feed.xml" className="font-bold underline underline-offset-4">RSS</a>.</p>

      <h2 className="pixel-font mb-4 mt-14 text-2xl font-bold md:text-3xl">Todos los artículos</h2>
      <ul className="mb-8 flex flex-wrap gap-2" aria-label="Etiquetas">
        {tags.map(([t, c]) => (<li key={t}><Tag tag={t} count={c} /></li>))}
      </ul>
      <BlogList featuredSlug={destacado?.slug} posts={posts.map((p) => ({ slug: p.slug, title: p.title, description: p.description, date: p.date, tags: p.tags, readingTimeMinutes: p.readingTimeMinutes, category: p.category }))} />
      {posts.length === 0 && <p className="text-muted">No hay entradas aún.</p>}

      <NewsletterCard />
    </section>
  );
}
