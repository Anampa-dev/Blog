import ContactForm from "@/components/ContactForm";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import WhatsAppForm from "@/components/WhatsAppForm";
import PageHeader from "@/components/PageHeader";
import { site } from "@/config/site";

export const metadata = {
  alternates: { canonical: "/contacto" },
  title: "Contacto",
  description: "Escríbeme por WhatsApp para una asesoría, un sitio web, una plantilla o un proyecto a medida.",
};

const temas = [
  { i: "chat", t: "Asesoría 1:1", d: "Quieres usar la IA en tu trabajo o negocio y no sabes por dónde empezar." },
  { i: "globe", t: "Sitio web", d: "Necesitas una página para tu negocio, armada por mí o con una plantilla." },
  { i: "sliders", t: "Proyecto a medida", d: "Una app, un dashboard o una automatización para tu equipo." },
  { i: "mail", t: "Colaborar o preguntar", d: "Alianzas, charlas o dudas sobre lo que publico." },
];

const consejos = [
  "Cuéntame qué haces y qué quieres lograr, aunque sea en dos líneas.",
  "Dime si tienes una fecha límite.",
  "Si ya tienes una web o referencias, pásame el enlace.",
];

const pasos = [
  { n: "01", t: "Me escribes", d: "Por WhatsApp o por el formulario." },
  { n: "02", t: "Conversamos", d: "Entiendo tu caso y te aclaro las opciones." },
  { n: "03", t: "Propuesta clara", d: "Alcance, plazo y precio por escrito, antes de empezar." },
];

const faq = [
  { q: "¿Por dónde me responden más rápido?", a: "Por WhatsApp. Respondo personalmente, sin bots ni formularios intermedios." },
  { q: "¿Cobras por la primera conversación?", a: "No. Conversar para entender tu caso y proponerte una ruta no tiene costo." },
  { q: "¿Trabajas con negocios fuera de Lima?", a: "Sí. Casi todo se hace a distancia, por videollamada y WhatsApp." },
  { q: "¿Cuánto tardan en responderme?", a: "Respondo yo en persona, así que depende de mi día. Si es urgente, dilo al inicio del mensaje." },
  { q: "¿Puedo escribir si aún no sé qué necesito?", a: "Sí. Cuéntame tu situación con tus palabras y te ayudo a aclarar qué te conviene." },
  { q: "¿Qué pasa con mis datos?", a: "Solo los uso para responderte. No los comparto ni los vendo." },
];

export default function ContactoPage() {
  const hasForm = Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_KEY);
  const whatsapp = site.whatsapp;
  const ld = { "@context": "https://schema.org", "@type": "ContactPage", name: "Contacto", url: `${site.siteUrl}/contacto`, mainEntity: { "@type": "Person", name: site.name } };
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHeader kicker="¿Continuamos la partida?" title="Contacto">
        <p>Cuéntame qué necesitas y te respondo yo, personalmente. La forma más rápida es por WhatsApp.</p>
      </PageHeader>

      <div className="flex flex-wrap gap-3">
        {whatsapp && (
          <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tu sitio y quiero conversar.")}`} target="_blank" rel="noopener noreferrer" className="px-btn primary">Escríbeme por WhatsApp ↗</a>
        )}
        {whatsapp && <a href="#escribir" className="px-btn">Armar mi mensaje ↓</a>}
        <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="px-btn">LinkedIn ↗</a>
        <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="px-btn">GitHub ↗</a>
        <a href={site.cv} download className="px-btn">Descargar CV ↓</a>
      </div>

      <h2 className="pixel-font mt-14 text-2xl font-bold md:text-3xl">¿Sobre qué puedes escribirme?</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {temas.map((x) => (
          <li key={x.t} className="px-card p-5">
            <span className="grid size-10 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={x.i} className="size-5" /></span>
            <h3 className="pixel-font mt-3 text-xl font-bold">{x.t}</h3>
            <p className="mt-1 text-muted">{x.d}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 grid items-start gap-8 md:grid-cols-2">
        <div>
          <h2 className="pixel-font text-2xl font-bold md:text-3xl">Para que te responda mejor</h2>
          <ul className="mt-4 space-y-3">
            {consejos.map((c) => <li key={c} className="flex gap-3"><Icon name="check" className="mt-1 size-5 text-accent-2-ink" /><span className="text-muted">{c}</span></li>)}
          </ul>
        </div>
        {whatsapp ? <WhatsAppForm whatsapp={whatsapp} /> : hasForm ? <ContactForm /> : null}
      </div>
      {whatsapp && hasForm && (
        <details className="px-card mt-6 p-5">
          <summary className="cursor-pointer font-bold">¿Prefieres escribir por correo?</summary>
          <div className="mt-4"><ContactForm /></div>
        </details>
      )}

      <h2 className="pixel-font mt-14 text-2xl font-bold md:text-3xl">Qué pasa después</h2>
      <ol className="mt-4 grid gap-5 md:grid-cols-3">
        {pasos.map((s) => (
          <li key={s.n} className="px-card p-5">
            <p className="hud text-2xl text-accent-2-ink">{s.n}</p>
            <h3 className="pixel-font text-xl font-bold">{s.t}</h3>
            <p className="mt-1 text-muted">{s.d}</p>
          </li>
        ))}
      </ol>

      <Faq items={faq} />
      <CtaBand title="¿Prefieres ver primero?" text="Mira los servicios o los proyectos y luego me escribes.">
        <a href="/servicios" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">Ver servicios</a>
        <a href="/proyectos" className="px-btn">Ver proyectos</a>
      </CtaBand>
    </section>
  );
}
