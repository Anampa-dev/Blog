import PageHeader from "@/components/PageHeader";
import Tag from "@/components/Tag";
import { getTagCounts } from "@/lib/mdx";

export const metadata = { title: "Etiquetas" };

export default async function TagsPage() {
  const entries = Object.entries(await getTagCounts()).sort((a, b) => b[1] - a[1]);
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Explora por tema" title="Etiquetas" />
      <ul className="flex flex-wrap gap-3">
        {entries.map(([tag, count]) => (<li key={tag}><Tag tag={tag} count={count} /></li>))}
      </ul>
      {entries.length === 0 && <p className="text-muted">No hay etiquetas aún.</p>}
    </section>
  );
}
