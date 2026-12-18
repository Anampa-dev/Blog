import Icon from "@/components/Icon";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { site } from "@/config/site";
import { profile } from "@/lib/profile";

const herramientas = [
  ["Carta con pedidos", "/recursos#constructor"],
  ["Página de negocio", "/recursos#pagina-negocio"],
  ["Generador de afiches", "/recursos#afiches"],
  ["Biblioteca de prompts", "/recursos#prompts"],
  ["Calendario de contenido", "/recursos#calendario"],
  ["Portafolio con estilo", "/recursos#portafolio"],
  ["Cotizador", "/recursos#cotizador"],
];

export default function Footer() {
  const social = [
    { label: "GitHub", href: site.social.github },
    { label: "LinkedIn", href: site.social.linkedin },
    { label: "YouTube", href: site.social.youtube },
  ].filter((s) => s.href);
  return (
    <footer className="print:hidden mt-20 border-t-2 border-fg/90 bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div>
          <p className="pixel-font text-2xl font-bold">Gustavo Anampa</p>
          <p className="mt-2 max-w-sm text-muted">{site.tagline}. {site.title}.</p>
          <p className="hud mt-3 text-lg text-subtle"><Icon name="pin" className="size-4" /> {site.location}</p>
          <div className="mt-5 max-w-sm">
            <p className="hud text-xl text-accent-2-ink">▸ Newsletter</p>
            <NewsletterForm compact />
          </div>
        </div>
        <nav aria-label="Aprende">
          <p className="hud text-lg text-subtle">APRENDE</p>
          <ul className="mt-2 grid gap-1.5 font-semibold">
            <li><Link href="/empieza-aqui" className="hover:underline">Empieza aquí</Link></li>
            <li><Link href="/blog" className="hover:underline">Blog</Link></li>
            <li><Link href="/tags" className="hover:underline">Etiquetas</Link></li>
            <li><Link href="/search" className="hover:underline">Buscar</Link></li>
            <li><Link href="/newsletter" className="hover:underline">Newsletter</Link></li>
            <li><Link href="/videos" className="hover:underline">Videos</Link></li>
            <li><Link href="/plantillas" className="hover:underline">Plantillas</Link></li>
          </ul>
        </nav>
        <nav aria-label="Herramientas gratis">
          <p className="hud text-lg text-subtle"><Link href="/recursos" className="hover:underline">HERRAMIENTAS GRATIS</Link></p>
          <ul className="mt-2 grid gap-1.5 font-semibold">
            {herramientas.map(([t, h]) => <li key={h}><Link href={h} className="hover:underline">{t}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Servicios">
          <p className="hud text-lg text-subtle"><Link href="/servicios" className="hover:underline">SERVICIOS</Link></p>
          <ul className="mt-2 grid gap-1.5 font-semibold">
            {profile.services.map((s) => (
              <li key={s.slug}><Link href={s.href ?? `/servicios#${s.slug}`} className="hover:underline">{s.title}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Redes">
          <p className="hud text-lg text-subtle">ENCUÉNTRAME</p>
          <ul className="mt-2 grid gap-1.5 font-semibold">
            <li><Link href="/contacto" className="hover:underline">Contacto</Link></li>
            <li><Link href="/proyectos" className="hover:underline">Proyectos</Link></li>
            <li><Link href="/about" className="hover:underline">Sobre mí</Link></li>
            <li><Link href="/cv" className="hover:underline">CV</Link></li>
            <li><a href={profile.links.portfolio} target="_blank" rel="noopener noreferrer" className="hover:underline">Portafolio jugable ↗</a></li>
            <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp ↗</a></li>
            {social.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label} ↗</a></li>
            ))}
            <li><a href="/feed.xml" className="hover:underline">RSS</a></li>
          </ul>
        </nav>
      </div>
      <div className="border-t-2 border-dashed border-line">
        <div className="hud mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-base text-subtle">
          <p>© {new Date().getFullYear()} · Hecho en Lima con Next.js · Press start to continue_</p>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="/sitemap.xml" className="font-bold underline underline-offset-4">Mapa del sitio</a>
            <a href="#top" className="font-bold underline underline-offset-4">↑ Volver arriba</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
