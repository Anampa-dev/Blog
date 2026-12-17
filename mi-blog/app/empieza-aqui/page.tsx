import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Empieza aquí",
  description: "Un recorrido paso a paso para empezar a usar la IA en tu trabajo o tu negocio, sin saber de tecnología.",
};

const path = [
  { lvl: "Nivel 1", t: "Entiende cómo pedirle cosas a la IA", d: "La fórmula y 5 prompts listos para copiar.", href: "/blog/prompts-para-usar-ia-en-tu-trabajo" },
  { lvl: "Nivel 2", t: "Elige la herramienta correcta", d: "Qué usar según lo que necesitas hacer.", href: "/blog/que-herramienta-de-ia-usar" },
  { lvl: "Nivel 3", t: "Úsala para aprender", d: "Estudia con IA sin copiar y pegar.", href: "/blog/estudiar-con-ia-sin-copiar-y-pegar" },
  { lvl: "Nivel 4", t: "Crea tus primeros afiches", d: "Método en 5 pasos para negocios.", href: "/blog/afiches-con-ia-para-tu-negocio" },
  { lvl: "Nivel 5", t: "Define qué necesita tu sitio web", d: "Lo esencial (y lo que no) para un negocio pequeño.", href: "/blog/sitio-web-para-un-negocio-pequeno" },
  { lvl: "Nivel 6", t: "Arma tu sitio con IA", d: "Por dónde empezar sin saber programar.", href: "/blog/armar-tu-sitio-con-ia-sin-programar" },
];

export default function EmpiezaAqui() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <PageHeader kicker="Para principiantes" title="Empieza aquí">
        <p>Si recién empiezas con la IA, sigue este recorrido en orden. Cada paso toma pocos minutos y construye sobre el anterior.</p>
      </PageHeader>

      <ol className="space-y-4">
        {path.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className="px-card hoverable flex flex-wrap items-center gap-4 p-5">
              <span className="hud rounded-lg border-2 border-fg bg-accent px-3 py-1 text-xl text-on-accent">{s.lvl}</span>
              <span className="min-w-0 flex-1">
                <span className="pixel-font block text-xl font-bold leading-tight">{s.t}</span>
                <span className="text-muted">{s.d}</span>
              </span>
              <span aria-hidden className="text-2xl">→</span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="px-card p-6">
          <p className="hud text-xl text-accent-2-ink">▸ Para llevarte</p>
          <h2 className="pixel-font text-2xl font-bold">Plantilla gratis de carta web</h2>
          <p className="mt-2 text-muted">Una carta con pedidos por WhatsApp lista para personalizar.</p>
          <Link href="/recursos" className="px-btn primary mt-4 inline-flex">Ver recursos →</Link>
        </div>
        <div>
          <h2 className="pixel-font text-2xl font-bold">Sigue aprendiendo cada semana</h2>
          <p className="mb-3 mt-2 text-muted">Un correo con ideas y prompts. Gratis y sin spam.</p>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
