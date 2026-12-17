import Link from "next/link";
import HeroAvatar from "@/components/HeroAvatar";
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

const keywords = ["Inteligencia artificial", "Sitios web", "Automatización", "Datos y SQL", "Apps a medida", "Prompts", "Dashboards", "Asesoría 1:1"];

export default async function Home() {
  const [posts, meta] = await Promise.all([getAllPosts(), getRepoMeta(projects)]);
  const featured = projects.filter((p) => p.featured);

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
            <Link href="/servicios" className="px-btn">Ver servicios</Link>
            <Link href="/empieza-aqui" className="px-btn">Empieza aquí</Link>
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
        </div>
      </section>

      <Marquee items={keywords} />

      {/* SERVICIOS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle
          kicker="¿Qué necesitas?"
          title="Elige tu camino"
          action={<Link href="/servicios" className="px-btn !py-2 text-sm">Todos los servicios →</Link>}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profile.services.map((s) => (<ServiceCard key={s.slug} s={s} />))}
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
            <h2 className="pixel-font text-3xl font-bold">De cuadrar inventarios a diseñar sistemas</h2>
            <p className="mt-3 text-lg text-muted">{profile.summary}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/about" className="px-btn primary">Conóceme</Link>
              <Link href="/cv" className="px-btn">Ver CV</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CIERRE */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-2">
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
