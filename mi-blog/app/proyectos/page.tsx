import ProjectCard from "@/components/ProjectCard";
import PageHeader from "@/components/PageHeader";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Proyectos",
  description: "Software y análisis de datos que he construido: carta web, agente Android, SQL y más.",
};

export default function ProyectosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Selecciona un nivel" title="Proyectos">
        <p>Cada proyecto parte de un problema real. Todos tienen su código abierto en GitHub.</p>
      </PageHeader>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}
