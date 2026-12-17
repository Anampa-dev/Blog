import Link from "next/link";
import CopyBox from "@/components/CopyBox";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import PostCard from "@/components/PostCard";
import { categories } from "@/lib/categories";
import { getAllPosts } from "@/lib/mdx";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  alternates: { canonical: "/newsletter" },
  title: "Newsletter",
  description: "Un correo a la semana con una idea, un prompt listo para copiar y una herramienta de IA explicada simple. Gratis y sin spam.",
};

const edicion = [
  { i: "bulb", t: "Una idea", d: "Algo que puedes aplicar esa misma semana en tu trabajo, tus estudios o tu negocio." },
  { i: "pen", t: "Un prompt para copiar", d: "Una instrucción probada, con los espacios que debes completar, lista para pegar en tu IA." },
  { i: "sliders", t: "Una herramienta explicada simple", d: "Para qué sirve, para qué no y cuándo conviene usarla. Sin términos técnicos." },
  { i: "menu", t: "Un caso o recurso", d: "Un proyecto real, un artículo del blog o una plantilla gratis para llevarte." },
];

const paraQuien = [
  "Quieres usar la IA en tu trabajo o tu negocio y no sabes por dónde empezar.",
  "Estudias o trabajas y buscas ahorrar tiempo sin copiar y pegar a ciegas.",
  "Tienes un emprendimiento y quieres ordenar tu web, tus afiches y tus redes.",
];

const pasos = [
  { n: "01", t: "Dejas tu correo", d: "Escribes tu nombre y tu correo en el formulario." },
  { n: "02", t: "Confirmas", d: "Se abre una pestaña de Buttondown y te llega un correo para confirmar. Revisa también el spam." },
  { n: "03", t: "Lo recibes", d: "Desde ahí llega cada edición. Cada correo trae un enlace para darte de baja." },
];

const ejemploPrompt = "Resume el siguiente documento en 5 puntos para [persona que lo leerá]. Destaca lo que ayuda a decidir [decisión]. Si falta información, dilo en vez de inventarla.";

const promesas = [
  { i: "mail", t: "Correos cortos", d: "Se leen en pocos minutos. Si no te sirve, no pierdes el día." },
  { i: "ok", t: "Sin spam", d: "Solo lo que prometo aquí. No vendo ni comparto tu correo." },
  { i: "x", t: "Te sales cuando quieras", d: "Cada correo trae un enlace para darte de baja con un clic." },
];

const faq = [
  { q: "¿Cada cuánto escribes?", a: "La idea es un correo por semana. Prefiero enviar poco y que valga la pena." },
  { q: "¿Cuesta algo?", a: "No. La newsletter es gratis. Si algún día hay contenido de pago, será aparte y tú decides." },
  { q: "¿Qué hacen con mi correo?", a: "Solo lo uso para enviarte la newsletter. Se gestiona con Buttondown, un servicio de newsletters, y puedes darte de baja cuando quieras." },
  { q: "¿Necesito saber de tecnología?", a: "No. Está escrita para personas que recién empiezan con la IA." },
];

export default async function NewsletterPage() {
  const posts = (await getAllPosts()).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHeader kicker="Gratis · sin spam" title="Newsletter de IA, en simple">
        <p>Un correo a la semana para usar la inteligencia artificial en tu trabajo o tu negocio, sin perderte en lo técnico.</p>
      </PageHeader>

      <div className="grid items-start gap-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="pixel-font text-2xl font-bold">Qué hay en cada edición</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {edicion.map((p) => (
              <li key={p.t} className="px-card p-5">
                <span className="grid size-10 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={p.i} className="size-5" /></span>
                <h3 className="pixel-font mt-3 text-xl font-bold">{p.t}</h3>
                <p className="mt-1 text-muted">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:sticky md:top-24">
          <NewsletterForm />
          <p className="mt-4 text-sm text-subtle">
            Mientras tanto, lee las guías del <Link href="/blog" className="font-bold underline underline-offset-4">blog</Link>, usa los <Link href="/recursos" className="font-bold underline underline-offset-4">recursos gratis</Link> o sigue el <a href="/feed.xml" className="font-bold underline underline-offset-4">RSS</a>.
          </p>
        </div>
      </div>

      <h2 className="pixel-font mt-16 text-2xl font-bold">Ejemplo de cómo se ve</h2>
      <div className="px-card mt-4 max-w-2xl p-6">
        <p className="hud text-lg text-subtle">Ilustración de una edición · no es un envío real</p>
        <p className="pixel-font mt-2 text-xl font-bold">Cómo pedirle a la IA que resuma un documento largo</p>
        <p className="mt-2 text-muted"><strong className="text-fg">La idea:</strong> antes de pedir el resumen, dile para quién es y qué decisión debe ayudar a tomar.</p>
        <div className="mt-3"><CopyBox text={ejemploPrompt} label="Copiar el prompt" /></div>
        <p className="mt-3 text-muted"><strong className="text-fg">Para probar:</strong> pégalo en tu asistente con un documento tuyo y compara con el resumen que habrías hecho tú.</p>
      </div>

      <h2 className="pixel-font mt-16 text-2xl font-bold">Cómo te suscribes</h2>
      <ol className="mt-4 grid gap-5 md:grid-cols-3">
        {pasos.map((x) => (
          <li key={x.n} className="px-card p-5">
            <p className="hud text-2xl text-accent-2-ink">{x.n}</p>
            <h3 className="pixel-font text-xl font-bold">{x.t}</h3>
            <p className="mt-1 text-muted">{x.d}</p>
          </li>
        ))}
      </ol>

      <h2 className="pixel-font mt-16 text-2xl font-bold">De qué voy a escribir</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/blog/categoria/${c.slug}`} className="px-card hoverable flex h-full gap-3 p-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={c.icon} className="size-5" /></span>
              <span><strong className="block">{c.name}</strong><span className="text-sm text-muted">{c.description}</span></span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="pixel-font text-2xl font-bold">Es para ti si…</h2>
          <ul className="mt-4 space-y-3">
            {paraQuien.map((t) => (
              <li key={t} className="flex gap-3"><Icon name="check" className="mt-1 size-5 text-accent-2-ink" /><span className="text-muted">{t}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="pixel-font text-2xl font-bold">Lo que te prometo</h2>
          <ul className="mt-4 space-y-3">
            {promesas.map((p) => (
              <li key={p.t} className="flex gap-3"><Icon name={p.i} className="mt-1 size-5 text-accent-2-ink" /><span className="text-muted"><strong className="text-fg">{p.t}.</strong> {p.d}</span></li>
            ))}
          </ul>
        </div>
      </div>

      {posts.length > 0 && (
        <>
          <h2 className="pixel-font mt-16 text-2xl font-bold">Lo último del blog</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            {posts.map((p) => <PostCard key={p.slug} {...p} />)}
          </div>
        </>
      )}

      <Faq items={faq} />

      <div className="mt-16 max-w-2xl">
        <h2 className="pixel-font text-2xl font-bold">¿Te sumas?</h2>
        <div className="mt-4"><NewsletterForm /></div>
      </div>
    </section>
  );
}
