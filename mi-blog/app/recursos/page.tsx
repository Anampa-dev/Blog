import Icon from "@/components/Icon";
import Link from "next/link";
import AfichesGenerator from "@/components/AfichesGenerator";
import CalendarioContenido from "@/components/CalendarioContenido";
import CotizadorServicios from "@/components/CotizadorServicios";
import CartaBuilder from "@/components/CartaBuilder";
import NegocioBuilder from "@/components/NegocioBuilder";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";
import PortafolioBuilder from "@/components/PortafolioBuilder";
import PromptLibrary from "@/components/PromptLibrary";
import prompts from "@/content/prompts.json";

export const metadata = {
  title: "Recursos gratis",
  description: "Constructor de carta web con WhatsApp y biblioteca de prompts, gratis y sin registro.",
};

const stats = [
  { n: "7", l: "herramientas gratis" },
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
        <a href="#constructor" className="chip !text-sm"><Icon name="menu" className="size-4" /> Constructor de carta</a>
        <a href="#pagina-negocio" className="chip !text-sm"><Icon name="store" className="size-4" /> Página de negocio</a>
        <a href="#afiches" className="chip !text-sm"><Icon name="image" className="size-4" /> Generador de afiches</a>
        <a href="#prompts" className="chip !text-sm"><Icon name="pen" className="size-4" /> Biblioteca de prompts</a>
        <a href="#calendario" className="chip !text-sm"><Icon name="calendar" className="size-4" /> Calendario de contenido</a>
        <a href="#portafolio" className="chip !text-sm"><Icon name="gamepad" className="size-4" /> Portafolio con estilo</a>
        <a href="#cotizador" className="chip !text-sm"><Icon name="receipt" className="size-4" /> Cotizador</a>
      </nav>

      <section id="constructor" className="mt-14 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 1</p>
        <h2 className="pixel-font text-3xl font-bold">Constructor de carta con pedidos por WhatsApp</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Escribe los datos de tu negocio, mira cómo queda en vivo y descarga un archivo listo para publicar. Tus clientes eligen productos, eligen delivery o recojo, y el pedido te llega ordenado a tu WhatsApp. Es la base de la carta que hice para una pastelería de Lima.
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

      <section id="pagina-negocio" className="mt-20 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 2</p>
        <h2 className="pixel-font text-3xl font-bold">Página web para tu negocio</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Una página de una sola sección con lo esencial: qué haces, tus servicios, quién eres, horario y un botón de WhatsApp siempre visible. Edita los datos, mira el resultado y descárgala lista para publicar.
        </p>
        <NegocioBuilder />
        <p className="mt-4 text-sm text-subtle">
          ¿Prefieres editarla a mano? <a href="/descargas/plantilla-pagina-negocio.html" download className="font-bold underline underline-offset-4">Descarga la plantilla base</a> y cambia el bloque CONFIG.
        </p>
      </section>

      <section id="afiches" className="mt-20 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 3</p>
        <h2 className="pixel-font text-3xl font-bold">Generador de textos y afiches</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Cuéntame qué ofreces y te propongo titulares, líneas de apoyo y llamadas a la acción. Elige las que te gusten (o escribe las tuyas), prueba tres diseños, súmale tu logo, una foto de fondo o un sello con el dato clave, y descárgalo en PNG o JPG para redes, enlaces o imprimir.
        </p>
        <AfichesGenerator />
      </section>

      <section id="prompts" className="mt-20 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 4</p>
        <h2 className="pixel-font text-3xl font-bold">Biblioteca de prompts</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">Busca, filtra por tema, completa los huecos [entre corchetes] con tus datos, guarda tus favoritos y copia con un clic, o descarga el pack completo.</p>
        <PromptLibrary />
      </section>

      <section id="calendario" className="mt-20 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 5</p>
        <h2 className="pixel-font text-3xl font-bold">Calendario de contenido</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Un mes de publicaciones para tu negocio: qué subir, en qué formato y con qué texto. Cambia lo que quieras, pide otra idea para cualquier día, mira las fechas especiales del mes, márcalo cuando lo publiques y descárgalo para Excel o tu calendario.
        </p>
        <CalendarioContenido />
      </section>

      <section id="portafolio" className="mt-20 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 6</p>
        <h2 className="pixel-font text-3xl font-bold">Portafolio con estilo propio</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Tu historia, tus habilidades y tus proyectos en una página con estilo de videojuego retro, como mi portafolio. Llena los datos, mira cómo queda y descarga un archivo listo para publicar, con modo claro u oscuro.
        </p>
        <PortafolioBuilder />
        <p className="mt-4 text-sm text-subtle">
          ¿Prefieres editarlo a mano? <a href="/descargas/plantilla-portafolio-pixel.html" download className="font-bold underline underline-offset-4">Descarga la plantilla base</a> y cambia el bloque CONFIG. Mi versión completa está en <a href="https://portafolio-beta-pink.vercel.app" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">mi portafolio</a>.
        </p>
      </section>

      <section id="cotizador" className="mt-20 scroll-mt-24">
        <p className="hud text-xl text-accent-2-ink">▸ Herramienta 7</p>
        <h2 className="pixel-font text-3xl font-bold">Cotizador de servicios</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Arma una cotización clara en minutos: líneas con cantidad y precio, descuento, impuesto opcional y condiciones. Descárgala para imprimir o guardar como PDF, o cópiala lista para enviar por WhatsApp.
        </p>
        <CotizadorServicios />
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
