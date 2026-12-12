"use client";
import { useEffect, useRef } from "react";

const repo = process.env.NEXT_PUBLIC_GISCUS_REPO;
const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID;
const category = process.env.NEXT_PUBLIC_GISCUS_CATEGORY;
const categoryId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID;

/** Comentarios con Giscus (GitHub Discussions). Solo se muestra si están configuradas las variables. */
export default function Comments() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!repo || !repoId || !category || !categoryId || !ref.current) return;
    const node = ref.current;
    const s = document.createElement("script");
    s.src = "https://giscus.app/client.js";
    s.async = true;
    s.crossOrigin = "anonymous";
    const attrs: Record<string, string> = {
      "data-repo": repo, "data-repo-id": repoId, "data-category": category, "data-category-id": categoryId,
      "data-mapping": "pathname", "data-strict": "1", "data-reactions-enabled": "1", "data-emit-metadata": "0",
      "data-input-position": "top", "data-theme": document.documentElement.classList.contains("dark") ? "dark" : "light",
      "data-lang": "es",
    };
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
    node.appendChild(s);
    return () => { node.innerHTML = ""; };
  }, []);
  if (!repo || !repoId || !category || !categoryId) return null;
  return (
    <section aria-label="Comentarios" className="mt-14">
      <h2 className="pixel-font text-2xl font-bold">Comentarios</h2>
      <p className="text-sm text-muted">Inicia sesión con GitHub para comentar.</p>
      <div ref={ref} className="mt-4" />
    </section>
  );
}
