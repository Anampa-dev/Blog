"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { AvatarHead } from "@/components/pixel/Pixels";
import { profile } from "@/lib/profile";

const links: { href: string; label: string; external?: boolean }[] = [
  { href: "/blog", label: "Blog" },
  { href: "/servicios", label: "Servicios" },
  { href: "/recursos", label: "Recursos" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/videos", label: "Videos" },
  { href: "/about", label: "Sobre mí" },
  { href: profile.links.portfolio, label: "Portafolio ↗", external: true },
];

/** Enlaces extra que solo aparecen en el menú móvil (en pantalla ancha están en el pie o en los botones). */
const extraMovil: { href: string; label: string }[] = [
  { href: "/empieza-aqui", label: "Empieza aquí" },
  { href: "/plantillas", label: "Plantillas" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const path = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [rutaAbierta, setRutaAbierta] = useState(path);
  // El menú se cierra solo al cambiar de página (sin efectos que cambien el estado).
  const open = abierto && rutaAbierta === path;
  const setOpen = (v: boolean | ((x: boolean) => boolean)) => {
    setRutaAbierta(path);
    setAbierto((x) => (typeof v === "function" ? v(x && rutaAbierta === path) : v));
  };
  const boton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setAbierto(false); boton.current?.focus(); } };
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = antes; window.removeEventListener("keydown", k); };
  }, [open]);
  const active = (href: string) => !href.startsWith("http") && (path === href || path.startsWith(href + "/"));
  const ext = (l: { external?: boolean }) => (l.external ? { target: "_blank", rel: "noopener" } : {});

  return (
    <header className="print:hidden sticky top-0 z-40 border-b-2 border-fg/90 bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)} aria-label="Inicio">
          <span className="grid size-11 place-items-center rounded-xl border-2 border-fg bg-accent-2 p-1.5 shadow-[3px_3px_0_var(--shadow)]">
            <AvatarHead className="w-full" />
          </span>
          <span className="leading-none">
            <span className="pixel-font block max-w-[9rem] text-base font-bold leading-tight tracking-tight sm:max-w-none sm:whitespace-nowrap sm:text-xl">Gustavo Anampa Ventura</span>
            <span className="hud hidden text-base text-muted min-[420px]:block">IA y tecnología, en simple</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Principal">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              {...ext(l)}
              aria-current={active(l.href) ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold transition-colors ${
                active(l.href) ? "bg-fg text-bg" : "hover:bg-surface-2"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/search" aria-label="Buscar" className="grid size-10 place-items-center rounded-full border-2 border-fg bg-surface transition-transform hover:-translate-y-0.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </Link>
          <ThemeToggle />
          <Link href="/newsletter" className="px-btn primary hidden sm:inline-flex !py-2.5">Newsletter</Link>
          <button
            ref={boton}
            type="button"
            className="grid size-10 place-items-center rounded-full border-2 border-fg bg-surface xl:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
              {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-movil" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t-2 border-fg/90 bg-bg px-4 pb-6 pt-3 xl:hidden" aria-label="Móvil">
          <ul className="grid gap-2">
            {[...links, ...extraMovil].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  {...ext(l as { external?: boolean })}
                  aria-current={active(l.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl border-2 border-fg px-4 py-3 text-lg font-bold ${active(l.href) ? "bg-accent text-on-accent" : "bg-surface"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
