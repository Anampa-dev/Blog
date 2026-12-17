"use client";
import { useState } from "react";
import Tag from "@/components/Tag";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function TagExplorer({ tags }: { tags: [string, number][] }) {
  const [q, setQ] = useState("");
  const [orden, setOrden] = useState<"uso" | "az">("az");
  const nq = norm(q.trim().replace(/^#/, ""));
  const list = tags
    .filter(([t]) => !nq || norm(t).includes(nq))
    .sort((a, b) => (orden === "uso" ? b[1] - a[1] || a[0].localeCompare(b[0]) : a[0].localeCompare(b[0])));
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <input type="search" className="field !w-64" placeholder="Buscar etiqueta…" aria-label="Buscar etiqueta" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="flex gap-2" role="group" aria-label="Orden">
          <button type="button" aria-pressed={orden === "az"} onClick={() => setOrden("az")} className={`chip !text-sm ${orden === "az" ? "on" : ""}`}>A–Z</button>
          <button type="button" aria-pressed={orden === "uso"} onClick={() => setOrden("uso")} className={`chip !text-sm ${orden === "uso" ? "on" : ""}`}>Más usadas</button>
        </div>
        <span role="status" className="text-sm text-subtle">{list.length} {list.length === 1 ? "etiqueta" : "etiquetas"}</span>
      </div>
      {list.length === 0 ? (
        <p className="mt-4 text-muted">Ninguna etiqueta coincide. Prueba con otra palabra o usa el buscador del blog.</p>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-3">{list.map(([t, c]) => <li key={t}><Tag tag={t} count={c} /></li>)}</ul>
      )}
    </div>
  );
}
