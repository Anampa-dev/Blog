import PageHeader from "@/components/PageHeader";
import Search from "@/components/Search";
import { getCategory } from "@/lib/categories";
import { getAllPosts, getTagCounts } from "@/lib/mdx";

export const metadata = {
  title: "Buscar",
  description: "Busca entre todos los artículos por título, tema o etiqueta.",
};

export default async function SearchPage() {
  const posts = await getAllPosts();
  const items = posts.map((p) => ({
    title: p.title,
    description: p.description,
    tags: p.tags,
    slug: p.slug,
    category: p.category,
    categoryName: getCategory(p.category)?.name,
    date: p.date,
  }));
  const suggestions = Object.entries(await getTagCounts())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([t]) => t);
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader kicker="Encuentra algo" title="Buscar">
        <p>Entre {posts.length} artículos. Escribe un tema, una herramienta o una duda.</p>
      </PageHeader>
      <Search items={items} suggestions={suggestions} />
    </section>
  );
}
