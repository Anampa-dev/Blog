"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  deleteVideo, inspectVideo, listVideos, saveVideo, type StoredVideo,
} from "@/lib/videoStore";
import type { PublishedVideo } from "@/lib/videos";

const fmtSize = (b: number) =>
  b > 1e9 ? `${(b / 1e9).toFixed(2)} GB` : `${(b / 1e6).toFixed(1)} MB`;
const fmtDur = (s: number) => {
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

type Playing =
  | { kind: "local"; v: StoredVideo; url: string }
  | { kind: "pub"; v: PublishedVideo };

export default function VideoLibrary({ published }: { published: PublishedVideo[] }) {
  const [videos, setVideos] = useState<StoredVideo[]>([]);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState<Playing | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    try { setVideos(await listVideos()); } catch { setError("Tu navegador no permite guardar videos aquí."); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  async function addFiles(files: FileList | File[]) {
    setError("");
    setBusy(true);
    try {
      for (const f of Array.from(files)) {
        if (!f.type.startsWith("video/")) { setError(`"${f.name}" no es un video.`); continue; }
        const { duration, thumb } = await inspectVideo(f);
        await saveVideo({
          id: crypto.randomUUID(),
          title: f.name.replace(/\.[^.]+$/, ""),
          description: "",
          createdAt: Date.now(),
          size: f.size,
          type: f.type,
          duration,
          thumb,
          blob: f,
        });
      }
    } catch {
      setError("No se pudo guardar (¿poco espacio en el navegador?).");
    }
    setBusy(false);
    refresh();
  }

  async function update(v: StoredVideo, patch: Partial<StoredVideo>) {
    await saveVideo({ ...v, ...patch });
    refresh();
  }
  async function remove(v: StoredVideo) {
    if (!confirm(`¿Eliminar "${v.title}"?`)) return;
    await deleteVideo(v.id);
    refresh();
  }
  function playLocal(v: StoredVideo) {
    setPlaying({ kind: "local", v, url: URL.createObjectURL(v.blob) });
  }
  function close() {
    if (playing?.kind === "local") URL.revokeObjectURL(playing.url);
    setPlaying(null);
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  return (
    <div className="space-y-10">
      <section>
        <h2 className="text-lg font-semibold">Mi espacio privado</h2>
        <p className="mt-1 text-sm text-neutral-500">
          Sube tus videos personales. Se guardan solo en este navegador: no se envían a ningún servidor.
        </p>

        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); addFiles(e.dataTransfer.files); }}
          onClick={() => input.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current?.click()}
          className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition ${
            drag ? "border-red-500 bg-red-500/10" : "border-neutral-400/60 hover:border-neutral-500"
          }`}
        >
          <p className="font-medium">{busy ? "Guardando…" : "Arrastra videos aquí o haz clic para elegir"}</p>
          <p className="mt-1 text-xs text-neutral-500">MP4, WebM, MOV · varios a la vez</p>
          <input
            ref={input} type="file" accept="video/*" multiple hidden
            onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }}
          />
        </div>
        {error && <p className="mt-2 text-sm text-red-500" role="alert">{error}</p>}

        {videos.length === 0 ? (
          <p className="mt-6 text-sm text-neutral-500">Aún no has subido videos.</p>
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <li key={v.id} className="overflow-hidden rounded-xl border border-neutral-300/60 dark:border-neutral-800">
                <button type="button" onClick={() => playLocal(v)} className="group relative block w-full bg-neutral-900" aria-label={`Reproducir ${v.title}`}>
                  {v.thumb
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={v.thumb} alt="" className="aspect-video w-full object-cover" />
                    : <div className="aspect-video w-full" />}
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-4xl text-white opacity-80 transition group-hover:bg-black/40">▶</span>
                  {v.duration > 0 && (
                    <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs text-white">{fmtDur(v.duration)}</span>
                  )}
                </button>
                <div className="space-y-2 p-3">
                  <input
                    defaultValue={v.title}
                    onBlur={(e) => e.target.value !== v.title && update(v, { title: e.target.value || v.title })}
                    aria-label="Título"
                    className="w-full bg-transparent font-medium outline-none focus:ring-1 focus:ring-neutral-400 rounded"
                  />
                  <textarea
                    defaultValue={v.description}
                    onBlur={(e) => e.target.value !== v.description && update(v, { description: e.target.value })}
                    placeholder="Añade una descripción…"
                    aria-label="Descripción"
                    rows={2}
                    className="w-full resize-none bg-transparent text-sm text-neutral-500 outline-none focus:ring-1 focus:ring-neutral-400 rounded"
                  />
                  <div className="flex items-center justify-between text-xs text-neutral-500">
                    <span>{new Date(v.createdAt).toLocaleDateString("es-PE")} · {fmtSize(v.size)}</span>
                    <span className="flex gap-3">
                      <a href="#" onClick={(e) => { e.preventDefault(); const u = URL.createObjectURL(v.blob); const a = document.createElement("a"); a.href = u; a.download = `${v.title}.${v.type.split("/")[1] || "mp4"}`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); }} className="hover:underline">Descargar</a>
                      <button type="button" onClick={() => remove(v)} className="text-red-500 hover:underline">Eliminar</button>
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {published.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold">Publicados</h2>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {published.map((v, i) => (
              <li key={i} className="overflow-hidden rounded-xl border border-neutral-300/60 dark:border-neutral-800">
                <button type="button" onClick={() => setPlaying({ kind: "pub", v })} className="group relative block w-full bg-neutral-900" aria-label={`Reproducir ${v.title}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={v.poster || (v.youtube ? `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg` : "")}
                    alt="" className="aspect-video w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20 text-4xl text-white opacity-80 group-hover:bg-black/40">▶</span>
                </button>
                <div className="p-3">
                  <h3 className="font-medium">{v.title}</h3>
                  {v.description && <p className="mt-1 text-sm text-neutral-500">{v.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {playing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={close} role="dialog" aria-modal="true">
          <div className="w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex items-center justify-between text-white">
              <h3 className="font-medium">{playing.v.title}</h3>
              <button type="button" onClick={close} className="rounded px-2 py-1 hover:bg-white/10" aria-label="Cerrar">✕</button>
            </div>
            {playing.kind === "local" ? (
              <video src={playing.url} controls autoPlay className="aspect-video w-full rounded-lg bg-black" />
            ) : playing.v.youtube ? (
              <iframe
                className="aspect-video w-full rounded-lg"
                src={`https://www.youtube-nocookie.com/embed/${playing.v.youtube}?autoplay=1`}
                title={playing.v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
              />
            ) : (
              <video src={playing.v.src} controls autoPlay className="aspect-video w-full rounded-lg bg-black" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
