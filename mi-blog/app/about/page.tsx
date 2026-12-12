import Link from "next/link";
import { site } from "@/config/site";

export const metadata = { title: "Acerca", description: site.description };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Acerca de mí</h1>
      <div className="mt-4 space-y-4 text-neutral-700 dark:text-neutral-300">
        <p>
          Soy <strong>{site.name}</strong>, {site.title.toLowerCase()}, de Lima, Perú.
        </p>
        <p>
          Construyo software y análisis de datos a partir de problemas reales: una carta web con
          pedidos por WhatsApp para una pastelería, un agente Android que explica sus decisiones y
          un análisis de ventas con SQL.
        </p>
        <p>
          Este blog es donde cuento cómo los hice. Mira los{" "}
          <Link href="/blog" className="underline underline-offset-4">artículos</Link>, los{" "}
          <Link href="/videos" className="underline underline-offset-4">videos</Link> o mi código en{" "}
          <a href={site.social.github} className="underline underline-offset-4">GitHub</a>.
        </p>
      </div>
    </section>
  );
}
