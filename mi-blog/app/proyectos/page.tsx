import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
import ProjectsGrid from "@/components/ProjectsGrid";
import PageHeader from "@/components/PageHeader";
import { getRepoMeta } from "@/lib/githubMeta";
import { getOtherRepos } from "@/lib/githubRepos";
import { formatDate } from "@/lib/utils";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import { site } from "@/config/site";

export const metadata = {
  alternates: { canonical: "/proyectos" },
  title: "Proyectos",
  description: "Software y análisis de datos que he construido: carta web con pedidos, SaaS de reservas, agente Android, vendedora virtual con IA y más. Con código abierto y casos explicados.",
};

const cifras = [
  { n: String(projects.length), l: "proyectos" },
  { n: String(projects.filter((p) => p.live).length), l: "en vivo" },
  { n: String(projects.filter((p) => p.repo).length), l: "con código abierto" },
  { n: String(new Set(projects.flatMap((p) => p.stack)).size), l: "tecnologías" },
];

const metodo = [
  { i: "bulb", t: "Parto de un problema real", d: "Cada proyecto empieza con una necesidad concreta, no con una tecnología de moda." },
  { i: "check", t: "Primero lo simple", d: "Una primera versión que ya se pueda usar, y mejoras a partir de lo que se aprende." },
  { i: "chart", t: "Se mide con uso real", d: "Importa que alguien lo use y le ahorre tiempo o le traiga clientes." },
];

export default async function ProyectosPage() {
  const [meta, others] = await Promise.all([getRepoMeta(projects), getOtherRepos()]);
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Selecciona un nivel" title="Proyectos">
        <p>Cada proyecto parte de un problema real. Filtra por tipo o tecnología; los que tienen código abierto lo enlazan en GitHub.</p>
      </PageHeader>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "Proyectos", itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, description: p.tagline, url: p.live ?? p.repo ?? `${site.siteUrl}/proyectos` })) }) }} />
      <ul className="mb-8 grid grid-cols-2 gap-3 sm:max-w-xl sm:grid-cols-4">
        {cifras.map((c) => (
          <li key={c.l} className="px-card p-3 text-center">
            <p className="pixel-font text-3xl font-bold text-accent-2-ink">{c.n}</p>
            <p className="hud text-base text-subtle">{c.l}</p>
          </li>
        ))}
      </ul>
      <ProjectsGrid projects={projects} meta={meta} />

      <h2 className="pixel-font mt-16 text-2xl font-bold md:text-3xl">Cómo construyo</h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {metodo.map((m) => (
          <li key={m.t} className="px-card p-5">
            <span className="grid size-10 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={m.i} className="size-5" /></span>
            <h3 className="pixel-font mt-3 text-xl font-bold">{m.t}</h3>
            <p className="mt-1 text-muted">{m.d}</p>
          </li>
        ))}
      </ul>

      <div className="px-card mt-12 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h2 className="pixel-font text-2xl font-bold">Mi portafolio jugable</h2>
          <p className="text-muted">Mi historia contada como un juego: de las operaciones al software.</p>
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
      <CtaBand title="¿Necesitas algo parecido?" text="Cuéntame tu problema y te propongo cómo resolverlo.">
        <a href="/contacto" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">Contarme mi proyecto</a>
        <a href="/servicios" className="px-btn">Ver servicios</a>
      </CtaBand>
    </section>
  );
}
