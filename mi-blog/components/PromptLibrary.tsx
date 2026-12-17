"use client";
import Icon from "@/components/Icon";
import { useMemo, useState } from "react";
import data from "@/content/prompts.json";

type Prompt = { id: number; cat: string; title: string; prompt: string; tip: string };

export default function PromptLibrary() {
  const [cat, setCat] = useState("todos");
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState<number | null>(null);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return (data.prompts as Prompt[]).filter((p) => (cat === "todos" || p.cat === cat) && (!t || (p.title + p.prompt).toLowerCase().includes(t)));
  }, [cat, q]);

  async function copy(p: Prompt) {
    try { await navigator.clipboard.writeText(p.prompt); setCopied(p.id); setTimeout(() => setCopied(null), 1600); } catch { /* sin permiso: se puede seleccionar a mano */ }
  }
  function download() {
    const md = "# Pack de prompts · Gustavo Anampa\n\n" + (data.prompts as Prompt[]).map((p) => `## ${p.title}\n\n\`\`\`\n${p.prompt}\n\`\`\`\n\n_Consejo: ${p.tip}_\n`).join("\n");
    const url = URL.createObjectURL(new Blob([md], { type: "text/markdown" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "pack-de-prompts.md" });
    a.click(); URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="min-w-[200px] flex-1">
          <span className="sr-only">Buscar prompts</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar: correo, afiche, examen…" className="field" />
        </label>
        <button type="button" onClick={download} className="px-btn primary">Descargar los {data.prompts.length} (.md) ↓</button>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Categorías de prompts">
        {[{ slug: "todos", name: "Todos" }, ...data.categories].map((c) => (
          <li key={c.slug}><button type="button" onClick={() => setCat(c.slug)} aria-pressed={cat === c.slug} className={`chip !text-sm ${cat === c.slug ? "on" : ""}`}>{c.name}</button></li>
        ))}
      </ul>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {list.map((p) => (
          <article key={p.id} className="px-card flex flex-col gap-3 p-5">
            <h3 className="pixel-font text-xl font-bold leading-tight">{p.title}</h3>
            <pre className="whitespace-pre-wrap rounded-lg border-2 border-line bg-surface-2 p-3 text-sm">{p.prompt}</pre>
            <p className="text-sm text-subtle"><Icon name="bulb" className="size-4" /> {p.tip}</p>
            <button type="button" onClick={() => copy(p)} className="px-btn mt-auto self-start !py-2 text-sm" aria-live="polite">{copied === p.id ? "¡Copiado! ✓" : "Copiar prompt"}</button>
          </article>
        ))}
      </div>
      {list.length === 0 && <p className="mt-6 text-muted">No hay prompts con esa búsqueda. Prueba con otra palabra.</p>}
    </div>
  );
}
