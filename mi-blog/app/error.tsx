"use client";
import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="mx-auto grid max-w-2xl place-items-center gap-5 px-4 py-20 text-center">
      <p className="hud text-2xl text-accent-2-ink">GAME OVER · ERROR</p>
      <h1 className="pixel-font text-4xl font-bold tracking-tight">Algo salió mal</h1>
      <p className="max-w-md text-lg text-muted">Esta página no pudo cargar. Suele arreglarse al reintentar. Si sigue pasando, escríbeme y lo reviso.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="px-btn primary">Reintentar</button>
        <Link href="/" className="px-btn">Volver al inicio</Link>
        <Link href="/contacto" className="px-btn">Avisarme</Link>
      </div>
    </section>
  );
}
