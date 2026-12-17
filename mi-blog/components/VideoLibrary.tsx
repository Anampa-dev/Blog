"use client";
import { IconTile } from "@/components/Icon";
import { useCallback, useEffect, useRef, useState } from "react";
import { deleteVideo, inspectVideo, listVideos, saveVideo, type StoredVideo } from "@/lib/videoStore";
import type { PublishedVideo } from "@/lib/videos";

const fmtSize = (b: number) => (b > 1e9 ? `${(b / 1e9).toFixed(2)} GB` : `${(b / 1e6).toFixed(1)} MB`);
const fmtDur = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

type Playing = { kind: "local"; v: StoredVideo; url: string } | { kind: "pub"; v: PublishedVideo };

export default function VideoLibrary({ published }: { published: PublishedVideo[] }) {
  const [videos, setVideos] = useState<StoredVideo[]>([]);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState<Playing | null>(null);
  const [cat, setCat] = useState("Todos");
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [orden, setOrden] = useState<"reciente" | "titulo" | "tamano">("reciente");
  const [cuota, setCuota] = useState<{ usado: number; total: number } | null>(null);
  const [aviso, setAviso] = useState("");

  const refresh = useCallback(async () => {
    try { setVideos(await listVideos()); } catch { setError("Tu navegador no permite guardar videos aquí."); }
  }, []);
  useEffect(() => {
    let on = true;
    listVideos().then((v) => on && setVideos(v)).catch(() => on && setError("Tu navegador no permite guardar videos aquí."));
    return () => { on = false; };
  }, []);

  const medirCuota = useCallback(() => {
    navigator.storage?.estimate?.().then((e) => setCuota({ usado: e.usage ?? 0, total: e.quota ?? 0 })).catch(() => {});
  }, []);
  useEffect(() => { medirCuota(); }, [medirCuota, videos]);
  async function protegerEspacio() {
    try {
      const ok = await navigator.storage?.persist?.();
      setAviso(ok ? "Listo: el navegador no borrará tus videos por falta de espacio." : "Tu navegador no lo concedió. Si un video es importante, descárgalo y guarda una copia.");
    } catch { setAviso("Tu navegador no permite esta opción."); }
  }

  async function addFiles(files: FileList | File[]) {
    setError("");
    setBusy(true);
    try {
      for (const f of Array.from(files)) {
        if (!f.type.startsWith("video/")) { setError(`"${f.name}" no es un video.`); continue; }
        const { duration, thumb } = await inspectVideo(f);
        await saveVideo({
          id: crypto.randomUUID(), title: f.name.replace(/\.[^.]+$/, ""), description: "",
          createdAt: Date.now(), size: f.size, type: f.type, duration, thumb, blob: f,
        });
      }
    } catch {
      setError("No se pudo guardar (¿poco espacio en el navegador?).");
    }
    setBusy(false);
    refresh();
  }
  async function update(v: StoredVideo, patch: Partial<StoredVideo>) { await saveVideo({ ...v, ...patch }); refresh(); }
  async function remove(v: StoredVideo) {
    if (!confirm(`¿Eliminar "${v.title}"? No se puede deshacer.`)) return;
    await deleteVideo(v.id);
    refresh();
  }
  function download(v: StoredVideo) {
    const u = URL.createObjectURL(v.blob);
    const a = document.createElement("a");
    a.href = u; a.download = `${v.title}.${v.type.split("/")[1] || "mp4"}`; a.click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
  const close = useCallback(() => {
    setPlaying((p) => { if (p?.kind === "local") URL.revokeObjectURL(p.url); return null; });
  }, []);
  useEffect(() => {
    if (!playing) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [playing, close]);

  const cats = ["Todos", ...Array.from(new Set(published.map((v) => v.category).filter(Boolean) as string[]))];
  const nq = q.trim().toLowerCase();
  const locales = videos
    .filter((v) => !nq || `${v.title} ${v.description}`.toLowerCase().includes(nq))
    .sort((a, b) => (orden === "titulo" ? a.title.localeCompare(b.title) : orden === "tamano" ? b.size - a.size : b.createdAt - a.createdAt));
  const totalBytes = videos.reduce((t, v) => t + v.size, 0);
  const shown = cat === "Todos" ? published : published.filter((v) => v.category === cat);

  return (
    <div className="space-y-14">
      <section aria-labelledby="privado">
        <p className="hud text-xl text-accent-2-ink">▸ Solo para ti</p>
        <h2 id="privado" className="pixel-font text-3xl font-bold">Mi espacio privado</h2>
        <p className="mt-2 max-w-2xl text-muted">
          Sube tus videos personales. Se guardan <strong className="text-fg">solo en este navegador</strong>: no se envían a ningún servidor ni los ve nadie más.
        </p>

        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
          onClick={() => input.current?.click()}
          role="button" tabIndex={0}
          aria-label="Subir videos: arrastra archivos o pulsa Enter para elegir"
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), input.current?.click())}
          className={`mt-6 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-[3px] border-dashed px-6 py-12 text-center transition ${drag ? "border-accent-2 bg-accent-2/10 scale-[1.01]" : "border-fg bg-surface hover:bg-surface-2"}`}
        >
          <IconTile name={busy ? "clock" : "video"} size="lg" />
          <p className="pixel-font mt-2 text-2xl font-bold">{busy ? "Guardando…" : "Arrastra tus videos aquí"}</p>
          <p className="mt-1 text-muted">o pulsa para elegirlos · MP4, WebM, MOV · varios a la vez</p>
          <input ref={input} type="file" accept="video/*" multiple hidden onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
        </div>
        {error && <p className="mt-3 font-semibold text-red-600 dark:text-red-400" role="alert">{error}</p>}

        {videos.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <input type="search" className="field !w-56" placeholder="Buscar en mis videos…" aria-label="Buscar en mis videos" value={q} onChange={(e) => setQ(e.target.value)} />
            <label className="flex items-center gap-2 text-sm"><span className="hud text-lg text-subtle">Orden</span>
              <select className="field !w-auto" value={orden} onChange={(e) => setOrden(e.target.value as typeof orden)}>
                <option value="reciente">Más recientes</option><option value="titulo">Por título</option><option value="tamano">Más pesados</option>
              </select>
            </label>
            <span className="text-sm text-subtle">{videos.length} {videos.length === 1 ? "video" : "videos"} · {fmtSize(totalBytes)}</span>
          </div>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-subtle">
          {cuota && cuota.total > 0 && <span>Espacio del navegador usado: {fmtSize(cuota.usado)} de {fmtSize(cuota.total)}</span>}
          <button type="button" onClick={protegerEspacio} className="underline underline-offset-4">Evitar que el navegador los borre</button>
          {aviso && <span role="status">{aviso}</span>}
        </div>

        {videos.length === 0 ? (
          <p className="hud mt-6 text-2xl text-subtle">Aún no has subido videos. Press start_</p>
        ) : (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {locales.length === 0 && <li className="text-muted">Ningún video coincide con tu búsqueda.</li>}
            {locales.map((v) => (
              <li key={v.id} className="px-card overflow-hidden">
                <button type="button" onClick={() => setPlaying({ kind: "local", v, url: URL.createObjectURL(v.blob) })} className="group relative block w-full border-b-2 border-fg bg-black" aria-label={`Reproducir ${v.title}`}>
                  {v.thumb
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={v.thumb} alt="" className="aspect-video w-full object-cover" />
                    : <div className="aspect-video w-full" />}
                  <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/45">
                    <span className="grid size-14 place-items-center rounded-full border-2 border-fg bg-accent text-xl text-on-accent shadow-[3px_3px_0_var(--shadow)] transition-transform group-hover:scale-110">▶</span>
                  </span>
                  {v.duration > 0 && <span className="hud absolute bottom-2 right-2 rounded bg-black/85 px-1.5 text-lg text-white">{fmtDur(v.duration)}</span>}
                </button>
                <div className="space-y-2 p-4">
                  <input defaultValue={v.title} onBlur={(e) => e.target.value !== v.title && update(v, { title: e.target.value || v.title })} aria-label="Título" className="w-full rounded bg-transparent font-bold outline-none focus:ring-2 focus:ring-accent-2" />
                  <textarea defaultValue={v.description} onBlur={(e) => e.target.value !== v.description && update(v, { description: e.target.value })} placeholder="Añade una descripción…" aria-label="Descripción" rows={2} className="w-full resize-none rounded bg-transparent text-sm text-muted outline-none focus:ring-2 focus:ring-accent-2" />
                  <div className="flex items-center justify-between text-sm text-subtle">
                    <span>{new Date(v.createdAt).toLocaleDateString("es-PE")} · {fmtSize(v.size)}</span>
                    <span className="flex gap-3 font-semibold">
                      <button type="button" onClick={() => download(v)} className="hover:underline">Descargar</button>
                      <button type="button" onClick={() => remove(v)} className="text-red-600 hover:underline dark:text-red-400">Eliminar</button>
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {published.length === 0 ? (
        <section aria-labelledby="publicados">
          <p className="hud text-xl text-accent-2-ink">▸ Para todos</p>
          <h2 id="publicados" className="pixel-font text-3xl font-bold">Publicados</h2>
          <div className="px-card mt-4 max-w-2xl p-6">
            <p className="pixel-font text-xl font-bold">Todavía no hay videos publicados aquí</p>
            <p className="mt-2 text-muted">Cuando suba tutoriales, aparecerán en esta sección con filtros por tema. Mientras tanto, puedes seguir mi canal.</p>
          </div>
        </section>
      ) : (
        <section aria-labelledby="publicados">
          <p className="hud text-xl text-accent-2-ink">▸ Para todos</p>
          <h2 id="publicados" className="pixel-font text-3xl font-bold">Publicados</h2>
          {cats.length > 2 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Listas">
              {cats.map((c) => (
                <li key={c}><button type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={`chip !text-sm cursor-pointer ${cat === c ? "on" : ""}`}>{c}</button></li>
              ))}
            </ul>
          )}
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((v, i) => (
              <li key={i} className="px-card hoverable overflow-hidden">
                <button type="button" onClick={() => setPlaying({ kind: "pub", v })} className="group relative block w-full border-b-2 border-fg bg-black" aria-label={`Reproducir ${v.title}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.poster || (v.youtube ? `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg` : "")} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                  <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/45">
                    <span className="grid size-14 place-items-center rounded-full border-2 border-fg bg-accent text-xl text-on-accent shadow-[3px_3px_0_var(--shadow)]">▶</span>
                  </span>
                </button>
                <div className="p-4">
                  {v.category && <p className="hud text-lg text-accent-2-ink">{v.category}</p>}
                  <h3 className="font-bold">{v.title}</h3>
                  {v.description && <p className="mt-1 text-sm text-muted">{v.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {playing && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-4" onClick={close} role="dialog" aria-modal="true" aria-label={playing.v.title}>
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between gap-4 text-white">
              <h3 className="pixel-font text-2xl font-bold">{playing.v.title}</h3>
              <button type="button" onClick={close} className="px-btn !px-4 !py-2 text-sm" autoFocus>Cerrar ✕</button>
            </div>
            {playing.kind === "local" ? (
              <video src={playing.url} controls autoPlay className="aspect-video w-full rounded-xl border-2 border-white/30 bg-black" />
            ) : playing.v.youtube ? (
              <iframe className="aspect-video w-full rounded-xl border-2 border-white/30" src={`https://www.youtube-nocookie.com/embed/${playing.v.youtube}?autoplay=1`} title={playing.v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            ) : (
              <video src={playing.v.src} controls autoPlay className="aspect-video w-full rounded-xl border-2 border-white/30 bg-black" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
