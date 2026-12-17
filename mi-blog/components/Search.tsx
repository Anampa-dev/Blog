"use client";
import Fuse from "fuse.js";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export type SearchItem = { title: string; description?: string; tags: string[]; slug: string; category?: string; categoryName?: string; date?: string };
export type PageItem = { title: string; description: string; href: string; kind: string };

const fecha = (d?: string) => (d ? new Date(d).toLocaleDateString("es-PE", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "");
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Resalta las palabras buscadas dentro de un texto (sin importar tildes). */
function Hl({ text, term }: { text: string; term: string }) {
  const words = norm(term).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return <>{text}</>;
  const flat = norm(text);
  const marks: [number, number][] = [];
  words.forEach((w) => { let i = flat.indexOf(w); while (i !== -1) { marks.push([i, i + w.length]); i = flat.indexOf(w, i + w.length); } });
  if (!marks.length || flat.length !== text.length) return <>{text}</>;
  marks.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  marks.forEach((m) => { const l = merged[merged.length - 1]; if (l && m[0] <= l[1]) l[1] = Math.max(l[1], m[1]); else merged.push([...m]); });
  const out: React.ReactNode[] = []; let pos = 0;
  merged.forEach(([a, b], k) => { out.push(<Fragment key={`t${k}`}>{text.slice(pos, a)}</Fragment>, <mark key={`m${k}`} className="rounded bg-accent px-0.5 text-on-accent">{text.slice(a, b)}</mark>); pos = b; });
  out.push(<Fragment key="end">{text.slice(pos)}</Fragment>);
  return <>{out}</>;
}

export default function Search({ items, pages, suggestions }: { items: SearchItem[]; pages: PageItem[]; suggestions: string[] }) {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [cat, setCat] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const opts = { threshold: 0.35, ignoreLocation: true, ignoreDiacritics: true };
  const fuse = useMemo(() => new Fuse(items, { ...opts, keys: [{ name: "title", weight: 3 }, { name: "tags", weight: 2 }, "description", "categoryName"] }), [items]); // eslint-disable-line react-hooks/exhaustive-deps
  const fusePages = useMemo(() => new Fuse(pages, { ...opts, keys: [{ name: "title", weight: 3 }, "description", "kind"] }), [pages]); // eslint-disable-line react-hooks/exhaustive-deps
  const term = q.trim();
  const base = term ? fuse.search(term).map((r) => r.item) : items;
  const cats = Array.from(new Map(items.filter((i) => i.category).map((i) => [i.category!, i.categoryName ?? i.category!])).entries());
  const results = cat ? base.filter((i) => i.category === cat) : base;
  const paginas = term ? fusePages.search(term).map((r) => r.item).slice(0, 5) : [];

  function cambiar(v: string) {
    setQ(v);
    try { const u = new URL(window.location.href); if (v.trim()) u.searchParams.set("q", v.trim()); else u.searchParams.delete("q"); window.history.replaceState(null, "", u); } catch { /* sin historial */ }
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(t.tagName)) { e.preventDefault(); input.current?.focus(); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="sr-only">Buscar artículos</span>
        <input ref={input} type="search" value={q} onChange={(e) => cambiar(e.target.value)} onKeyDown={(e) => e.key === "Escape" && cambiar("")} placeholder="Busca por título, tema, herramienta o etiqueta…" className="field !text-lg" autoFocus />
        <span className="mt-1 block text-xs text-subtle">Atajo: pulsa <kbd className="rounded border border-line px-1">/</kbd> para buscar y <kbd className="rounded border border-line px-1">Esc</kbd> para limpiar.</span>
      </label>

      <div className="flex flex-wrap items-center gap-2" aria-label="Búsquedas sugeridas">
        <span className="hud text-lg text-subtle">Prueba con:</span>
        {suggestions.map((s) => (
          <button key={s} type="button" onClick={() => cambiar(s)} className={`chip ${term.toLowerCase() === s.toLowerCase() ? "on" : ""}`}>{s}</button>
        ))}
        {term && <button type="button" onClick={() => cambiar("")} className="chip">Limpiar ✕</button>}
      </div>

      {cats.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tema">
          <button type="button" aria-pressed={!cat} onClick={() => setCat("")} className={`chip !text-sm ${!cat ? "on" : ""}`}>Todos los temas</button>
          {cats.filter(([slug]) => !term || cat === slug || base.some((i) => i.category === slug)).map(([slug, name]) => (
            <button key={slug} type="button" aria-pressed={cat === slug} onClick={() => setCat(cat === slug ? "" : slug)} className={`chip !text-sm ${cat === slug ? "on" : ""}`}>{name} <span className="opacity-70">{base.filter((i) => i.category === slug).length}</span></button>
          ))}
        </div>
      )}

      {paginas.length > 0 && (
        <section aria-label="Herramientas y páginas">
          <p className="hud text-xl text-accent-2-ink">▸ Herramientas y páginas</p>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {paginas.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="px-card hoverable block h-full p-4">
                  <span className="hud block text-base text-subtle">{p.kind}</span>
                  <span className="pixel-font block text-lg font-bold"><Hl text={p.title} term={term} /></span>
                  <span className="block text-sm text-muted">{p.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="hud text-xl text-subtle" role="status">
        {term ? `${results.length} artículo${results.length === 1 ? "" : "s"} para «${term}»` : `${results.length} artículos en total`}
      </p>

      {results.length === 0 ? (
        <div className="px-card p-6">
          <p className="pixel-font text-xl font-bold">No encontré artículos con «{term}»{cat ? " en este tema" : ""}</p>
          <p className="mt-2 text-muted">Prueba con una palabra más corta o un tema general. Si buscas algo que aún no he escrito, cuéntamelo y lo convierto en artículo.</p>
          <p className="mt-4 flex flex-wrap gap-3">
            {cat && <button type="button" onClick={() => setCat("")} className="px-btn">Buscar en todos los temas</button>}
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
                <span className="pixel-font block text-xl font-bold"><Hl text={it.title} term={term} /></span>
                {it.description && <span className="mt-1 block text-muted"><Hl text={it.description} term={term} /></span>}
                {it.tags.length > 0 && <span className="mt-2 block text-sm text-accent-2-ink">{it.tags.slice(0, 4).map((t) => `#${t}`).join("  ")}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
