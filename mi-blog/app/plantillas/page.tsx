import Link from "next/link";
import CopyBox from "@/components/CopyBox";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import { serviceWhatsApp } from "@/components/ServiceCard";
import TemplateGrid from "@/components/TemplateGrid";
import templates from "@/content/templates.json";
import { site } from "@/config/site";

export const metadata = {
  alternates: { canonical: "/plantillas" },
  title: "Plantillas con IA",
  description: "Seis plantillas gratis para tu negocio, listas para personalizar con IA: carta con pedidos por WhatsApp, página de negocio, portafolio, afiches, calendario de contenido y cotizador.",
};

const steps = [
  { n: "01", t: "Elige una plantilla", d: "La que se parezca a tu negocio o proyecto." },
  { n: "02", t: "Pasa tu información", d: "Con un prompt guiado, la IA adapta textos y datos." },
  { n: "03", t: "Revisa y ajusta", d: "Cambias fotos, colores y precios a tu gusto." },
  { n: "04", t: "Publica", d: "Te explico cómo ponerla en internet, con tu dominio si quieres." },
];

const paraQuien = [
  "Tienes un negocio o emprendimiento y quieres que te encuentren y te escriban por WhatsApp.",
  "Eres estudiante o freelancer y necesitas un portafolio para mostrar tu trabajo.",
  "Quieres tener tu página sin pagar mensualidades ni aprender a programar.",
];

const faq = [
  { q: "¿Las plantillas son gratis?", a: "Sí. Las plantillas y los constructores de Recursos son gratis y no piden registro." },
  { q: "¿Necesito saber programar?", a: "No. Llenas tus datos, ves cómo queda y descargas un archivo. Si quieres, tu asistente de IA te ayuda a cambiar detalles." },
  { q: "¿Dónde publico el archivo?", a: "En un servicio gratuito de páginas estáticas, como GitHub Pages, Netlify o Vercel. En el blog hay una guía paso a paso." },
  { q: "¿Y si prefiero que lo hagas tú?", a: "Existe el servicio de Sitio web profesional: te lo diseño y lo dejo publicado. Te envío una propuesta antes de empezar." },
];

const objetivos = [
  { l: "Vendo comida o productos", h: "carta-whatsapp" },
  { l: "Tengo un negocio local", h: "landing-negocio" },
  { l: "Quiero mostrar mi trabajo", h: "portafolio-pixel" },
  { l: "Necesito promocionar algo", h: "pack-afiches" },
  { l: "No sé qué publicar", h: "calendario-contenido" },
  { l: "Envío presupuestos", h: "cotizador" },
];

const incluyen = [
  { i: "check", t: "Un solo archivo", d: "Sin servidor, sin base de datos y sin mensualidad." },
  { i: "globe", t: "Se ve bien en celular", d: "Pensadas primero para el teléfono de tus clientes." },
  { i: "chat", t: "WhatsApp como canal", d: "El cliente llega a escribirte, sin intermediarios." },
  { i: "star", t: "Tuyas para siempre", d: "Descargas el archivo y lo publicas donde quieras." },
];

const promptIA = `Tengo el archivo de una plantilla web (lo pego abajo). Reemplaza solo el bloque CONFIG con los datos de mi negocio y no cambies nada más.

Mi negocio: [nombre]
Qué hago: [en una frase]
Mis servicios o productos: [lista con precios reales]
WhatsApp: [51 y tu número]
Horario y zona: [datos]

Reglas: no inventes productos, precios, horarios ni opiniones. Si falta un dato, déjalo vacío y avísame.

Archivo:
[pega aquí el contenido de la plantilla]`;

const antesDePublicar = [
  "Los precios, horarios y el número de WhatsApp son los correctos.",
  "Probaste hacer un pedido o un mensaje de prueba desde tu propio celular.",
  "Las fotos y los logos son tuyos o tienes permiso para usarlos.",
  "Las opiniones de clientes son reales y las compartes con su permiso.",
  "Sabes que lo que escribas en la página será público.",
];

