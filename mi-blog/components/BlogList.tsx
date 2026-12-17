"use client";
import { useState } from "react";
import PostCard from "@/components/PostCard";
import { categories } from "@/lib/categories";

export type ListPost = { slug: string; title: string; description?: string; date: string; tags: string[]; readingTimeMinutes?: number; category?: string };
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function BlogList({ posts, featuredSlug }: { posts: ListPost[]; featuredSlug?: string }) {
  const [cat, setCat] = useState("");
  const [q, setQ] = useState("");
  const [orden, setOrden] = useState<"nuevos" | "viejos" | "cortos">("nuevos");
  const filtrando = Boolean(cat || q.trim());
  const nq = norm(q.trim());
  const list = posts
    .filter((p) => filtrando || p.slug !== featuredSlug)
    .filter((p) => !cat || p.category === cat)
    .filter((p) => !nq || norm([p.title, p.description ?? "", ...p.tags].join(" ")).includes(nq))
    .sort((a, b) => orden === "viejos" ? a.date.localeCompare(b.date) : orden === "cortos" ? (a.readingTimeMinutes ?? 0) - (b.readingTimeMinutes ?? 0) : b.date.localeCompare(a.date));
  const cuenta = (slug: string) => posts.filter((p) => p.category === slug).length;
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar por tema">
        <button type="button" onClick={() => setCat("")} aria-pressed={!cat} className={`chip !text-sm ${!cat ? "on" : ""}`}>Todos <span className="opacity-70">{posts.length}</span></button>
        {categories.filter((c) => cuenta(c.slug) > 0).map((c) => (
          <button key={c.slug} type="button" onClick={() => setCat(cat === c.slug ? "" : c.slug)} aria-pressed={cat === c.slug} className={`chip !text-sm ${cat === c.slug ? "on" : ""}`}>{c.name} <span className="opacity-70">{cuenta(c.slug)}</span></button>
        ))}
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input type="search" className="field !w-64" placeholder="Buscar en los artículos…" aria-label="Buscar en los artículos" value={q} onChange={(e) => setQ(e.target.value)} />
        <label className="flex items-center gap-2 text-sm"><span className="hud text-lg text-subtle">Orden</span>
          <select className="field !w-auto" value={orden} onChange={(e) => setOrden(e.target.value as typeof orden)}>
            <option value="nuevos">Más recientes</option><option value="viejos">Más antiguos</option><option value="cortos">Lectura más corta</option>
          </select>
        </label>
        <span role="status" className="text-sm text-subtle">{list.length} {list.length === 1 ? "artículo" : "artículos"}</span>
      </div>
      {list.length === 0 ? (
        <div className="px-card p-6">
          <p className="text-muted">Ningún artículo coincide con tu búsqueda.</p>
          <button type="button" onClick={() => { setCat(""); setQ(""); }} className="px-btn mt-3 !py-2 text-sm">Quitar filtros</button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} category={p.category} />)}
        </div>
      )}
    </div>
  );
}
