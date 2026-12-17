import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { serviceWhatsApp } from "@/components/ServiceCard";
import templates from "@/content/templates.json";

export const metadata = {
  title: "Plantillas con IA",
  description: "Plantillas de sitio web y afiches listas para personalizar con IA: elige una, pasa tu información y publícala.",
};

const steps = [
  { n: "01", t: "Elige una plantilla", d: "La que se parezca a tu negocio o proyecto." },
  { n: "02", t: "Pasa tu información", d: "Con un prompt guiado, la IA adapta textos y datos." },
  { n: "03", t: "Revisa y ajusta", d: "Cambias fotos, colores y precios a tu gusto." },
  { n: "04", t: "Publica", d: "Te explico cómo ponerla en internet, con tu dominio si quieres." },
];

const compare = [
  { k: "Cómo empiezas", a: "Plantilla en blanco o un editor de arrastrar y soltar", b: "Plantilla + prompts que llenan tu contenido por ti" },
  { k: "Los textos", a: "Los escribes tú o quedan con relleno", b: "La IA los redacta con tu información, tú los revisas" },
  { k: "Acompañamiento", a: "Centro de ayuda y tutoriales generales", b: "Una persona real a la que le puedes escribir por WhatsApp" },
  { k: "Pensada para", a: "Cualquier país y rubro", b: "Negocios y emprendedores hispanohablantes, con WhatsApp como canal" },
  { k: "Resultado", a: "Depende de tu tiempo y tu ojo de diseño", b: "Un sitio simple, claro y que lleva al cliente a escribirte" },
];

export default function PlantillasPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Tu sitio con IA" title="Plantillas para personalizar con IA">
        <p>Para quien quiere armar su propio sitio o sus afiches sin saber programar ni diseñar. Eliges una base, la IA te ayuda a llenarla y yo te acompaño.</p>
      </PageHeader>

      <div className="grid gap-6 md:grid-cols-2">
        {templates.map((t) => (
          <article key={t.slug} className="px-card hoverable flex flex-col overflow-hidden" id={t.slug}>
            <div className="pixel-grid flex items-center gap-3 border-b-2 border-fg px-5 py-4" style={{ background: `linear-gradient(135deg, ${t.palette[0]}, ${t.palette[1]})` }}>
              <span className="text-4xl" aria-hidden>{t.glyph}</span>
              <h2 className="pixel-font text-2xl font-bold leading-tight text-[#12130d] mix-blend-normal">{t.title}</h2>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <p className="font-semibold text-accent-2-ink">Para: {t.for}</p>
              <ul className="list-inside list-disc space-y-1 text-muted">
                {t.includes.map((i) => (<li key={i}>{i}</li>))}
              </ul>
              <p className="hud text-lg text-subtle">{t.status}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                {"download" in t && t.download && <a href={t.download} className="px-btn primary">Descargar gratis ↓</a>}
                {t.demo && <a href={t.demo} target="_blank" rel="noopener noreferrer" className="px-btn">Ver ejemplo ↗</a>}
                <a href={serviceWhatsApp(`la plantilla "${t.title}"`)} target="_blank" rel="noopener noreferrer" className="px-btn primary">Me interesa ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <h2 className="pixel-font mt-20 text-3xl font-bold">Cómo funciona</h2>
      <ol className="mt-6 grid gap-5 md:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="px-card p-5">
            <p className="hud text-2xl text-accent-2-ink">{s.n}</p>
            <h3 className="pixel-font text-xl font-bold">{s.t}</h3>
            <p className="mt-1 text-muted">{s.d}</p>
          </li>
        ))}
      </ol>

      <h2 className="pixel-font mt-20 text-3xl font-bold">¿En qué se diferencia de otras plantillas?</h2>
      <p className="mt-2 max-w-3xl text-muted">
        Ya existen constructores de sitios (como Wix o Squarespace), editores de diseño (como Canva) y plantillas para Notion. Son buenas herramientas; esta propuesta es otra cosa: <strong className="text-fg">plantilla + IA + acompañamiento</strong>, pensada para llevar al cliente a tu WhatsApp.
      </p>
      <div className="px-card mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className="border-b-2 border-fg">
              <th className="p-4" />
              <th className="p-4 pixel-font text-lg">Plantillas del mercado</th>
              <th className="p-4 pixel-font text-lg text-accent-2-ink">Tu sitio con IA</th>
            </tr>
          </thead>
          <tbody>
            {compare.map((r) => (
              <tr key={r.k} className="border-b border-line last:border-0">
                <th className="p-4 font-bold">{r.k}</th>
                <td className="p-4 text-muted">{r.a}</td>
                <td className="p-4">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-subtle">Comparación general de enfoque, no de precios ni funciones específicas de cada marca.</p>

      <div className="px-card mt-20 flex flex-wrap items-center justify-between gap-6 p-8" style={{ background: "var(--accent)", color: "var(--on-accent)", boxShadow: "5px 5px 0 var(--shadow)" }}>
        <div>
          <h2 className="pixel-font text-3xl font-bold">¿Quieres una plantilla para tu caso?</h2>
          <p className="mt-1 font-medium">Cuéntame qué vendes y te digo cuál te sirve, o la preparo para ti.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={serviceWhatsApp("Tu sitio con IA (plantillas)")} target="_blank" rel="noopener noreferrer" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">WhatsApp ↗</a>
          <Link href="/newsletter" className="px-btn">Newsletter</Link>
        </div>
      </div>
    </section>
  );
}
