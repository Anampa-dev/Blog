import Link from "next/link";
import HeroAvatar from "@/components/HeroAvatar";
import Marquee from "@/components/Marquee";
import PostCard from "@/components/PostCard";
import ProjectCard from "@/components/ProjectCard";
import RoleTyper from "@/components/RoleTyper";
import SectionTitle from "@/components/SectionTitle";
import { site } from "@/config/site";
import { getAllPosts } from "@/lib/mdx";
import { profile } from "@/lib/profile";
import { getRepoMeta } from "@/lib/githubMeta";
import { projects } from "@/lib/projects";
import { getPublishedVideos } from "@/lib/videos";

export default async function Home() {
  const [posts, videos, meta] = await Promise.all([getAllPosts(), getPublishedVideos(), getRepoMeta(projects)]);
  const stats = [
    { n: String(projects.length), l: "proyectos públicos" },
    { n: String(posts.length), l: "artículos" },
    { n: "1.07M", l: "filas analizadas con SQL" },
    { n: "Lima", l: "Perú · hora local" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-12 md:grid-cols-[1.35fr_1fr] md:pt-20">
        <div className="rise">
          <p className="hud inline-flex items-center gap-2 rounded-full border-2 border-fg bg-surface px-4 py-1 text-xl">
            <span className="relative flex size-2.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" /><span className="relative inline-flex size-2.5 rounded-full bg-accent" /></span>
            NIVEL 01 · {site.location.toUpperCase()}
          </p>
          <h1 className="pixel-font mt-5 text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
            Hola, soy <span className="bg-accent px-2 text-on-accent [box-decoration-break:clone]">Gustavo</span>.
          </h1>
          <p className="mt-5 min-h-[3.4rem] text-2xl font-semibold text-muted sm:text-3xl">
            Yo <span className="text-fg"><RoleTyper roles={site.roles} /></span>
          </p>
          <p className="mt-4 max-w-xl text-lg text-muted">
            {site.title}. Aquí publico mis proyectos, lo que aprendo y mis videos, sin filtros y con código abierto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/proyectos" className="px-btn primary">▶ Ver proyectos</Link>
            <Link href="/cv" className="px-btn">Ver CV</Link>
            <a href={profile.links.portfolio} target="_blank" rel="noopener noreferrer" className="px-btn">Portafolio jugable ↗</a>
            <Link href="/contacto" className="px-btn">Contáctame</Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="pixel-grid absolute inset-0 -rotate-3 rounded-3xl border-2 border-fg bg-accent-2 shadow-[8px_8px_0_var(--shadow)]" aria-hidden />
          <div className="relative grid aspect-square place-items-center p-8">
            <HeroAvatar className="float-y w-4/5 drop-shadow-[0_10px_0_rgba(0,0,0,0.25)]" />
          </div>
          <span className="hud absolute -bottom-4 right-2 rotate-2 rounded-lg border-2 border-fg bg-accent px-3 py-1 text-xl text-on-accent shadow-[3px_3px_0_var(--shadow)]">
            ¡HP 100 · listo!
          </span>
        </div>
      </section>

      <Marquee items={site.skills} />

      {/* STATS */}
      <section className="mx-auto max-w-6xl px-4 py-12" aria-label="En números">
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="px-card p-5 text-center">
              <dt className="sr-only">{s.l}</dt>
              <dd className="pixel-font text-4xl font-bold sm:text-5xl">{s.n}</dd>
              <p className="hud text-xl text-subtle" aria-hidden>{s.l}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* PROYECTOS */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <SectionTitle
          kicker="Selecciona un nivel"
          title="Proyectos destacados"
          action={<Link href="/proyectos" className="px-btn !py-2 text-sm">Ver todos →</Link>}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
          {projects.filter((p) => p.featured).map((p) => (
            <ProjectCard key={p.slug} p={p} meta={meta[p.slug]} />
          ))}
        </div>
      </section>

      {/* BLOG */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <SectionTitle
          kicker="Bitácora"
          title="Últimas publicaciones"
          action={<Link href="/blog" className="px-btn !py-2 text-sm">Todo el blog →</Link>}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} />
          ))}
        </div>
      </section>

      {/* VIDEOS + CONTACTO */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-6 md:grid-cols-2">
        <div className="px-card flex flex-col justify-between gap-6 p-7" style={{ background: "linear-gradient(135deg, var(--surface), var(--surface-2))" }}>
          <div>
            <p className="hud text-xl text-accent-2-ink">▸ Sala de cine</p>
            <h2 className="pixel-font mt-1 text-3xl font-bold">Mis videos</h2>
            <p className="mt-3 text-muted">
              Un espacio para subir y guardar tus videos personales sin salir del navegador{videos.length ? `, más ${videos.length} publicado${videos.length > 1 ? "s" : ""}` : ""}.
            </p>
          </div>
          <Link href="/videos" className="px-btn primary self-start">▶ Entrar a la sala</Link>
        </div>
        <div className="px-card flex flex-col justify-between gap-6 bg-accent p-7 text-on-accent" style={{ background: "var(--accent)", boxShadow: "5px 5px 0 var(--shadow)" }}>
          <div>
            <p className="hud text-xl">▸ ¿Continuamos la partida?</p>
            <h2 className="pixel-font mt-1 text-3xl font-bold">Trabajemos juntos</h2>
            <p className="mt-3 font-medium">Cuéntame qué se traba en tu operación o qué producto quieres construir.</p>
          </div>
          <Link href="/contacto" className="px-btn self-start !bg-[#12130d] !text-white !border-[#12130d]">Escríbeme →</Link>
        </div>
      </section>
    </>
  );
}
