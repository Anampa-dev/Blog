"use client";
import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/lib/projects";
import type { RepoMeta } from "@/lib/githubMeta";

const filtros = [
  { id: "todos", l: "Todos", f: () => true },
  { id: "vivo", l: "En vivo", f: (p: Project) => Boolean(p.live) },
  { id: "codigo", l: "Código abierto", f: (p: Project) => Boolean(p.repo) },
  { id: "caso", l: "Con caso escrito", f: (p: Project) => Boolean(p.post) },
];
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function ProjectsGrid({ projects, meta }: { projects: Project[]; meta: Record<string, RepoMeta | undefined> }) {
  const [f, setF] = useState("todos");
  const [tech, setTech] = useState("");
  const [q, setQ] = useState("");
  const techs = useMemo(() => {
    const c: Record<string, number> = {};
    projects.forEach((p) => p.stack.forEach((s) => (c[s] = (c[s] ?? 0) + 1)));
    return Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 8).map(([s]) => s);
  }, [projects]);
  const fn = filtros.find((x) => x.id === f)!.f;
  const list = projects.filter((p) => fn(p) && (!tech || p.stack.includes(tech)) && (!q.trim() || norm([p.title, p.tagline, p.description, ...p.stack].join(" ")).includes(norm(q.trim()))));
  const limpiar = () => { setF("todos"); setTech(""); setQ(""); };
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por tipo">
        {filtros.map((x) => (
          <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)} className={`chip !text-sm ${f === x.id ? "on" : ""}`}>
            {x.l} <span className="opacity-70">{projects.filter(x.f).length}</span>
          </button>
        ))}
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar por tecnología">
        <span className="hud text-lg text-subtle">Tecnología</span>
        {techs.map((s) => (
          <button key={s} type="button" aria-pressed={tech === s} onClick={() => setTech(tech === s ? "" : s)} className={`chip !text-sm ${tech === s ? "on" : ""}`}>{s}</button>
        ))}
      </div>
      <label className="mb-5 block max-w-sm">
        <span className="sr-only">Buscar proyecto</span>
        <input type="search" className="field" placeholder="Buscar proyecto o tecnología…" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <p role="status" className="mb-4 text-sm text-subtle">{list.length === projects.length ? `${list.length} proyectos` : `${list.length} de ${projects.length} proyectos`}</p>
      {list.length === 0 ? (
        <div className="px-card p-6">
          <p className="text-muted">Ningún proyecto coincide con ese filtro.</p>
          <button type="button" onClick={limpiar} className="px-btn mt-3 !py-2 text-sm">Quitar filtros</button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
          {list.map((p) => <ProjectCard key={p.slug} p={p} meta={meta[p.slug]} />)}
        </div>
      )}
    </div>
  );
}
