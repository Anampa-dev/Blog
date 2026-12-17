import Icon from "@/components/Icon";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { site } from "@/config/site";
import { profile } from "@/lib/profile";

export default function Footer() {
  const social = [
    { label: "GitHub", href: site.social.github },
    { label: "LinkedIn", href: site.social.linkedin },
    { label: "YouTube", href: site.social.youtube },
  ].filter((s) => s.href);
  return (
    <footer className="print:hidden mt-20 border-t-2 border-fg/90 bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="pixel-font text-2xl font-bold">Gustavo Anampa</p>
          <p className="mt-2 max-w-sm text-muted">{site.tagline}. {site.title}.</p>
          <p className="hud mt-3 text-lg text-subtle"><Icon name="pin" className="size-4" /> {site.location}</p>
          <div className="mt-5 max-w-sm">
            <p className="hud text-xl text-accent-2-ink">▸ Newsletter</p>
            <NewsletterForm compact />
          </div>
        </div>
        <nav aria-label="Secciones">
          <p className="hud text-lg text-subtle">EXPLORAR</p>
          <ul className="mt-2 grid gap-1.5 font-semibold">
            <li><Link href="/blog" className="hover:underline">Blog</Link></li>
            <li><Link href="/servicios" className="hover:underline">Servicios</Link></li>
            <li><Link href="/empieza-aqui" className="hover:underline">Empieza aquí</Link></li>
            <li><Link href="/plantillas" className="hover:underline">Plantillas</Link></li>
            <li><Link href="/recursos" className="hover:underline">Recursos gratis</Link></li>
            <li><Link href="/proyectos" className="hover:underline">Proyectos</Link></li>
            <li><Link href="/videos" className="hover:underline">Videos</Link></li>
            <li><Link href="/about" className="hover:underline">Sobre mí</Link></li>
            <li><Link href="/cv" className="hover:underline">CV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Servicios">
          <p className="hud text-lg text-subtle">SERVICIOS</p>
          <ul className="mt-2 grid gap-1.5 font-semibold">
            {profile.services.map((s) => (
              <li key={s.slug}><Link href={s.href ?? `/servicios#${s.slug}`} className="hover:underline">{s.title}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Redes">
          <p className="hud text-lg text-subtle">ENCUÉNTRAME</p>
          <ul className="mt-2 grid gap-1.5 font-semibold">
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
        <p className="hud mx-auto max-w-6xl px-4 py-4 text-base text-subtle">© {new Date().getFullYear()} · Hecho en Lima con Next.js · Press start to continue_</p>
      </div>
    </footer>
  );
}
