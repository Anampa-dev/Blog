import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { site } from "@/config/site";
import { profile } from "@/lib/profile";

export const metadata = {
  title: "CV",
  description: `Currículum de ${profile.name}: experiencia, formación, herramientas y proyectos.`,
};

export default function CvPage() {
  const links = [profile.links.github, profile.links.linkedin, profile.links.portfolio];
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 print:max-w-none print:px-0 print:py-0">
      <div className="mb-8 flex flex-wrap gap-3 print:hidden">
        <PrintButton />
        <a href={site.cv} download className="px-btn">Descargar PDF original ↓</a>
        <Link href="/contacto" className="px-btn">Contactar</Link>
      </div>

      <article className="px-card p-8 print:border-0 print:p-0 print:shadow-none">
        <header className="border-b-2 border-dashed border-line pb-5">
          <h1 className="pixel-font text-4xl font-bold tracking-tight">{profile.name}</h1>
          <p className="text-xl font-semibold text-accent-2-ink">{profile.title}</p>
          <p className="mt-2 text-sm text-muted">
            {profile.location} · {links.map((l) => l.replace("https://", "").replace(/\/$/, "")).join(" · ")}
          </p>
        </header>

        <h2 className="pixel-font mt-6 text-2xl font-bold">Perfil</h2>
        <p className="mt-2 text-muted">{profile.summary}</p>

        <h2 className="pixel-font mt-6 text-2xl font-bold">Experiencia y formación</h2>
        <ul className="mt-2 space-y-4">
          {profile.timeline.map((t) => (
            <li key={t.org} className="break-inside-avoid">
              <p className="font-bold">{t.role} <span className="font-normal text-muted">· {t.org} · {t.period}</span></p>
              <p className="text-sm text-muted">{t.summary}</p>
            </li>
          ))}
        </ul>

        <h2 className="pixel-font mt-6 text-2xl font-bold">Proyectos</h2>
        <ul className="mt-2 space-y-3">
          {profile.projects.map((p) => (
            <li key={p.slug} className="break-inside-avoid">
              <p className="font-bold">{p.title} <span className="font-normal text-muted">· {p.tagline}</span></p>
              <p className="text-sm text-muted">{p.description}</p>
              <p className="text-xs text-subtle">{p.stack.join(" · ")}{(p.live ?? p.repo) ? ` · ${(p.live ?? p.repo)!.replace("https://", "")}` : ""}</p>
            </li>
          ))}
        </ul>

        <h2 className="pixel-font mt-6 text-2xl font-bold">Herramientas</h2>
        <p className="mt-2 text-muted">{profile.skills.join(" · ")}</p>

        <p className="mt-6 border-t-2 border-dashed border-line pt-4 text-sm text-muted">{profile.availability}</p>
      </article>
    </section>
  );
}
