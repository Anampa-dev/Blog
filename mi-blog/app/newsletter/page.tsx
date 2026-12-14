import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Newsletter",
  description: "Un correo con ideas, prompts y herramientas de IA para tu trabajo o tu negocio. Gratis y sin spam.",
};

const perks = [
  { t: "Prompts listos para copiar", d: "Instrucciones que puedes pegar en tu IA favorita y usar hoy." },
  { t: "Herramientas explicadas simple", d: "Qué sirve, qué no y para qué, sin vueltas técnicas." },
  { t: "Casos reales", d: "Cómo se aplica la IA y la tecnología en negocios de verdad." },
];

export default function NewsletterPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <PageHeader kicker="Gratis · sin spam" title="Newsletter de IA, en simple">
        <p>Para quien quiere usar la inteligencia artificial en su trabajo o su negocio sin perderse en lo técnico.</p>
      </PageHeader>
      <div className="grid items-start gap-8 md:grid-cols-[1fr_1fr]">
        <ul className="space-y-4">
          {perks.map((p) => (
            <li key={p.t} className="px-card p-5">
              <h2 className="pixel-font text-xl font-bold">{p.t}</h2>
              <p className="mt-1 text-muted">{p.d}</p>
            </li>
          ))}
        </ul>
        <div>
          <NewsletterForm />
          <p className="mt-4 text-sm text-subtle">
            Mientras tanto, puedes leer las guías del <Link href="/blog" className="font-bold underline underline-offset-4">blog</Link> o seguir el <a href="/feed.xml" className="font-bold underline underline-offset-4">RSS</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
