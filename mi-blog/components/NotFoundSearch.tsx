"use client";
import { usePathname } from "next/navigation";

/** Buscador del 404: ya trae escrito lo que parece que buscabas, según la dirección. */
export default function NotFoundSearch() {
  const path = usePathname() ?? "";
  const sugerido = decodeURIComponent(path.split("/").filter(Boolean).pop() ?? "").replace(/[-_]+/g, " ").replace(/\.\w+$/, "").trim();
  return (
    <form action="/search" method="get" role="search" className="flex w-full max-w-md gap-2">
      <label className="min-w-0 flex-1">
        <span className="sr-only">Buscar en el blog</span>
        <input key={sugerido} name="q" type="search" defaultValue={sugerido} placeholder="Busca un tema, una herramienta…" className="field" />
      </label>
      <button type="submit" className="px-btn primary">Buscar</button>
    </form>
  );
}