const compare = [
  { k: "Cómo empiezas", a: "Plantilla en blanco o un editor de arrastrar y soltar", b: "Plantilla + prompts que llenan tu contenido por ti" },
  { k: "Los textos", a: "Los escribes tú o quedan con relleno", b: "La IA los redacta con tu información, tú los revisas" },
  { k: "Acompañamiento", a: "Centro de ayuda y tutoriales generales", b: "Una persona real a la que le puedes escribir por WhatsApp" },
  { k: "Pensada para", a: "Cualquier país y rubro", b: "Negocios y emprendedores hispanohablantes, con WhatsApp como canal" },
  { k: "Resultado", a: "Depende de tu tiempo y tu ojo de diseño", b: "Un sitio simple, claro y que lleva al cliente a escribirte" },
];

export default function PlantillasPage() {
  const gratis = templates.filter((t) => t.download).length;
  const conEjemplo = templates.filter((t) => t.demo).length;
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Tu sitio con IA" title="Plantillas para personalizar con IA">
        <p>Para quien quiere armar su propio sitio o sus afiches sin saber programar ni diseñar. Eliges una base, la IA te ayuda a llenarla y yo te acompaño.</p>
      </PageHeader>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([faqLd, { "@context": "https://schema.org", "@type": "ItemList", name: "Plantillas con IA", itemListElement: templates.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: `${site.siteUrl}/plantillas#${t.slug}` })) }]) }} />

      <dl className="mb-8 grid grid-cols-3 gap-3 text-center">
        {[{ n: templates.length, l: "plantillas" }, { n: gratis, l: "gratis y listas" }, { n: conEjemplo, l: "con ejemplo real" }].map((c) => (
          <div key={c.l} className="px-card p-3"><dt className="text-sm text-muted">{c.l}</dt><dd className="pixel-font text-3xl font-bold text-accent-2-ink">{c.n}</dd></div>
        ))}
      </dl>

      <h2 className="pixel-font text-2xl font-bold md:text-3xl">¿Qué quieres lograr?</h2>
      <ul className="mt-4 mb-10 flex flex-wrap gap-2" aria-label="Ir a la plantilla según tu objetivo">
        {objetivos.map((o) => (<li key={o.h}><a href={`#${o.h}`} className="chip !text-sm">{o.l} →</a></li>))}
      </ul>

      <ul className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {incluyen.map((x) => (
          <li key={x.t} className="px-card flex gap-3 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={x.i} className="size-5" /></span>
            <span><strong className="block">{x.t}</strong><span className="text-sm text-muted">{x.d}</span></span>
          </li>
        ))}
      </ul>

      <TemplateGrid templates={templates} />

      <h2 className="pixel-font mt-16 text-2xl font-bold md:text-3xl">Es para ti si…</h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {paraQuien.map((t) => (
          <li key={t} className="px-card flex gap-3 p-5"><Icon name="check" className="mt-1 size-5 text-accent-2-ink" /><span className="text-muted">{t}</span></li>
        ))}
      </ul>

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

      <h2 className="pixel-font mt-20 text-3xl font-bold">Pídele a tu IA que la llene por ti</h2>
      <p className="mt-2 max-w-3xl text-muted">Descarga la plantilla base, copia este prompt, completa lo que va entre [corchetes] y pega el archivo. Tu asistente cambia solo los datos. Revisa el resultado antes de publicar.</p>
      <div className="mt-4 max-w-3xl"><CopyBox text={promptIA} label="Copiar prompt" /></div>

      <h2 className="pixel-font mt-20 text-3xl font-bold">Antes de publicar</h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {antesDePublicar.map((t) => (
          <li key={t} className="px-card flex gap-3 p-4"><Icon name="check" className="mt-1 size-5 shrink-0 text-accent-2-ink" /><span className="text-muted">{t}</span></li>
        ))}
      </ul>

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

      <Faq items={faq} />

      <CtaBand title="¿Quieres una plantilla para tu caso?" text="Cuéntame qué vendes y te digo cuál te sirve, o la preparo para ti.">
        <a href={serviceWhatsApp("Tu sitio con IA (plantillas)")} target="_blank" rel="noopener noreferrer" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">WhatsApp ↗</a>
        <Link href="/servicios" className="px-btn">Ver servicios</Link>
      </CtaBand>
    </section>
  );
}
