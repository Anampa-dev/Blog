import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";
import StartPath, { type Step } from "@/components/StartPath";
import { getAllPosts } from "@/lib/mdx";
import { site } from "@/config/site";

export const metadata = {
  alternates: { canonical: "/empieza-aqui" },
  title: "Empieza aquí",
  description: "Un recorrido con progreso para empezar a usar la IA en tu trabajo, tu negocio o tus estudios, sin saber de tecnología.",
};

const base: (Omit<Step, "minutes"> & { slug: string })[] = [
  { slug: "prompts-para-usar-ia-en-tu-trabajo", lvl: "Nivel 1", t: "Entiende cómo pedirle cosas a la IA", d: "La fórmula y 5 prompts listos para copiar.", href: "/blog/prompts-para-usar-ia-en-tu-trabajo", goals: ["trabajo", "negocio", "estudio"], practica: { l: "Practicar con prompts", href: "/recursos#prompts" } },
  { slug: "que-herramienta-de-ia-usar", lvl: "Nivel 2", t: "Elige la herramienta correcta", d: "Qué usar según lo que necesitas hacer.", href: "/blog/que-herramienta-de-ia-usar", goals: ["trabajo", "negocio", "estudio"] },
  { slug: "estudiar-con-ia-sin-copiar-y-pegar", lvl: "Nivel 3", t: "Úsala para aprender", d: "Estudia con IA sin copiar y pegar.", href: "/blog/estudiar-con-ia-sin-copiar-y-pegar", goals: ["estudio"] },
  { slug: "como-verificar-lo-que-dice-la-ia", lvl: "Nivel 4", t: "Aprende a verificar lo que dice", d: "Porque la IA se equivoca con seguridad.", href: "/blog/como-verificar-lo-que-dice-la-ia", goals: ["trabajo", "negocio", "estudio"] },
  { slug: "afiches-con-ia-para-tu-negocio", lvl: "Nivel 5", t: "Crea tus primeros afiches", d: "Método en 5 pasos para negocios.", href: "/blog/afiches-con-ia-para-tu-negocio", goals: ["negocio"], practica: { l: "Probar el generador", href: "/recursos#afiches" } },
  { slug: "sitio-web-para-un-negocio-pequeno", lvl: "Nivel 6", t: "Define qué necesita tu sitio web", d: "Lo esencial (y lo que no) para un negocio pequeño.", href: "/blog/sitio-web-para-un-negocio-pequeno", goals: ["negocio", "trabajo"] },
  { slug: "armar-tu-sitio-con-ia-sin-programar", lvl: "Nivel 7", t: "Arma tu sitio con IA", d: "Por dónde empezar sin saber programar.", href: "/blog/armar-tu-sitio-con-ia-sin-programar", goals: ["negocio"], practica: { l: "Armar mi carta", href: "/recursos#constructor" } },
];

const necesitas = (minutos: number) => [
  { i: "clock", t: `Unos ${minutos} minutos`, d: "Para leer todo el recorrido. Puedes seguir otro día: tu avance se guarda." },
  { i: "chat", t: "Un asistente de IA gratis", d: "Con una cuenta gratuita de cualquier asistente (Claude, ChatGPT, Gemini) alcanza para empezar." },
  { i: "star", t: "Una tarea real", d: "Piensa en algo que hagas seguido: un correo, un resumen, un afiche. Practicarás con eso." },
];

const faq = [
  { q: "¿Necesito saber de tecnología?", a: "No. Cada paso está escrito en simple, para quien recién empieza." },
  { q: "¿Cuánto cuesta?", a: "Nada. La ruta, los artículos y las herramientas de Recursos son gratis y no piden registro." },
  { q: "¿Tengo que hacerlo en orden?", a: "Se recomienda, pero puedes filtrar por lo que quieres lograr y saltar a lo que más te sirva." },
  { q: "¿Se guarda mi avance?", a: "Sí, en tu navegador. No se envía a ningún servidor, así que solo lo ves tú en este dispositivo." },
];

export default async function EmpiezaAqui() {
  const posts = await getAllPosts();
  const ld = { "@context": "https://schema.org", "@type": "ItemList", name: "Empieza aquí: recorrido para usar la IA", itemListElement: base.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.t, url: `${site.siteUrl}${b.href}` })) };
  const steps: Step[] = base.map(({ slug, ...s }) => ({ ...s, minutes: posts.find((p) => p.slug === slug)?.readingTimeMinutes }));
  const total = Math.max(5, Math.round(steps.reduce((t, x) => t + (x.minutes ?? 0), 0) / 5) * 5);
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHeader kicker="Para principiantes" title="Empieza aquí">
        <p>Elige qué quieres lograr y sigue el recorrido en orden. Marca cada paso cuando lo termines y mira tu progreso.</p>
      </PageHeader>

      <h2 className="pixel-font mb-4 text-2xl font-bold md:text-3xl">Qué necesitas</h2>
      <ul className="mb-12 grid gap-4 md:grid-cols-3">
        {necesitas(total).map((n) => (
          <li key={n.t} className="px-card p-5">
            <span className="grid size-10 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={n.i} className="size-5" /></span>
            <h3 className="pixel-font mt-3 text-xl font-bold">{n.t}</h3>
            <p className="mt-1 text-muted">{n.d}</p>
          </li>
        ))}
      </ul>

      <StartPath steps={steps} />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="px-card p-6">
          <p className="hud text-xl text-accent-2-ink">▸ Para practicar</p>
          <h2 className="pixel-font text-2xl font-bold">Recursos gratis</h2>
          <p className="mt-2 text-muted">Arma una carta o una página de negocio en vivo y copia prompts con un clic.</p>
          <Link href="/recursos" className="px-btn primary mt-4 inline-flex">Ir a recursos →</Link>
        </div>
        <div>
          <h2 className="pixel-font text-2xl font-bold">Sigue aprendiendo cada semana</h2>
          <p className="mb-3 mt-2 text-muted">Un correo con ideas y prompts. Gratis y sin spam.</p>
          <NewsletterForm />
        </div>
      </div>

      <Faq items={faq} />
      <CtaBand title="¿Prefieres que te guíe en persona?" text="En una asesoría 1:1 revisamos tu caso y sales con un plan claro.">
        <Link href="/servicios#asesoria" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">Ver asesoría</Link>
        <Link href="/contacto" className="px-btn">Escríbeme</Link>
      </CtaBand>
    </section>
  );
}
