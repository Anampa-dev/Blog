import Link from "next/link";
import { notFound } from "next/navigation";
import CategoryCards from "@/components/CategoryCards";
import Icon from "@/components/Icon";
import Tag from "@/components/Tag";
import NewsletterCard from "@/components/NewsletterCard";
import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import { categories, getCategory } from "@/lib/categories";
import { getAllPosts } from "@/lib/mdx";
import { site } from "@/config/site";

const practica: Record<string, { t: string; d: string; href: string }> = {
  prompts: { t: "Biblioteca de prompts", d: "Copia, completa y guarda tus favoritos.", href: "/recursos#prompts" },
  "afiches-y-diseno": { t: "Generador de afiches", d: "Titulares, diseños y descarga en PNG o JPG.", href: "/recursos#afiches" },
  herramientas: { t: "Empieza aquí", d: "Un recorrido paso a paso para usar la IA.", href: "/empieza-aqui" },
  "web-y-negocio": { t: "Página para tu negocio", d: "Arma y descarga tu página en minutos.", href: "/recursos#pagina-negocio" },
  casos: { t: "Proyectos", d: "Mira cada proyecto con su código y su demo.", href: "/proyectos" },
  bitacora: { t: "Newsletter", d: "Recibe lo nuevo en tu correo.", href: "/newsletter" },
};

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
  const minutos = posts.reduce((t, p) => t + (p.readingTimeMinutes ?? 0), 0);
  const tagCount: Record<string, number> = {};
  posts.forEach((p) => p.tags.forEach((t) => (tagCount[t] = (tagCount[t] ?? 0) + 1)));
  const tags = Object.entries(tagCount).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 10);
  const idx = categories.findIndex((c) => c.slug === slug);
  const ant = categories[(idx - 1 + categories.length) % categories.length];
  const sig = categories[(idx + 1) % categories.length];
  const prac = practica[slug];
  const ld = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: cat.name, description: cat.description, url: `${site.siteUrl}/blog/categoria/${slug}`,
    mainEntity: { "@type": "ItemList", itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.siteUrl}/blog/${p.slug}`, name: p.title })) },
  };
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav aria-label="Migas de pan" className="hud mb-2 text-lg text-subtle">
        <Link href="/blog" className="hover:underline">Blog</Link> / {cat.name}
      </nav>
      <PageHeader kicker={`Categoría · ${posts.length} ${posts.length === 1 ? "artículo" : "artículos"}`} title={cat.name}><p>{cat.description}</p></PageHeader>
      {posts.length > 0 && (
        <div className="-mt-4 mb-8 flex flex-wrap items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={cat.icon} className="size-5" /></span>
          <span className="hud text-lg text-subtle">Unos {minutos} min de lectura en total</span>
          {tags.length > 0 && <ul className="flex flex-wrap gap-2" aria-label="Etiquetas de esta categoría">{tags.map(([t, c]) => <li key={t}><Tag tag={t} count={c} /></li>)}</ul>}
        </div>
      )}
      {prac && posts.length > 0 && (
        <Link href={prac.href} className="px-card hoverable mb-8 flex flex-wrap items-center justify-between gap-3 p-4">
          <span><span className="hud text-lg text-accent-2-ink">▸ Para practicar</span><span className="block font-bold">{prac.t}</span><span className="text-sm text-muted">{prac.d}</span></span>
          <span className="px-btn !py-2 text-sm">Ir →</span>
        </Link>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} category={p.category} />
        ))}
      </div>
      {posts.length === 0 && <p className="text-muted">Pronto habrá artículos aquí. Mientras tanto, mira las otras categorías.</p>}

      <nav aria-label="Categorías vecinas" className="mt-10 flex flex-wrap justify-between gap-3">
        <Link href={`/blog/categoria/${ant.slug}`} className="px-btn !py-2 text-sm">← {ant.name}</Link>
        <Link href={`/blog/categoria/${sig.slug}`} className="px-btn !py-2 text-sm">{sig.name} →</Link>
      </nav>

      <h2 className="pixel-font mb-4 mt-14 text-2xl font-bold md:text-3xl">Más temas</h2>
      <CategoryCards counts={counts} active={slug} />

      <NewsletterCard />
    </section>
  );
}
