import Link from "next/link";
import HeroAvatar from "@/components/HeroAvatar";

export const metadata = { title: "404 · Página no encontrada" };

export default function NotFound() {
  return (
    <section className="mx-auto grid max-w-3xl place-items-center gap-6 px-4 py-20 text-center">
      <HeroAvatar className="float-y w-32" />
      <p className="hud text-2xl text-accent-2-ink">GAME OVER · ERROR 404</p>
      <h1 className="pixel-font text-5xl font-bold tracking-tight">Este nivel no existe</h1>
      <p className="max-w-md text-lg text-muted">La página que buscas se movió o nunca estuvo aquí. Vuelve al mapa y sigue explorando.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="px-btn primary">▶ Volver al inicio</Link>
        <Link href="/blog" className="px-btn">Ir al blog</Link>
        <Link href="/search" className="px-btn">Buscar</Link>
      </div>
    </section>
  );
}
