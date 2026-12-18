import { IconTile } from "@/components/Icon";
import Link from "next/link";
import { site } from "@/config/site";
import type { Service } from "@/lib/profile";

export function serviceWhatsApp(title: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hola Gustavo, me interesa: ${title}.`)}`;
}

function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
}

export default function ServiceCard({ s, compact = false, ejemplos = [] }: { s: Service; compact?: boolean; ejemplos?: { href: string; label: string }[] }) {
  const [a, b] = s.palette;
  const dark = isLight(a);
  const internal = Boolean(s.href);
  return (
    <article className="px-card hoverable flex h-full scroll-mt-24 flex-col overflow-hidden target:ring-4 target:ring-accent" id={s.slug}>
      <div className="pixel-grid flex items-center gap-3 border-b-2 border-fg px-5 py-4" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}>
        <IconTile name={s.glyph} />
        <h3 className={`pixel-font text-2xl font-bold leading-tight ${dark ? "text-[#12130d]" : "text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.4)]"}`}>{s.title}</h3>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="font-semibold text-accent-2-ink">{s.audience}</p>
        <p className="text-muted">{s.summary}</p>
        {s.detail && !compact && (
          <div className="grid gap-3 text-sm">
            <ul className="flex flex-wrap gap-2">{s.detail.facts.map((f) => <li key={f} className="chip !text-sm">{f}</li>)}</ul>
            <div>
              <p className="hud text-lg text-subtle">Qué incluye</p>
              <ul className="mt-1 grid gap-1.5">{s.detail.includes.map((i) => <li key={i} className="flex gap-2"><span aria-hidden className="text-accent-2-ink">▸</span><span>{i}</span></li>)}</ul>
            </div>
            <div>
              <p className="hud text-lg text-subtle">Cómo funciona</p>
              <ol className="mt-1 grid list-decimal gap-1 pl-5">{s.detail.steps.map((i) => <li key={i}>{i}</li>)}</ol>
            </div>
            <p className="font-semibold">{s.detail.price ? `Precio: ${s.detail.price}. ` : ""}<span className="font-normal text-muted">{s.detail.priceNote}</span></p>
          </div>
        )}
        {ejemplos.length > 0 && !compact && (
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <span className="hud text-base text-subtle">Mira un ejemplo:</span>
            {ejemplos.map((e) => <Link key={e.href} href={e.href} className="font-bold underline underline-offset-4">{e.label}</Link>)}
          </p>
        )}
        {internal ? (
          <Link href={s.href!} className="px-btn primary mt-auto self-start">{s.cta} →</Link>
        ) : (
          <a href={serviceWhatsApp(s.title)} target="_blank" rel="noopener noreferrer" className="px-btn primary mt-auto self-start">{s.cta} ↗</a>
        )}
      </div>
    </article>
  );
}
