"use client";
import { IconTile } from "@/components/Icon";
import { useState } from "react";
import { serviceWhatsApp } from "@/components/ServiceCard";

type T = { slug: string; title: string; for: string; includes: string[]; status: string; glyph: string; palette: string[]; demo?: string; download?: string; file?: string };
const filters = [{ id: "todas", l: "Todas" }, { id: "gratis", l: "Gratis" }, { id: "real", l: "Proyectos reales" }, { id: "prep", l: "En preparación" }];

function kind(t: T) { return t.download ? "gratis" : t.demo ? "real" : "prep"; }

export default function TemplateGrid({ templates }: { templates: T[] }) {
  const [f, setF] = useState("todas");
  const list = templates.filter((t) => f === "todas" || kind(t) === f || (f === "real" && Boolean(t.demo)));
  return (
    <div>
      <ul className="mb-6 flex flex-wrap gap-2" aria-label="Filtrar plantillas">
        {filters.filter((x) => x.id === "todas" || templates.some((t) => kind(t) === x.id || (x.id === "real" && Boolean(t.demo)))).map((x) => (<li key={x.id}><button type="button" onClick={() => setF(x.id)} aria-pressed={f === x.id} className={`chip !text-sm ${f === x.id ? "on" : ""}`}>{x.l} <span className="opacity-70">{templates.filter((t) => x.id === "todas" || kind(t) === x.id || (x.id === "real" && Boolean(t.demo))).length}</span></button></li>))}
      </ul>
      <p role="status" className="sr-only">{list.length} plantillas</p>
      <div className="grid gap-6 md:grid-cols-2">
        {list.map((t) => (
          <article key={t.slug} className="px-card hoverable flex scroll-mt-24 flex-col overflow-hidden target:ring-4 target:ring-accent" id={t.slug}>
            <div className="pixel-grid flex items-center gap-3 border-b-2 border-fg px-5 py-4" style={{ background: `linear-gradient(135deg, ${t.palette[0]}, ${t.palette[1]})` }}>
              <IconTile name={t.glyph} />
              <h2 className="pixel-font text-2xl font-bold leading-tight text-[#12130d]">{t.title}</h2>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <p className="font-semibold text-accent-2-ink">Para: {t.for}</p>
              <ul className="list-inside list-disc space-y-1 text-muted">{t.includes.map((i) => (<li key={i}>{i}</li>))}</ul>
              <p className="hud text-lg text-subtle">{t.status}</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                {t.download && <a href={t.download} className="px-btn primary">Personalizar en vivo →</a>}
                {t.file && <a href={t.file} download className="px-btn">Plantilla base (.html) ↓</a>}
                {t.demo && <a href={t.demo} target="_blank" rel="noopener noreferrer" className="px-btn">Ver ejemplo real ↗</a>}
                <a href={serviceWhatsApp(`la plantilla "${t.title}"`)} target="_blank" rel="noopener noreferrer" className={`px-btn ${t.download ? "" : "primary"}`}>Me interesa ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      {list.length === 0 && <p className="text-muted">No hay plantillas en este filtro todavía.</p>}
    </div>
  );
}
