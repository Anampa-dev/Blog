import ProjectCard from "@/components/ProjectCard";
import PageHeader from "@/components/PageHeader";
import { getRepoMeta } from "@/lib/githubMeta";
import { getOtherRepos } from "@/lib/githubRepos";
import { formatDate } from "@/lib/utils";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Proyectos",
  description: "Software y análisis de datos que he construido: carta web, agente Android, SQL y más.",
};

export default async function ProyectosPage() {
  const [meta, others] = await Promise.all([getRepoMeta(projects), getOtherRepos()]);
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Selecciona un nivel" title="Proyectos">
        <p>Cada proyecto parte de un problema real. Todos tienen su código abierto en GitHub.</p>
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} meta={meta[p.slug]} />
        ))}
      </div>

      <div className="px-card mt-12 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h2 className="pixel-font text-2xl font-bold">Mi portafolio jugable</h2>
          <p className="text-muted">Mi historia contada como un juego: del piso de tienda al software.</p>
        </div>
        <a href={profile.links.portfolio} target="_blank" rel="noopener noreferrer" className="px-btn primary">Abrir portafolio ↗</a>
      </div>

      {others.length > 0 && (
        <>
          <h2 className="pixel-font mt-16 text-3xl font-bold">Más en GitHub</h2>
          <p className="mt-1 text-muted">Se actualiza solo: cada repositorio público que subo aparece aquí.</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((r) => (
              <li key={r.name}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="px-card hoverable block p-5">
                  <span className="pixel-font text-xl font-bold">{r.name}</span>
                  {r.description && <span className="mt-1 block text-muted">{r.description}</span>}
                  <span className="hud mt-2 block text-lg text-subtle">{r.language ? `${r.language} · ` : ""}actualizado {formatDate(r.pushedAt)}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
