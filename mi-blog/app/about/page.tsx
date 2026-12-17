import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import HeroAvatar from "@/components/HeroAvatar";
import PageHeader from "@/components/PageHeader";
import Timeline from "@/components/Timeline";
import { site } from "@/config/site";
import { profile } from "@/lib/profile";

export const metadata = { title: "Acerca", description: site.description };

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <PageHeader kicker="Personaje" title="Acerca de mí" />
      <div className="grid items-start gap-10 md:grid-cols-[1fr_260px]">
        <div className="space-y-5 text-lg text-muted">
          <p>
            Soy <strong className="text-fg">{profile.name}</strong>, {profile.title.toLowerCase()}, de {profile.location}.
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

      <h2 className="pixel-font mt-16 text-3xl font-bold">Fuera de la pantalla</h2>
      <p className="mt-2 max-w-2xl text-muted">Me gusta viajar, volar y conocer lugares nuevos; de ahí salen buenas ideas.</p>
      <div className="mt-6 grid grid-cols-2 gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/gustavo-vuelo.webp" alt="Gustavo con audífonos de piloto dentro de una avioneta" width={800} height={800} loading="lazy" className="px-card aspect-square w-full object-cover" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/fotos/gustavo-viaje.webp" alt="Gustavo de viaje en un hospedaje de la costa peruana" width={800} height={800} loading="lazy" className="px-card aspect-square w-full object-cover" />
      </div>

      <h2 className="pixel-font mt-16 text-3xl font-bold">Cómo trabajo</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {profile.pillars.map((p) => (
          <div key={p.title} className="px-card p-5">
            <h3 className="pixel-font text-xl font-bold leading-tight">{p.title}</h3>
            <p className="mt-2 text-muted">{p.text}</p>
          </div>
        ))}
      </div>

      <h2 className="pixel-font mt-16 text-3xl font-bold">Trayectoria</h2>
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

      <h2 className="pixel-font mt-16 text-3xl font-bold">Inventario de herramientas</h2>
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
