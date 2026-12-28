import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import HeroAvatar from "@/components/HeroAvatar";
import PageHeader from "@/components/PageHeader";
import Timeline from "@/components/Timeline";
import { site } from "@/config/site";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "Sobre mí",
  description: "Gustavo Anampa Ventura, de Lima: de operaciones, soporte y logística a construir software y analizar datos. Mi trayectoria, formación, herramientas y en qué puedo ayudarte.",
};

const nav = [
  { id: "resumen", l: "En 30 segundos" },
  { id: "como-trabajo", l: "Cómo trabajo" },
  { id: "trayectoria", l: "Trayectoria" },
  { id: "proyectos", l: "Proyectos" },
  { id: "herramientas", l: "Herramientas" },
  { id: "fuera", l: "Fuera de la pantalla" },
];

export default function AboutPage() {
  const trabajos = profile.timeline.filter((t) => t.type === "trabajo");
  const estudios = profile.timeline.filter((t) => t.type !== "trabajo");
  const cifras = [
    { n: String(trabajos.length), l: "experiencias laborales" },
    { n: String(estudios.length), l: "programas de estudio" },
    { n: String(projects.length), l: "proyectos" },
    { n: String(profile.skills.length), l: "herramientas" },
  ];
  const ld = {
    "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.title,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    url: `${site.siteUrl}/about`, sameAs: [profile.links.github, profile.links.linkedin, profile.links.youtube, profile.links.portfolio],
    knowsAbout: profile.skills,
  };
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHeader kicker="Personaje" title="Sobre mí" />
      <nav aria-label="En esta página" className="-mt-4 mb-8 flex flex-wrap gap-2">
        {nav.map((n) => <a key={n.id} href={`#${n.id}`} className="chip !text-sm">{n.l}</a>)}
      </nav>
      <div className="grid items-start gap-10 md:grid-cols-[1fr_260px]">
        <div className="space-y-5 text-lg text-muted">
          <p>
            Soy <strong className="text-fg">{profile.name}</strong>, de {profile.location}. Me dedico a {profile.title.charAt(0).toLowerCase() + profile.title.slice(1)}.
          </p>
          <p>{profile.summary}</p>
          <p>{profile.availability}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/cv" className="px-btn primary">Ver mi CV</Link>
            <a href={site.cv} download className="px-btn">Descargar PDF ↓</a>
            <a href={profile.links.portfolio} target="_blank" rel="noopener noreferrer" className="px-btn">Portafolio jugable ↗</a>
            <Link href="/contacto" className="px-btn">Contáctame</Link>
          </div>
        </div>
        <div className="px-card p-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/fotos/gustavo-retrato.webp" alt="Gustavo Anampa con gorra, lentes oscuros y polo azul" width={900} height={900} className="aspect-square w-full rounded-xl border-2 border-fg object-cover" />
          <div className="mt-3 flex items-center justify-center gap-2">
            <HeroAvatar className="w-10" />
            <p className="hud text-xl text-subtle">Gustavo · nivel ∞</p>
          </div>
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="En cifras">
        {cifras.map((c) => (
          <li key={c.l} className="px-card p-3 text-center">
            <p className="pixel-font text-3xl font-bold text-accent-2-ink">{c.n}</p>
            <p className="hud text-base text-subtle">{c.l}</p>
          </li>
        ))}
      </ul>

      <section id="resumen" className="scroll-mt-24">
        <h2 className="pixel-font mt-16 text-3xl font-bold">En 30 segundos</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <div className="px-card p-5">
            <p className="hud text-lg text-subtle">DÓNDE HE TRABAJADO</p>
            <ul className="mt-2 space-y-1 text-muted">{trabajos.map((t) => <li key={t.org}><strong className="text-fg">{t.org}</strong>, {t.role}</li>)}</ul>
          </div>
          <div className="px-card p-5">
            <p className="hud text-lg text-subtle">QUÉ HAGO</p>
            <ul className="mt-2 list-[square] space-y-1 pl-5 text-muted marker:text-accent-2-ink">{profile.roles.map((x) => <li key={x}>{x[0].toUpperCase() + x.slice(1)}</li>)}</ul>
          </div>
          <div className="px-card p-5">
            <p className="hud text-lg text-subtle">QUÉ BUSCO</p>
            <p className="mt-2 text-muted">{profile.availability}</p>
          </div>
        </div>
      </section>

      <section id="fuera" className="scroll-mt-24">
      <h2 className="pixel-font mt-16 text-3xl font-bold">Fuera de la pantalla</h2>
      <p className="mt-2 max-w-2xl text-muted">Me gusta viajar, volar y conocer lugares nuevos; de ahí salen buenas ideas.</p>
      <div className="mt-6 grid grid-cols-2 gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/gustavo-vuelo.webp" alt="Gustavo con audífonos de piloto dentro de una avioneta" width={800} height={800} loading="lazy" className="px-card aspect-square w-full object-cover" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/gustavo-viaje.webp" alt="Gustavo de viaje en un hospedaje de la costa peruana" width={800} height={800} loading="lazy" className="px-card aspect-square w-full object-cover" />
      </div>

      </section>

      <h2 id="como-trabajo" className="pixel-font mt-16 scroll-mt-24 text-3xl font-bold">Cómo trabajo</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {profile.pillars.map((p) => (
          <div key={p.title} className="px-card p-5">
            <h3 className="pixel-font text-xl font-bold leading-tight">{p.title}</h3>
            <p className="mt-2 text-muted">{p.text}</p>
          </div>
        ))}
      </div>

      <h2 id="trayectoria" className="pixel-font mt-16 scroll-mt-24 text-3xl font-bold">Trayectoria</h2>
      <p className="mb-6 mt-2 max-w-2xl text-muted">
        Tienda, soporte técnico, logística y apoyo administrativo con TI, más dos carreras: una para entender el negocio y otra para construir los sistemas que lo sostienen.
      </p>
      <Timeline />
      {profile.courses && profile.courses.length > 0 && (
        <>
          <h2 className="pixel-font mt-12 text-2xl font-bold">Cursos y formación complementaria</h2>
          <ul className="mt-3 grid gap-x-8 gap-y-1 text-muted sm:grid-cols-2">
            {profile.courses.map((c) => (<li key={c} className="ml-4 list-[square] marker:text-accent-2-ink">{c}</li>))}
          </ul>
        </>
      )}

      <h2 id="proyectos" className="pixel-font mt-16 scroll-mt-24 text-3xl font-bold">Lo que he construido</h2>
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {projects.filter((p) => p.featured).slice(0, 3).map((p) => (
          <li key={p.slug}>
            <Link href="/proyectos" className="px-card hoverable block h-full p-5">
              <span className="pixel-font block text-xl font-bold">{p.title}</span>
              <span className="mt-1 block font-semibold text-accent-2-ink">{p.tagline}</span>
              <span className="mt-2 block text-sm text-muted">{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4"><Link href="/proyectos" className="font-bold underline underline-offset-4">Ver todos los proyectos →</Link></p>

      <h2 id="herramientas" className="pixel-font mt-16 scroll-mt-24 text-3xl font-bold">Inventario de herramientas</h2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {profile.skills.map((s) => <li key={s} className="chip !text-sm">{s}</li>)}
      </ul>

      <CtaBand title="¿Trabajamos juntos?" text="Cuéntame qué necesitas y vemos cómo ayudarte.">
        <Link href="/servicios" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">Ver servicios</Link>
        <Link href="/contacto" className="px-btn">Contáctame</Link>
      </CtaBand>
    </section>
  );
}
