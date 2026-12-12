import Link from "next/link";
import HeroAvatar from "@/components/HeroAvatar";
import PageHeader from "@/components/PageHeader";
import { site } from "@/config/site";

export const metadata = { title: "Acerca", description: site.description };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <PageHeader kicker="Personaje" title="Acerca de mí" />
      <div className="grid items-start gap-10 md:grid-cols-[1fr_260px]">
        <div className="space-y-5 text-lg text-muted">
          <p>
            Soy <strong className="text-fg">{site.name}</strong>, {site.title.toLowerCase()}, de Lima, Perú.
          </p>
          <p>
            Construyo software y análisis de datos a partir de problemas reales: una carta web con pedidos por
            WhatsApp para una pastelería, un agente Android que explica sus decisiones y un análisis de ventas con SQL.
          </p>
          <p>
            Este blog es donde cuento cómo los hice y qué aprendí en el camino. Mira los{" "}
            <Link href="/blog" className="font-bold text-accent-2-ink underline underline-offset-4">artículos</Link>, los{" "}
            <Link href="/proyectos" className="font-bold text-accent-2-ink underline underline-offset-4">proyectos</Link> o mi
            código en <a href={site.social.github} className="font-bold text-accent-2-ink underline underline-offset-4">GitHub</a>.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={site.cv} download className="px-btn primary">Descargar CV ↓</a>
            <Link href="/contacto" className="px-btn">Contáctame</Link>
          </div>
          <h2 className="pixel-font pt-6 text-2xl font-bold text-fg">Inventario de herramientas</h2>
          <ul className="flex flex-wrap gap-2">
            {site.skills.map((s) => <li key={s} className="chip !text-sm">{s}</li>)}
          </ul>
        </div>
        <div className="px-card p-6">
          <HeroAvatar className="mx-auto w-40" />
          <p className="hud mt-3 text-center text-xl text-subtle">Gustavo · nivel ∞</p>
        </div>
      </div>
    </section>
  );
}
