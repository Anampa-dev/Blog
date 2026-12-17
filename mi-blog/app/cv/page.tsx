import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { site } from "@/config/site";
import { profile } from "@/lib/profile";

const nombre = "Gustavo Anampa Ventura";

export const metadata = {
  alternates: { canonical: "/cv" },
  title: "CV",
  description: `Currículum de ${nombre}: perfil, experiencia, formación, proyectos y herramientas. Se puede imprimir o guardar como PDF.`,
};

const grupos: [string, string[]][] = [
  ["Web", ["Next.js", "TypeScript", "React", "Tailwind CSS", "HTML · CSS · JS", "Node.js", "PHP · MySQL", "MDX"]],
  ["Datos", ["SQL", "DuckDB", "PostgreSQL"]],
  ["Móvil", ["Kotlin", "Jetpack Compose", "Android"]],
  ["Herramientas e IA", ["GitHub", "Vercel", "Unity", "IA local (Ollama)"]],
];
const secciones = [
  { id: "perfil", l: "Perfil" }, { id: "experiencia", l: "Experiencia" }, { id: "formacion", l: "Formación" },
  { id: "cursos", l: "Cursos" }, { id: "proyectos", l: "Proyectos" },
];
const limpio = (u: string) => u.replace("https://", "").replace(/\/$/, "");

