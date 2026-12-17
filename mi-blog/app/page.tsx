import Link from "next/link";
import CopyBox from "@/components/CopyBox";
import Faq from "@/components/Faq";
import HeroAvatar from "@/components/HeroAvatar";
import Icon from "@/components/Icon";
import Marquee from "@/components/Marquee";
import NewsletterForm from "@/components/NewsletterForm";
import PostCard from "@/components/PostCard";
import ProjectCard from "@/components/ProjectCard";
import RoleTyper from "@/components/RoleTyper";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard, { serviceWhatsApp } from "@/components/ServiceCard";
import { site } from "@/config/site";
import { categories } from "@/lib/categories";
import { getRepoMeta } from "@/lib/githubMeta";
import { getAllPosts } from "@/lib/mdx";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import prompts from "@/content/prompts.json";

const keywords = ["Inteligencia artificial", "Sitios web", "Automatización", "Datos y SQL", "Apps a medida", "Prompts", "Dashboards", "Asesoría 1:1"];

const herramientas = [
  { i: "menu", t: "Carta con pedidos por WhatsApp", d: "Tus clientes eligen y el pedido te llega ordenado.", h: "/recursos#constructor" },
  { i: "store", t: "Página para tu negocio", d: "Qué haces, tus servicios y un botón de WhatsApp.", h: "/recursos#pagina-negocio" },
  { i: "image", t: "Generador de afiches", d: "Textos y afiche listo para descargar en PNG.", h: "/recursos#afiches" },
  { i: "calendar", t: "Calendario de contenido", d: "Un mes de publicaciones para tus redes.", h: "/recursos#calendario" },
  { i: "gamepad", t: "Portafolio con estilo", d: "Tu historia con estética de videojuego retro.", h: "/recursos#portafolio" },
  { i: "receipt", t: "Cotizador de servicios", d: "Presupuestos claros para imprimir o enviar.", h: "/recursos#cotizador" },
  { i: "pen", t: "Biblioteca de prompts", d: `${prompts.prompts.length} prompts listos para copiar y completar.`, h: "/recursos#prompts" },
];

const atajos = [
  { i: "chat", yo: "Quiero usar la IA y no sé por dónde empezar", h: "/empieza-aqui", l: "Empieza aquí" },
  { i: "cart", yo: "Quiero vender por WhatsApp", h: "/recursos#constructor", l: "Armar mi carta gratis" },
  { i: "globe", yo: "Necesito una página para mi negocio", h: "/servicios#sitio-web", l: "Ver cómo te ayudo" },
  { i: "mail", yo: "Quiero recibir ideas cada semana", h: "/newsletter", l: "Unirme al newsletter" },
];

