import PageHeader from "@/components/PageHeader";
import Search from "@/components/Search";
import { getAllPosts } from "@/lib/mdx";

export const metadata = { title: "Buscar" };

export default async function SearchPage() {
  const posts = await getAllPosts();
  const items = posts.map((p) => ({ title: p.title, description: p.description, tags: p.tags, slug: p.slug }));
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader kicker="Encuentra algo" title="Buscar" />
      <Search items={items} />
    </section>
  );
}
