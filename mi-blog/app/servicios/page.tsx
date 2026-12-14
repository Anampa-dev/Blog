import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ServiceCard, { serviceWhatsApp } from "@/components/ServiceCard";
import { profile } from "@/lib/profile";

export const metadata = {
  title: "Servicios",
  description: "Newsletter, asesoría 1:1, tu propio sitio con IA, sitios web profesionales y software a medida.",
};

const steps = [
  { n: "01", t: "Me escribes", d: "Cuéntame qué necesitas, aunque no sepas cómo se llama." },
  { n: "02", t: "Conversamos", d: "Entiendo tu caso y te explico las opciones sin tecnicismos." },
  { n: "03", t: "Propuesta clara", d: "Te digo qué haríamos, en qué orden y cuánto toma." },
  { n: "04", t: "Lo hacemos", d: "Trabajamos por etapas, con avances que puedes ver y probar." },
];

export default function ServiciosPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: profile.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHeader kicker="¿Cómo te ayudo?" title="Servicios">
        <p>Para quien quiere aprender, para quien prefiere que se lo hagan y para equipos que necesitan algo a medida. Elige el que se parezca a lo que buscas.</p>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {profile.services.map((s) => (<ServiceCard key={s.slug} s={s} />))}
      </div>

      <h2 className="pixel-font mt-20 text-3xl font-bold">Cómo trabajamos</h2>
      <ol className="mt-6 grid gap-5 md:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="px-card p-5">
            <p className="hud text-2xl text-accent-2-ink">{s.n}</p>
            <h3 className="pixel-font text-xl font-bold">{s.t}</h3>
            <p className="mt-1 text-muted">{s.d}</p>
          </li>
        ))}
      </ol>

      <h2 className="pixel-font mt-20 text-3xl font-bold">Preguntas frecuentes</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {profile.faq.map((f) => (
          <details key={f.q} className="px-card group p-5">
            <summary className="cursor-pointer list-none font-bold marker:hidden">{f.q}<span className="float-right text-accent-2-ink transition-transform group-open:rotate-45" aria-hidden>+</span></summary>
            <p className="mt-3 text-muted">{f.a}</p>
          </details>
        ))}
      </div>

      <div className="px-card mt-20 flex flex-wrap items-center justify-between gap-6 p-8" style={{ background: "var(--accent)", color: "var(--on-accent)", boxShadow: "5px 5px 0 var(--shadow)" }}>
        <div>
          <h2 className="pixel-font text-3xl font-bold">¿No sabes cuál elegir?</h2>
          <p className="mt-1 font-medium">Cuéntame tu caso y te recomiendo por dónde empezar.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={serviceWhatsApp("no sé cuál servicio elegir")} target="_blank" rel="noopener noreferrer" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">WhatsApp ↗</a>
          <Link href="/contacto" className="px-btn">Formulario</Link>
        </div>
      </div>
    </section>
  );
}