const promptDemo = prompts.prompts[0];

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [posts, meta] = await Promise.all([getAllPosts(), getRepoMeta(projects)]);
  const featured = projects.filter((p) => p.featured);
  const cifras = [
    { n: String(herramientas.length), l: "herramientas gratis" },
    { n: String(posts.length), l: "artículos" },
    { n: String(projects.length), l: "proyectos reales" },
    { n: String(profile.services.length), l: "formas de ayudarte" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-12 md:grid-cols-[1.3fr_1fr] md:pt-20">
        <div className="rise">
          <p className="hud inline-flex items-center gap-2 rounded-full border-2 border-fg bg-surface px-4 py-1 text-xl">
            <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" /><span className="relative inline-flex size-2.5 rounded-full bg-accent" /></span>
            {site.tagline.toUpperCase()}
          </p>
          <h1 className="pixel-font mt-5 text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
            Hola, soy <span className="bg-accent px-2 text-on-accent [box-decoration-break:clone]">Gustavo</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-xl text-muted sm:text-2xl">{profile.headline}</p>
          <p className="mt-3 min-h-[2rem] text-lg font-semibold">
            Yo <span className="text-accent-2-ink"><RoleTyper roles={site.roles} /></span>
          </p>
          <div className="mt-6 max-w-xl">
            <NewsletterForm />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/empieza-aqui" className="px-btn primary">Empieza aquí</Link>
            <Link href="/servicios" className="px-btn">Ver servicios</Link>
            <Link href="/blog" className="px-btn">Leer el blog</Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="pixel-grid absolute inset-0 -rotate-3 rounded-3xl border-2 border-fg bg-accent-2 shadow-[8px_8px_0_var(--shadow)]" aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/fotos/gustavo-hero.webp" alt="Gustavo Anampa sonriendo en las dunas de Ica, Perú" width={900} height={900} fetchPriority="high" className="relative aspect-square w-full rotate-2 rounded-3xl border-2 border-fg object-cover shadow-[6px_6px_0_var(--shadow)]" />
          <HeroAvatar className="float-y absolute -bottom-6 -left-6 w-24 drop-shadow-[0_6px_0_rgba(0,0,0,0.25)]" />
          <span className="hud absolute -bottom-4 right-2 rotate-2 rounded-lg border-2 border-fg bg-accent px-3 py-1 text-xl text-on-accent shadow-[3px_3px_0_var(--shadow)]">
            ¡Lima, Perú!
          </span>
          <p className="pixel-font relative mt-9 text-center text-xl font-bold">Gustavo Anampa Ventura</p>
        </div>
      </section>

      <Marquee items={keywords} />

      <section className="mx-auto max-w-6xl px-4 pt-14" aria-labelledby="atajos-t">
        <h2 id="atajos-t" className="pixel-font text-2xl font-bold md:text-3xl">¿Qué buscas hoy?</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {atajos.map((a) => (
            <li key={a.yo}>
              <Link href={a.h} className="px-card hoverable flex h-full flex-col gap-3 p-5">
                <span className="grid size-10 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={a.i} className="size-5" /></span>
                <span className="font-bold">“{a.yo}”</span>
                <span className="hud mt-auto text-lg text-accent-2-ink">→ {a.l}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 pt-14 md:grid-cols-4" aria-label="En cifras">
        {cifras.map((c) => (
          <li key={c.l} className="px-card p-4 text-center">
            <p className="pixel-font text-4xl font-bold text-accent-2-ink">{c.n}</p>
            <p className="hud text-lg text-subtle">{c.l}</p>
          </li>
        ))}
      </ul>

      {/* SERVICIOS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          kicker="¿Qué necesitas?"
          title="Elige tu camino"
          action={<Link href="/servicios" className="px-btn !py-2 text-sm">Todos los servicios →</Link>}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profile.services.map((s) => (<ServiceCard key={s.slug} s={s} compact />))}
        </div>
      </section>

      {/* HERRAMIENTAS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          kicker="Gratis · sin registro"
          title="Pruébalas ahora mismo"
          action={<Link href="/recursos" className="px-btn !py-2 text-sm">Ver todas →</Link>}
        />
        <p className="mt-3 max-w-2xl text-muted">No son PDF para leer: son herramientas que funcionan aquí. Llenas tus datos, ves el resultado y te lo llevas.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {herramientas.map((h) => (
            <li key={h.t}>
              <Link href={h.h} className="px-card hoverable flex h-full items-start gap-4 p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border-2 border-fg bg-accent text-on-accent shadow-[3px_3px_0_var(--shadow)]"><Icon name={h.i} className="size-6" /></span>
                <span>
                  <span className="pixel-font block text-xl font-bold leading-tight">{h.t}</span>
                  <span className="mt-1 block text-muted">{h.d}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* PRUEBA UN PROMPT */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid items-start gap-6 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="hud text-xl text-accent-2-ink">▸ Prueba en 10 segundos</p>
            <h2 className="pixel-font text-3xl font-bold">Un prompt para copiar y pegar</h2>
            <p className="mt-3 text-muted">{promptDemo.title}: cámbialo [entre corchetes] por tus datos y pégalo en tu asistente de IA. {promptDemo.tip}</p>
            <Link href="/recursos#prompts" className="px-btn mt-4 inline-block">Ver los {prompts.prompts.length} prompts →</Link>
          </div>
          <CopyBox text={promptDemo.prompt} label="Copiar prompt" />
        </div>
      </section>

      {/* BLOG */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <SectionTitle
          kicker="Guías y bitácora"
          title="Lo último del blog"
          action={<Link href="/blog" className="px-btn !py-2 text-sm">Todo el blog →</Link>}
        />
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Categorías">
          {categories.map((c) => (<li key={c.slug}><Link href={`/blog/categoria/${c.slug}`} className="chip !text-sm">{c.name}</Link></li>))}
        </ul>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} category={p.category} />
          ))}
        </div>
      </section>

      {/* PRUEBA: PROYECTOS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          kicker="Hecho de verdad"
          title="Proyectos que ya funcionan"
          action={<Link href="/proyectos" className="px-btn !py-2 text-sm">Ver todos →</Link>}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
          {featured.map((p) => (<ProjectCard key={p.slug} p={p} meta={meta[p.slug]} />))}
        </div>
      </section>

      {/* SOBRE MÍ */}
      <section className="mx-auto max-w-6xl px-4 pb-8">
        <div className="px-card grid items-center gap-8 p-8 md:grid-cols-[210px_1fr]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/fotos/gustavo-retrato.webp" alt="Gustavo Anampa con gorra y polo azul" width={900} height={900} loading="lazy" className="mx-auto aspect-square w-48 rounded-2xl border-2 border-fg object-cover shadow-[4px_4px_0_var(--shadow)]" />
          <div>
            <p className="hud text-xl text-accent-2-ink">▸ Quién está detrás</p>
            <h2 className="pixel-font text-3xl font-bold">De las operaciones a diseñar sistemas</h2>
            <p className="mt-3 text-lg text-muted">{profile.summary}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/about" className="px-btn primary">Conóceme</Link>
              <Link href="/cv" className="px-btn">Ver CV</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4"><Faq items={profile.faq.slice(0, 4)} /></div>

      {/* CIERRE */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-8 pt-16 md:grid-cols-2">
        <div className="px-card flex flex-col justify-between gap-6 p-7" style={{ background: "linear-gradient(135deg, var(--surface), var(--surface-2))" }}>
          <div>
            <p className="hud text-xl text-accent-2-ink">▸ Cada semana</p>
            <h2 className="pixel-font mt-1 text-3xl font-bold">Newsletter de IA, en simple</h2>
            <p className="mt-3 text-muted">Ideas, prompts y herramientas para tu trabajo o tu negocio, directo a tu correo.</p>
          </div>
          <Link href="/newsletter" className="px-btn primary self-start">Quiero unirme →</Link>
        </div>
        <div className="px-card flex flex-col justify-between gap-6 p-7" style={{ background: "var(--accent)", color: "var(--on-accent)", boxShadow: "5px 5px 0 var(--shadow)" }}>
          <div>
            <p className="hud text-xl">▸ ¿Continuamos la partida?</p>
            <h2 className="pixel-font mt-1 text-3xl font-bold">Hablemos de tu proyecto</h2>
            <p className="mt-3 font-medium">Cuéntame qué necesitas y te respondo con una propuesta clara.</p>
          </div>
          <a href={serviceWhatsApp("hablar de mi proyecto")} target="_blank" rel="noopener noreferrer" className="px-btn self-start !bg-[#12130d] !text-white !border-[#12130d]">Escríbeme por WhatsApp ↗</a>
        </div>
      </section>
    </>
  );
}
