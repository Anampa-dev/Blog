import Link from "next/link";
import { site } from "@/config/site";

export default function AuthorBox() {
  return (
    <aside className="px-card mt-12 flex flex-wrap items-center gap-5 p-5" aria-label="Sobre el autor">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/fotos/gustavo-retrato.webp" alt="Gustavo Anampa Ventura" width={96} height={96} loading="lazy" className="size-24 shrink-0 rounded-xl border-2 border-fg object-cover" />
      <div className="min-w-0 flex-1" style={{ minWidth: "14rem" }}>
        <p className="hud text-lg text-subtle">Escrito por</p>
        <p className="pixel-font text-xl font-bold">Gustavo Anampa Ventura</p>
        <p className="mt-1 text-muted">Ayudo a personas y negocios a usar la IA y la tecnología sin vueltas técnicas. Vivo en {site.location}.</p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
          <Link href="/about" className="underline underline-offset-4">Sobre mí</Link>
          <Link href="/servicios" className="underline underline-offset-4">Servicios</Link>
          <Link href="/contacto" className="underline underline-offset-4">Escríbeme</Link>
        </p>
      </div>
    </aside>
  );
}
