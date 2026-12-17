"use client";
import Icon from "@/components/Icon";
import { useMemo, useState, useSyncExternalStore } from "react";
import data from "@/content/prompts.json";

type Prompt = { id: number; cat: string; title: string; prompt: string; tip: string };
const all = data.prompts as Prompt[];
const catName = (slug: string) => data.categories.find((c) => c.slug === slug)?.name ?? slug;

/** Los huecos de cada prompt van entre [corchetes]. */
const huecos = (t: string) => [...new Set(t.match(/\[[^\]\n]+\]/g) ?? [])];
const rellenar = (t: string, v: Record<string, string>) => t.replace(/\[[^\]\n]+\]/g, (h) => (v[h]?.trim() ? v[h].trim() : h));

/* Favoritos: se guardan solo en este navegador. */
const KEY = "prompts-favoritos";
const listeners = new Set<() => void>();
const leer = () => { try { return localStorage.getItem(KEY) ?? "[]"; } catch { return "[]"; } };
const suscribir = (cb: () => void) => { listeners.add(cb); window.addEventListener("storage", cb); return () => { listeners.delete(cb); window.removeEventListener("storage", cb); }; };
function guardarFavs(ids: number[]) { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* sin almacenamiento */ } listeners.forEach((f) => f()); }

function Vista({ p, v }: { p: Prompt; v: Record<string, string> }) {
  return (
    <pre className="whitespace-pre-wrap rounded-lg border-2 border-line bg-surface-2 p-3 text-sm">
      {p.prompt.split(/(\[[^\]\n]+\])/).map((parte, i) => {
        if (!/^\[[^\]\n]+\]$/.test(parte)) return parte;
        const val = v[parte]?.trim();
        return val
          ? <mark key={i} className="rounded bg-accent px-1 text-on-accent">{val}</mark>
          : <mark key={i} className="rounded border border-dashed border-accent-2-ink bg-transparent px-0.5 text-accent-2-ink">{parte}</mark>;
      })}
    </pre>
  );
}

