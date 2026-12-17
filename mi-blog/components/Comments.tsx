"use client";
import { useEffect, useRef, useState } from "react";
import { giscus } from "@/lib/giscus";
import { site } from "@/config/site";

const { repo, repoId, category, categoryId } = giscus;
const tema = () => (document.documentElement.classList.contains("dark") ? "dark" : "light");

const reglas = [
  "Aporta: una duda, una experiencia propia o una corrección.",
  "Sé respetuoso. Borro lo ofensivo y el spam.",
  "No pongas datos personales (teléfono, correo) en un comentario público.",
];

/**
 * Comentarios con Giscus (GitHub Discussions), cargados solo cuando llegas a la sección.
 * Si Giscus aún no está activo en el repositorio, muestra una alternativa por WhatsApp.
 */
export default function Comments({ ready, title }: { ready: boolean; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cargado, setCargado] = useState(false);
  const configurado = Boolean(repo && repoId && category && categoryId);
  const activo = ready && configurado;

  useEffect(() => {
    if (!activo || !ref.current) return;
    const node = ref.current;
    let creado = false;
    const montar = () => {
      if (creado) return;
      creado = true;
      const s = document.createElement("script");
      s.src = "https://giscus.app/client.js";
      s.async = true;
      s.crossOrigin = "anonymous";
      s.onload = () => setCargado(true);
      const attrs: Record<string, string> = {
        "data-repo": repo, "data-repo-id": repoId, "data-category": category, "data-category-id": categoryId,
        "data-mapping": "pathname", "data-strict": "1", "data-reactions-enabled": "1", "data-emit-metadata": "0",
        "data-input-position": "top", "data-theme": tema(), "data-lang": "es", "data-loading": "lazy",
      };
      Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
      node.appendChild(s);
    };
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { montar(); io.disconnect(); } }, { rootMargin: "400px" });
    io.observe(node);
    // Si cambias entre tema claro y oscuro, el cuadro de comentarios lo sigue.
    const mo = new MutationObserver(() => {
      const f = document.querySelector<HTMLIFrameElement>("iframe.giscus-frame");
      f?.contentWindow?.postMessage({ giscus: { setConfig: { theme: tema() } } }, "https://giscus.app");
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => { io.disconnect(); mo.disconnect(); node.innerHTML = ""; };
  }, [activo]);

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hola Gustavo, leí "${title}" y quiero comentarte algo.`)}`;
  return (
    <section id="comentarios" aria-label="Comentarios" className="mt-14 scroll-mt-24">
      <h2 className="pixel-font text-2xl font-bold">Comentarios</h2>
      <ul className="mt-2 space-y-1 text-sm text-muted">
        {reglas.map((r) => <li key={r} className="ml-4 list-[square] marker:text-accent-2-ink">{r}</li>)}
      </ul>
      {activo ? (
        <>
          <p className="mt-3 text-sm text-muted">Inicia sesión con GitHub para comentar.</p>
          {!cargado && <p className="mt-2 text-sm text-subtle" role="status">Cargando comentarios…</p>}
          <div ref={ref} className="mt-4" />
        </>
      ) : (
        <div className="px-card mt-4 p-5">
          <p className="font-bold">Los comentarios públicos todavía no están activos.</p>
          <p className="mt-1 text-muted">Si quieres corregir algo, aportar o preguntar, escríbeme directo. Leo todo y respondo personalmente.</p>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="px-btn primary mt-3 inline-flex">Comentar por WhatsApp ↗</a>
        </div>
      )}
    </section>
  );
}