export default function CvPage() {
  const trabajo = profile.timeline.filter((t) => t.type === "trabajo");
  const estudio = profile.timeline.filter((t) => t.type !== "trabajo");
  const contacto = [
    { l: "WhatsApp", v: `+${site.whatsapp.replace(/^(\d{2})(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4")}`, h: `https://wa.me/${site.whatsapp}` },
    { l: "LinkedIn", v: limpio(profile.links.linkedin), h: profile.links.linkedin },
    { l: "GitHub", v: limpio(profile.links.github), h: profile.links.github },
    { l: "Portafolio", v: limpio(profile.links.portfolio), h: profile.links.portfolio },
    { l: "Blog", v: limpio(site.siteUrl), h: site.siteUrl },
  ];
  const datos = [
    { n: String(trabajo.length), l: "puestos en operaciones, soporte y logística" },
    { n: "2", l: "carreras completas" },
    { n: String(profile.projects.length), l: "proyectos reales" },
  ];
  const conocidas = grupos.flatMap(([, l]) => l);
  const otras = profile.skills.filter((x) => !conocidas.includes(x));
  const skillsAgrupadas = [...grupos.map(([g, l]) => [g, l.filter((x) => profile.skills.includes(x))] as [string, string[]]), ["Otras", otras] as [string, string[]]].filter(([, l]) => l.length > 0);
  const waCv = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tu CV en el blog y me gustaría conversar.")}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: nombre,
    jobTitle: profile.title,
    url: site.siteUrl,
    address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.portfolio],
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 print:max-w-none print:px-0 print:py-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mb-8 flex flex-wrap gap-3 print:hidden">
        <a href={site.cv} download className="px-btn primary">Descargar PDF ↓</a>
        <PrintButton />
        <a href={waCv} target="_blank" rel="noopener noreferrer" className="px-btn">Escribirme por WhatsApp ↗</a>
        <Link href="/contacto" className="px-btn">Más formas de contacto</Link>
        <a href={profile.links.portfolio} target="_blank" rel="noopener noreferrer" className="px-btn">Ver portafolio ↗</a>
      </div>
      <nav aria-label="En este CV" className="-mt-4 mb-8 flex flex-wrap gap-2 print:hidden">
        {secciones.map((x) => <a key={x.id} href={`#${x.id}`} className="chip !text-sm">{x.l}</a>)}
      </nav>

      <article className="px-card grid gap-8 p-6 sm:p-8 md:grid-cols-[250px_1fr] print:grid-cols-[210px_1fr] print:border-0 print:p-0 print:shadow-none">
        <aside className="space-y-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/fotos/gustavo-retrato.webp" alt={nombre} width={400} height={400} className="mx-auto aspect-square w-40 rounded-xl border-2 border-fg object-cover md:w-full" />

          <div>
            <h2 className="pixel-font text-xl font-bold">Contacto</h2>
            <ul className="mt-2 space-y-2 text-sm">
              <li className="text-muted">{profile.location} · Remoto o presencial</li>
              {contacto.map((c) => (
                <li key={c.l}>
                  <span className="hud block text-base text-subtle">{c.l}</span>
                  <a href={c.h} target="_blank" rel="noopener noreferrer" className="break-all font-semibold underline-offset-4 hover:underline">{c.v}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="pixel-font text-xl font-bold">En cifras</h2>
            <ul className="mt-2 space-y-2">
              {datos.map((d) => (
                <li key={d.l}><span className="pixel-font text-2xl font-bold text-accent-2-ink">{d.n}</span> <span className="text-sm text-muted">{d.l}</span></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="pixel-font text-xl font-bold">Herramientas</h2>
            <div className="mt-2 space-y-3">
              {skillsAgrupadas.map(([g, l]) => (
                <div key={g}>
                  <p className="hud text-base text-subtle">{g}</p>
                  <ul className="mt-1 flex flex-wrap gap-1.5">{l.map((x) => (<li key={x} className="chip">{x}</li>))}</ul>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <header className="border-b-2 border-dashed border-line pb-5">
            <h1 className="pixel-font text-4xl font-bold leading-tight tracking-tight">{nombre}</h1>
            <p className="mt-1 text-xl font-semibold text-accent-2-ink">{profile.title}</p>
            <p className="mt-2 text-sm font-medium text-muted">{profile.availability}</p>
          </header>

          <h2 id="perfil" className="pixel-font mt-6 scroll-mt-24 text-2xl font-bold">Perfil</h2>
          <p className="mt-2 text-muted">{profile.summary}</p>

          <h2 className="pixel-font mt-6 text-2xl font-bold">Qué hago bien</h2>
          <ul className="mt-2 grid gap-3 sm:grid-cols-3 print:grid-cols-3">
            {profile.pillars.map((p) => (
              <li key={p.title} className="break-inside-avoid rounded-lg border-2 border-line p-3">
                <p className="font-bold leading-tight">{p.title}</p>
                <p className="mt-1 text-sm text-muted">{p.text}</p>
              </li>
            ))}
          </ul>

          <h2 id="experiencia" className="pixel-font mt-6 scroll-mt-24 text-2xl font-bold">Experiencia</h2>
          <ul className="mt-2 space-y-4">
            {trabajo.map((t) => (
              <li key={t.org} className="break-inside-avoid">
                <p className="font-bold">{t.role} <span className="font-normal text-muted">· {t.org} · {t.period}</span></p>
                <p className="text-sm text-muted">{t.summary}</p>
                <ul className="mt-2 list-[square] space-y-1 pl-5 text-sm text-muted marker:text-accent-2-ink">
                  {(t.points ?? t.takeaways ?? []).map((k) => (<li key={k}>{k}</li>))}
                </ul>
              </li>
            ))}
          </ul>

          <h2 id="formacion" className="pixel-font mt-6 scroll-mt-24 text-2xl font-bold">Formación</h2>
          <ul className="mt-2 space-y-4">
            {estudio.map((t) => (
              <li key={t.org} className="break-inside-avoid">
                <p className="font-bold">{t.role} <span className="font-normal text-muted">· {t.org} · {t.period}</span></p>
                {t.summary && <p className="text-sm text-muted">{t.summary}</p>}
              </li>
            ))}
          </ul>

          {profile.courses && profile.courses.length > 0 && (
            <>
              <h2 id="cursos" className="pixel-font mt-6 scroll-mt-24 text-2xl font-bold">Cursos y formación complementaria</h2>
              <ul className="mt-2 grid gap-x-6 gap-y-1 text-sm text-muted sm:grid-cols-2 print:grid-cols-2">
                {profile.courses.map((c) => (<li key={c} className="list-[square] ml-4 marker:text-accent-2-ink">{c}</li>))}
              </ul>
            </>
          )}

          <h2 id="proyectos" className="pixel-font mt-6 scroll-mt-24 text-2xl font-bold">Proyectos</h2>
          <ul className="mt-2 space-y-3">
            {profile.projects.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <p className="font-bold">{p.title} <span className="font-normal text-muted">· {p.tagline}</span></p>
                <p className="text-sm text-muted">{p.description}</p>
                <p className="text-xs text-subtle">{p.stack.join(" · ")}{(p.live ?? p.repo) ? ` · ${limpio((p.live ?? p.repo)!)}` : ""}</p>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <p className="mt-6 text-sm text-subtle print:hidden">
        Para guardarlo como PDF, usa «Imprimir» y elige «Guardar como PDF». También puedes ver los casos completos en el <a href={profile.links.portfolio} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">portafolio</a>.
      </p>
    </section>
  );
}