export default function PromptLibrary() {
  const [cat, setCat] = useState("todos");
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState<number | null>(null);
  const [fills, setFills] = useState<Record<number, Record<string, string>>>({});
  const favRaw = useSyncExternalStore(suscribir, leer, () => "[]");
  const favs = useMemo<number[]>(() => { try { const a = JSON.parse(favRaw); return Array.isArray(a) ? a.filter((n) => typeof n === "number") : []; } catch { return []; } }, [favRaw]);
  const toggleFav = (id: number) => guardarFavs(favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id]);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return all.filter((p) => (cat === "todos" ? true : cat === "favoritos" ? favs.includes(p.id) : p.cat === cat) && (!t || (p.title + " " + p.prompt + " " + p.tip + " " + catName(p.cat)).toLowerCase().includes(t)));
  }, [cat, q, favs]);
  const count = (slug: string) => all.filter((p) => p.cat === slug).length;

  const setFill = (id: number, h: string, val: string) => setFills((f) => ({ ...f, [id]: { ...f[id], [h]: val } }));
  const textoFinal = (p: Prompt) => rellenar(p.prompt, fills[p.id] ?? {});
  async function copy(p: Prompt) {
    try { await navigator.clipboard.writeText(textoFinal(p)); setCopied(p.id); setTimeout(() => setCopied(null), 1600); } catch { /* sin permiso: se puede seleccionar a mano */ }
  }
  function download(items: Prompt[], nombre: string) {
    const md = "# Pack de prompts · Gustavo Anampa\n\nReemplaza lo que va entre [corchetes] con tus datos y revisa siempre el resultado.\n\n" + items.map((p) => `## ${p.title}\n\n_${catName(p.cat)}_\n\n\`\`\`\n${p.prompt}\n\`\`\`\n\n_Consejo: ${p.tip}_\n`).join("\n");
    const url = URL.createObjectURL(new Blob([md], { type: "text/markdown" }));
    Object.assign(document.createElement("a"), { href: url, download: nombre }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const hayFiltro = cat !== "todos" || q.trim() !== "";

  return (
    <div>
      <div className="px-card mb-6 p-4">
        <p className="font-bold">Cómo sacarles el mejor resultado</p>
        <ol className="mt-2 grid gap-2 text-sm text-muted sm:grid-cols-4">
          <li><strong className="text-fg">1. Completa los huecos.</strong> Lo que va entre [corchetes] es tuyo.</li>
          <li><strong className="text-fg">2. Da contexto real.</strong> Cuanto más concreto, mejor responde.</li>
          <li><strong className="text-fg">3. No inventes datos.</strong> Pídele que marque lo que falta.</li>
          <li><strong className="text-fg">4. Revisa y ajusta.</strong> Tú decides qué se queda.</li>
        </ol>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="min-w-[200px] flex-1">
          <span className="sr-only">Buscar prompts</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar: correo, afiche, entrevista, examen…" className="field" />
        </label>
        <button type="button" onClick={() => download(all, "pack-de-prompts.md")} className="px-btn primary">Descargar los {all.length} (.md) ↓</button>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Categorías de prompts">
        {[{ slug: "todos", name: "Todos", n: all.length }, { slug: "favoritos", name: "★ Favoritos", n: favs.length }, ...data.categories.map((c) => ({ ...c, n: count(c.slug) }))].map((c) => (
          <li key={c.slug}><button type="button" onClick={() => setCat(c.slug)} aria-pressed={cat === c.slug} className={`chip !text-sm ${cat === c.slug ? "on" : ""}`}>{c.name} <span className="opacity-70">{c.n}</span></button></li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-subtle">
        <p role="status">{list.length} {list.length === 1 ? "prompt" : "prompts"}{hayFiltro ? " con este filtro" : ""}</p>
        {hayFiltro && list.length > 0 && <button type="button" onClick={() => download(list, "mis-prompts.md")} className="font-bold underline underline-offset-4">Descargar estos {list.length} (.md)</button>}
      </div>

      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {list.map((p) => {
          const hs = huecos(p.prompt); const v = fills[p.id] ?? {}; const esFav = favs.includes(p.id);
          return (
            <article key={p.id} className="px-card flex flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="hud text-base text-subtle">{catName(p.cat)}</p>
                  <h3 className="pixel-font text-xl font-bold leading-tight">{p.title}</h3>
                </div>
                <button type="button" onClick={() => toggleFav(p.id)} aria-pressed={esFav} aria-label={esFav ? `Quitar ${p.title} de favoritos` : `Guardar ${p.title} en favoritos`} className={`grid size-9 shrink-0 place-items-center rounded-lg border-2 border-fg text-lg ${esFav ? "bg-accent text-on-accent" : ""}`}>{esFav ? "★" : "☆"}</button>
              </div>
              <Vista p={p} v={v} />
              {hs.length > 0 && (
                <details className="rounded-lg border-2 border-line p-3">
                  <summary className="cursor-pointer text-sm font-bold">Completar los {hs.length} {hs.length === 1 ? "hueco" : "huecos"}</summary>
                  <div className="mt-2 space-y-2">
                    {hs.map((h) => {
                      const etiqueta = h.slice(1, -1); const largo = /pega/i.test(etiqueta);
                      return (
                        <label key={h} className="block">
                          <span className="text-xs text-subtle">{etiqueta}</span>
                          {largo
                            ? <textarea className="field min-h-20 !text-sm" value={v[h] ?? ""} maxLength={4000} onChange={(e) => setFill(p.id, h, e.target.value)} />
                            : <input className="field !text-sm" value={v[h] ?? ""} maxLength={200} onChange={(e) => setFill(p.id, h, e.target.value)} />}
                        </label>
                      );
                    })}
                  </div>
                  <p className="mt-2 text-xs text-subtle">Lo que escribas se queda en tu navegador.</p>
                </details>
              )}
              <p className="text-sm text-subtle"><Icon name="bulb" className="size-4" /> {p.tip}</p>
              <button type="button" onClick={() => copy(p)} className="px-btn mt-auto self-start !py-2 text-sm" aria-live="polite">{copied === p.id ? "¡Copiado! ✓" : hs.some((h) => v[h]?.trim()) ? "Copiar mi versión" : "Copiar prompt"}</button>
            </article>
          );
        })}
      </div>
      {list.length === 0 && (
        <p className="mt-6 text-muted">
          {cat === "favoritos" && !q.trim() ? "Todavía no marcaste favoritos. Toca la estrella de un prompt para guardarlo aquí." : "No hay prompts con esa búsqueda. Prueba con otra palabra."}{" "}
          {hayFiltro && <button type="button" onClick={() => { setCat("todos"); setQ(""); }} className="font-bold underline underline-offset-4">Ver todos</button>}
        </p>
      )}
    </div>
  );
}
