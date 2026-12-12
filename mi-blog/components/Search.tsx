"use client";
import Fuse from "fuse.js";
import { useMemo, useState } from "react";
import Link from "next/link";

export type SearchItem = { title: string; description?: string; tags: string[]; slug: string };

export default function Search({ items }: { items: SearchItem[] }) {
  const [q, setQ] = useState("");
  const fuse = useMemo(() => new Fuse(items, { keys: ["title", "description", "tags"], threshold: 0.35, ignoreLocation: true }), [items]);
  const results = q ? fuse.search(q).map((r) => r.item) : items;

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="sr-only">Buscar artículos</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca por título, tema o etiqueta…" className="field !text-lg" />
      </label>
      <p className="hud text-xl text-subtle" role="status">{results.length} resultado{results.length === 1 ? "" : "s"}</p>
      <ul className="grid gap-4">
        {results.map((it) => (
          <li key={it.slug}>
            <Link href={`/blog/${it.slug}`} className="px-card block p-4">
              <span className="pixel-font text-xl font-bold">{it.title}</span>
              {it.description && <span className="mt-1 block text-muted">{it.description}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
