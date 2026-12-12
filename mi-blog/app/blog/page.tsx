import PageHeader from "@/components/PageHeader";
import PostCard from "@/components/PostCard";
import Tag from "@/components/Tag";
import { getAllPosts, getTagCounts } from "@/lib/mdx";

export const metadata = { title: "Blog", description: "Artículos sobre proyectos, datos y lo que voy aprendiendo." };

export default async function BlogPage() {
  const [posts, counts] = await Promise.all([getAllPosts(), getTagCounts()]);
  const tags = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Bitácora" title="Blog">
        <p>Casos reales, notas técnicas y aprendizajes.</p>
      </PageHeader>
      <ul className="mb-8 flex flex-wrap gap-2" aria-label="Etiquetas">
        {tags.map(([t, c]) => (<li key={t}><Tag tag={t} count={c} /></li>))}
      </ul>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} />
        ))}
      </div>
      {posts.length === 0 && <p className="text-muted">No hay entradas aún.</p>}
    </section>
  );
}
