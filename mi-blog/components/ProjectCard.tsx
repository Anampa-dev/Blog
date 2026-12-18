import { IconTile } from "@/components/Icon";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import type { RepoMeta } from "@/lib/githubMeta";
import { formatDate } from "@/lib/utils";
import { casoTecnico } from "@/lib/projects";
import { profile } from "@/lib/profile";

export default function ProjectCard({ p, meta }: { p: Project; meta?: RepoMeta }) {
  const [a, b, ink] = p.palette;
  return (
    <article id={p.slug} className="px-card hoverable flex h-full scroll-mt-24 flex-col overflow-hidden target:ring-4 target:ring-accent">
      <div
        className="pixel-grid relative grid h-40 place-items-center border-b-2 border-fg"
        style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
        aria-hidden
      >
        <span className="float-y"><IconTile name={p.glyph} size="lg" /></span>
        <span className="hud absolute bottom-2 left-3 text-xl" style={{ color: ink }}>
          {p.slug.toUpperCase()}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="pixel-font text-2xl font-bold leading-tight">{p.title}</h3>
          <p className="font-semibold text-accent-2-ink">{p.tagline}</p>
        </div>
        <p className="text-muted">{p.description}</p>
        {meta && (
          <p className="hud text-lg text-subtle">
            {meta.language ? `${meta.language} · ` : ""}actualizado {formatDate(meta.pushedAt)}
            {meta.stars > 0 ? ` · ★ ${meta.stars}` : ""}
          </p>
        )}
        <ul className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="chip">{s}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="px-btn primary !px-4 !py-2 text-sm">
              Ver en vivo ↗
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="px-btn !px-4 !py-2 text-sm">
              Código ↗
            </a>
          )}
          {p.links?.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="px-btn !px-4 !py-2 text-sm">
              {l.label} ↗
            </a>
          ))}
          {casoTecnico[p.slug] && (
            <a href={`${profile.links.portfolio}/proyectos/${casoTecnico[p.slug]}`} target="_blank" rel="noopener noreferrer" className="px-btn !px-4 !py-2 text-sm">
              Análisis técnico ↗
            </a>
          )}
          {p.post && (
            <Link href={p.post} className="px-btn !px-4 !py-2 text-sm">
              Leer el caso
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
