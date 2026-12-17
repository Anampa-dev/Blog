import Link from "next/link";
import CategoryCards from "@/components/CategoryCards";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import Tag from "@/components/Tag";
import { getAllPosts, getTagCounts } from "@/lib/mdx";

export const metadata = {
  title: "Etiquetas",
  description: "Explora los artículos por tema: todas las etiquetas del blog, de las más usadas a las más específicas.",
};

export default async function TagsPage() {
  const posts = await getAllPosts();
  const entries = Object.entries(await getTagCounts()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const populares = entries.slice(0, 6);
  const resto = entries.filter(([t]) => !populares.some(([p]) => p === t)).sort((a, b) => a[0].localeCompare(b[0]));
  const counts: Record<string, number> = {};
  posts.forEach((p) => { if (p.category) counts[p.category] = (counts[p.category] ?? 0) + 1; });

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Explora por tema" title="Etiquetas">
        <p>{entries.length} etiquetas para {posts.length} artículos. Si prefieres una guía más ordenada, empieza por las categorías.</p>
      </PageHeader>

      {populares.length > 0 && (
        <>
          <h2 className="pixel-font text-2xl font-bold">Las más usadas</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {populares.map(([tag, count]) => (
              <li key={tag}>
                <Link href={`/tags/${tag}`} className="px-card hoverable flex h-full items-center justify-between gap-3 p-4">
                  <span className="pixel-font text-xl font-bold">#{tag}</span>
                  <span className="hud text-xl text-accent-2-ink">{count} {count === 1 ? "artículo" : "artículos"}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      {resto.length > 0 && (
        <>
          <h2 className="pixel-font mt-12 text-2xl font-bold">Todas, de la A a la Z</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {resto.map(([tag, count]) => (<li key={tag}><Tag tag={tag} count={count} /></li>))}
          </ul>
        </>
      )}
      {entries.length === 0 && <p className="text-muted">No hay etiquetas aún.</p>}

      <h2 className="pixel-font mt-14 text-2xl font-bold">O explora por categoría</h2>
      <div className="mt-4"><CategoryCards counts={counts} /></div>

      <CtaBand title="¿Buscas algo en concreto?" text="Usa el buscador o dime qué tema te gustaría ver.">
        <Link href="/search" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">Ir al buscador</Link>
        <Link href="/contacto" className="px-btn">Proponer un tema</Link>
      </CtaBand>
    </section>
  );
}
