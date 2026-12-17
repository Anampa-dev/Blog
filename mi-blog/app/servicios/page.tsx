import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import ServiceCard, { serviceWhatsApp } from "@/components/ServiceCard";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Servicios",
  description: "Newsletter gratis, plantillas, asesoría 1:1, sitios web profesionales y software a medida. Elige según lo que necesitas y si quieres hacerlo tú o que lo haga yo.",
};

const steps = [
  { n: "01", t: "Me escribes", d: "Cuéntame qué necesitas, aunque no sepas cómo se llama." },
  { n: "02", t: "Conversamos", d: "Entiendo tu caso y te explico las opciones sin tecnicismos." },
  { n: "03", t: "Propuesta clara", d: "Te digo qué haríamos, en qué orden, cuánto toma y cuánto cuesta." },
  { n: "04", t: "Lo hacemos", d: "Trabajamos por etapas, con avances que puedes ver y probar." },
];

const comparar = [
  { slug: "newsletter", quien: "Tú aprendes", tiempo: "Un correo a la semana", costo: "Gratis" },
  { slug: "tu-sitio-con-ia", quien: "Tú lo haces, con mis plantillas", tiempo: "A tu ritmo", costo: "Gratis" },
  { slug: "asesoria", quien: "Lo trabajamos juntos", tiempo: "Una sesión de 60 min", costo: "Te lo confirmo por WhatsApp" },
  { slug: "sitio-web", quien: "Lo hago yo por ti", tiempo: "7 a 15 días hábiles", costo: "Propuesta por escrito" },
  { slug: "a-medida", quien: "Lo construyo para tu equipo", tiempo: "Según el proyecto", costo: "Propuesta por escrito" },
];

const principios = [
  { i: "chat", t: "Sin tecnicismos", d: "Te explico con palabras simples, sin jerga que no necesitas." },
  { i: "receipt", t: "Todo por escrito", d: "Alcance, plazo y precio claros antes de empezar. Sin sorpresas." },
  { i: "check", t: "Por etapas", d: "Avances que puedes ver y probar, para corregir a tiempo." },
  { i: "ok", t: "Con ejemplos reales", d: "Lo que ofrezco ya lo hice: está en los proyectos y en las herramientas gratis." },
];

export default function ServiciosPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: profile.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const nombre = (slug: string) => profile.services.find((s) => s.slug === slug);
  const ejemplos = projects.filter((p) => p.featured).slice(0, 3);
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHeader kicker="¿Cómo te ayudo?" title="Servicios">
        <p>Para quien quiere aprender, para quien prefiere que se lo hagan y para equipos que necesitan algo a medida. Elige el que se parezca a lo que buscas.</p>
      </PageHeader>

      <ul className="mb-10 flex flex-wrap gap-2" aria-label="Ir a un servicio">
        {profile.services.map((s) => (
          <li key={s.slug}><a href={`#${s.slug}`} className="chip !text-sm"><Icon name={s.glyph} className="size-4" /> {s.title}</a></li>
        ))}
      </ul>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {profile.services.map((s) => (<ServiceCard key={s.slug} s={s} />))}
      </div>

      <h2 className="pixel-font mt-20 text-2xl font-bold md:text-3xl">¿Cuál me conviene?</h2>
      <p className="mt-2 max-w-3xl text-muted">Compara de un vistazo: quién hace el trabajo, cuánto toma y cuánto cuesta.</p>
      <div className="px-card mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b-2 border-fg">
              <th className="p-4 pixel-font text-lg">Servicio</th>
              <th className="p-4 pixel-font text-lg">Quién lo hace</th>
              <th className="p-4 pixel-font text-lg">Tiempo</th>
              <th className="p-4 pixel-font text-lg">Costo</th>
            </tr>
          </thead>
          <tbody>
            {comparar.map((r) => (
              <tr key={r.slug} className="border-b border-line last:border-0">
                <th className="p-4 font-bold"><a href={`#${r.slug}`} className="underline-offset-4 hover:underline">{nombre(r.slug)?.title}</a></th>
                <td className="p-4 text-muted">{r.quien}</td>
                <td className="p-4 text-muted">{r.tiempo}</td>
                <td className="p-4">{r.costo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="pixel-font mt-20 text-2xl font-bold md:text-3xl">Cómo trabajamos</h2>
      <ol className="mt-6 grid gap-5 md:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="px-card p-5">
            <p className="hud text-2xl text-accent-2-ink">{s.n}</p>
            <h3 className="pixel-font text-xl font-bold">{s.t}</h3>
            <p className="mt-1 text-muted">{s.d}</p>
          </li>
        ))}
      </ol>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principios.map((p) => (
          <li key={p.t} className="flex gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={p.i} className="size-5" /></span>
            <span><strong className="block">{p.t}</strong><span className="text-sm text-muted">{p.d}</span></span>
          </li>
        ))}
      </ul>

      <h2 className="pixel-font mt-20 text-2xl font-bold md:text-3xl">Quién te atiende</h2>
      <div className="px-card mt-6 flex flex-wrap items-center gap-6 p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/gustavo-retrato.webp" alt="Gustavo Anampa Ventura" width={120} height={120} loading="lazy" className="size-28 shrink-0 rounded-xl border-2 border-fg object-cover" />
        <div className="min-w-0 flex-1" style={{ minWidth: "16rem" }}>
          <p className="pixel-font text-xl font-bold">Gustavo Anampa Ventura</p>
          <p className="mt-1 text-muted">{profile.summary}</p>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
            <Link href="/about" className="underline underline-offset-4">Sobre mí</Link>
            <Link href="/proyectos" className="underline underline-offset-4">Proyectos</Link>
            <Link href="/cv" className="underline underline-offset-4">CV</Link>
          </p>
        </div>
      </div>

      {ejemplos.length > 0 && (
        <>
          <h2 className="pixel-font mt-16 text-2xl font-bold md:text-3xl">Trabajo que respalda esto</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {ejemplos.map((p) => (
              <li key={p.slug}>
                <Link href="/proyectos" className="px-card hoverable block h-full p-5">
                  <span className="pixel-font block text-xl font-bold">{p.title}</span>
                  <span className="mt-1 block font-semibold text-accent-2-ink">{p.tagline}</span>
                  <span className="mt-2 block text-sm text-muted">{p.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      <h2 className="pixel-font mt-16 text-2xl font-bold md:text-3xl">Preguntas frecuentes</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {profile.faq.map((f) => (
          <details key={f.q} className="px-card group p-5">
            <summary className="cursor-pointer list-none font-bold marker:hidden">{f.q}<span className="float-right text-accent-2-ink transition-transform group-open:rotate-45" aria-hidden>+</span></summary>
            <p className="mt-3 text-muted">{f.a}</p>
          </details>
        ))}
      </div>

      <CtaBand title="¿No sabes cuál elegir?" text="Cuéntame tu caso y te recomiendo por dónde empezar.">
        <a href={serviceWhatsApp("no sé cuál servicio elegir")} target="_blank" rel="noopener noreferrer" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">WhatsApp ↗</a>
        <Link href="/contacto" className="px-btn">Más formas de contacto</Link>
      </CtaBand>
    </section>
  );
}
