import Link from "next/link";
import CartaBuilder from "@/components/CartaBuilder";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";
import PromptLibrary from "@/components/PromptLibrary";
import prompts from "@/content/prompts.json";

export const metadata = {
  title: "Recursos gratis",
  description: "Constructor de carta web con WhatsApp y biblioteca de prompts, gratis y sin registro.",
};

const stats = [
  { n: "2", l: "herramientas gratis" },
  { n: String(prompts.prompts.length), l: "prompts listos" },
  { n: "0", l: "datos enviados" },
];

export default function RecursosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Gratis · sin registro" title="Recursos para armar tu sitio con IA">
        <p>No son PDF para leer: son herramientas que funcionan aquí mismo. Pruébalas, personalízalas y llévatelas.</p>
      </PageHeader>

      <ul className="grid grid-cols-3 gap-3 sm:max-w-lg">
        {stats.map((s) => (
          <li key={s.l} className="px-card p-3 text-center">
            <p className="pixel-font text-3xl font-bold text-accent-2-ink">{s.n}</p>
            <p className="hud text-base text-subtle">{s.l}</p>
          </li>
        ))}
      </ul>
      <nav aria-label="Ir a" className="mt-5 flex flex-wrap gap-2">
        <a href="#constructor" className="chip !text-sm">🍰 Constructor de carta</a>
        <a href="#prompts" className="chip !text-sm">✍️ Biblioteca de prompts</a>
        <a href="#proximamente" className="chip !text-sm">🚧 Próximamente</a>
      </nav>

      <section id="constructor" className="mt-14 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 1</p>
        <h2 className="pixel-font text-3xl font-bold">Constructor de carta con pedidos por WhatsApp</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Escribe los datos de tu negocio, mira cómo queda en vivo y descarga un archivo listo para publicar. Tus clientes eligen productos y el pedido te llega ordenado a tu WhatsApp. Es la base de la carta que hice para una pastelería de Lima.
        </p>
        <CartaBuilder />
        <details className="px-card mt-8 p-5">
          <summary className="cursor-pointer font-bold">¿Cómo la publico? (3 pasos)</summary>
          <ol className="mt-3 list-decimal space-y-2 pl-6 text-muted">
            <li>Descarga <strong className="text-fg">mi-carta.html</strong> y ábrela con doble clic para probarla.</li>
            <li>Sube el archivo a un servicio gratuito de páginas estáticas (GitHub Pages, Netlify o Vercel).</li>
            <li>Comparte el enlace en tus redes y en tu estado de WhatsApp.</li>
          </ol>
          <p className="mt-3 text-sm text-subtle">
            ¿Prefieres editarla a mano? <a href="/descargas/plantilla-carta-whatsapp.html" download className="font-bold underline underline-offset-4">Descarga la plantilla base</a> y cambia el bloque CONFIG.
          </p>
        </details>
      </section>

      <section id="prompts" className="mt-20 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 2</p>
        <h2 className="pixel-font text-3xl font-bold">Biblioteca de prompts</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">Busca, filtra, copia con un clic o descarga el pack completo. Reemplaza lo que va entre [corchetes] con tus datos.</p>
        <PromptLibrary />
      </section>

      <section id="proximamente" className="mt-20 scroll-mt-24">
        <h2 className="pixel-font text-3xl font-bold">Próximamente</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="px-card p-5"><h3 className="pixel-font text-xl font-bold">🏪 Página de negocio de una sola página</h3><p className="mt-1 text-muted">Mismo formato: la personalizas en vivo y la descargas.</p></div>
          <div className="px-card p-5"><h3 className="pixel-font text-xl font-bold">🖼️ Generador de textos para afiches</h3><p className="mt-1 text-muted">Titulares y llamadas a la acción a partir de tu oferta.</p></div>
        </div>
      </section>

      <div className="mt-16 grid items-start gap-6 md:grid-cols-2">
        <div>
          <h2 className="pixel-font text-2xl font-bold">Avísame cuando salga la siguiente</h2>
          <p className="mt-2 text-muted">Un correo cuando haya una herramienta nueva. Gratis y sin spam.</p>
          <p className="mt-4 text-muted">¿Quieres que la adapte yo a tu negocio? Mira las <Link href="/plantillas" className="font-bold underline underline-offset-4">plantillas</Link> o los <Link href="/servicios" className="font-bold underline underline-offset-4">servicios</Link>.</p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
