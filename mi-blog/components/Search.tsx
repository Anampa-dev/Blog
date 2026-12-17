"use client";
import Fuse from "fuse.js";
import { useMemo, useState } from "react";
import Link from "next/link";

export type SearchItem = { title: string; description?: string; tags: string[]; slug: string; category?: string; categoryName?: string; date?: string };

const fecha = (d?: string) => (d ? new Date(d).toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "");

export default function Search({ items, suggestions }: { items: SearchItem[]; suggestions: string[] }) {
  const [q, setQ] = useState("");
  const fuse = useMemo(() => new Fuse(items, { keys: [{ name: "title", weight: 3 }, { name: "tags", weight: 2 }, "description", "categoryName"], threshold: 0.35, ignoreLocation: true }), [items]);
  const term = q.trim();
  const results = term ? fuse.search(term).map((r) => r.item) : items;

  return (
    <div className="space-y-6">
      <div className="relative">
        <label className="block">
          <span className="sr-only">Buscar artículos</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca por título, tema o etiqueta…" className="field !text-lg" autoFocus />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2" aria-label="Búsquedas sugeridas">
        <span className="hud text-lg text-subtle">Prueba con:</span>
        {suggestions.map((s) => (
          <button key={s} type="button" onClick={() => setQ(s)} className={`chip ${term.toLowerCase() === s.toLowerCase() ? "on" : ""}`}>{s}</button>
        ))}
        {term && <button type="button" onClick={() => setQ("")} className="chip">Limpiar ✕</button>}
      </div>

      <p className="hud text-xl text-subtle" role="status">
        {term ? `${results.length} resultado${results.length === 1 ? "" : "s"} para «${term}»` : `${results.length} artículos en total`}
      </p>

      {results.length === 0 ? (
        <div className="px-card p-6">
          <p className="pixel-font text-xl font-bold">No encontré nada con «{term}»</p>
          <p className="mt-2 text-muted">Prueba con una palabra más corta o un tema general. Si buscas algo que aún no he escrito, cuéntamelo y lo convierto en artículo.</p>
          <p className="mt-4 flex flex-wrap gap-3">
            <Link href="/blog" className="px-btn">Ver todos los artículos</Link>
            <Link href="/contacto" className="px-btn">Proponer un tema</Link>
          </p>
        </div>
      ) : (
        <ul className="grid gap-4">
          {results.map((it) => (
            <li key={it.slug}>
              <Link href={`/blog/${it.slug}`} className="px-card hoverable block p-4">
                <span className="hud flex flex-wrap gap-x-3 text-base text-subtle">
                  {it.categoryName && <span>{it.categoryName}</span>}
                  {it.date && <span>{fecha(it.date)}</span>}
                </span>
                <span className="pixel-font block text-xl font-bold">{it.title}</span>
                {it.description && <span className="mt-1 block text-muted">{it.description}</span>}
                {it.tags.length > 0 && <span className="mt-2 block text-sm text-accent-2-ink">{it.tags.slice(0, 4).map((t) => `#${t}`).join("  ")}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
