import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";
import StartPath, { type Step } from "@/components/StartPath";
import { getAllPosts } from "@/lib/mdx";

export const metadata = {
  title: "Empieza aquí",
  description: "Un recorrido con progreso para empezar a usar la IA en tu trabajo, tu negocio o tus estudios, sin saber de tecnología.",
};

const base: (Omit<Step, "minutes"> & { slug: string })[] = [
  { slug: "prompts-para-usar-ia-en-tu-trabajo", lvl: "Nivel 1", t: "Entiende cómo pedirle cosas a la IA", d: "La fórmula y 5 prompts listos para copiar.", href: "/blog/prompts-para-usar-ia-en-tu-trabajo", goals: ["trabajo", "negocio", "estudio"] },
  { slug: "que-herramienta-de-ia-usar", lvl: "Nivel 2", t: "Elige la herramienta correcta", d: "Qué usar según lo que necesitas hacer.", href: "/blog/que-herramienta-de-ia-usar", goals: ["trabajo", "negocio", "estudio"] },
  { slug: "estudiar-con-ia-sin-copiar-y-pegar", lvl: "Nivel 3", t: "Úsala para aprender", d: "Estudia con IA sin copiar y pegar.", href: "/blog/estudiar-con-ia-sin-copiar-y-pegar", goals: ["estudio"] },
  { slug: "como-verificar-lo-que-dice-la-ia", lvl: "Nivel 4", t: "Aprende a verificar lo que dice", d: "Porque la IA se equivoca con seguridad.", href: "/blog/como-verificar-lo-que-dice-la-ia", goals: ["trabajo", "negocio", "estudio"] },
  { slug: "afiches-con-ia-para-tu-negocio", lvl: "Nivel 5", t: "Crea tus primeros afiches", d: "Método en 5 pasos para negocios.", href: "/blog/afiches-con-ia-para-tu-negocio", goals: ["negocio"] },
  { slug: "sitio-web-para-un-negocio-pequeno", lvl: "Nivel 6", t: "Define qué necesita tu sitio web", d: "Lo esencial (y lo que no) para un negocio pequeño.", href: "/blog/sitio-web-para-un-negocio-pequeno", goals: ["negocio", "trabajo"] },
  { slug: "armar-tu-sitio-con-ia-sin-programar", lvl: "Nivel 7", t: "Arma tu sitio con IA", d: "Por dónde empezar sin saber programar.", href: "/blog/armar-tu-sitio-con-ia-sin-programar", goals: ["negocio"] },
];

export default async function EmpiezaAqui() {
  const posts = await getAllPosts();
  const steps: Step[] = base.map(({ slug, ...s }) => ({ ...s, minutes: posts.find((p) => p.slug === slug)?.readingTimeMinutes }));
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <PageHeader kicker="Para principiantes" title="Empieza aquí">
        <p>Elige qué quieres lograr y sigue el recorrido en orden. Marca cada paso cuando lo termines y mira tu progreso.</p>
      </PageHeader>

      <StartPath steps={steps} />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="px-card p-6">
          <p className="hud text-xl text-accent-2-ink">▸ Para practicar</p>
          <h2 className="pixel-font text-2xl font-bold">Recursos gratis</h2>
          <p className="mt-2 text-muted">Arma una carta o una página de negocio en vivo y copia prompts con un clic.</p>
          <Link href="/recursos" className="px-btn primary mt-4 inline-flex">Ir a recursos →</Link>
        </div>
        <div>
          <h2 className="pixel-font text-2xl font-bold">Sigue aprendiendo cada semana</h2>
          <p className="mb-3 mt-2 text-muted">Un correo con ideas y prompts. Gratis y sin spam.</p>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
