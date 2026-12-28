import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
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
import { site } from "@/config/site";

export const metadata = {
  alternates: { canonical: "/recursos" },
  title: "Recursos gratis",
  description: "Siete herramientas gratis y sin registro para tu negocio: carta con pedidos por WhatsApp, página de negocio, afiches, prompts, calendario de contenido, portafolio y cotizador.",
};

const stats = [
  { n: "7", l: "herramientas gratis" },
  { n: String(prompts.prompts.length), l: "prompts listos" },
  { n: "0", l: "datos enviados al usarlas" },
];

const herramientas = [
  { id: "constructor", n: 1, icon: "menu", t: "Carta con pedidos por WhatsApp", d: "Tus clientes eligen productos, delivery o recojo, y el pedido te llega a WhatsApp.", para: "Pastelerías, comida, tiendas" },
  { id: "pagina-negocio", n: 2, icon: "store", t: "Página de negocio", d: "Qué haces, tus servicios, preguntas frecuentes y un botón de WhatsApp siempre visible.", para: "Negocios locales y profesionales" },
  { id: "afiches", n: 3, icon: "image", t: "Textos y afiches", d: "Titulares, tres diseños, tu logo y tu foto; descarga en PNG o JPG.", para: "Promociones y redes sociales" },
  { id: "prompts", n: 4, icon: "pen", t: "Biblioteca de prompts", d: `${prompts.prompts.length} prompts listos con huecos que completas, favoritos y descarga.`, para: "Quien empieza a usar IA" },
  { id: "calendario", n: 5, icon: "calendar", t: "Calendario de contenido", d: "Un mes de publicaciones con fechas especiales, para Excel o tu calendario.", para: "Negocios que no saben qué publicar" },
  { id: "portafolio", n: 6, icon: "gamepad", t: "Portafolio con estilo", d: "Tu historia, habilidades y proyectos en una página estilo videojuego retro.", para: "Quien busca trabajo o clientes" },
  { id: "cotizador", n: 7, icon: "receipt", t: "Cotizador", d: "Una cotización clara con adelanto y saldo, lista para PDF o WhatsApp.", para: "Freelancers y negocios que cotizan" },
];

const empezar = [
  { meta: "Quiero vender por WhatsApp", pasos: ["constructor", "afiches"], txt: "Arma tu carta y haz un afiche para anunciarla." },
  { meta: "Quiero que me encuentren en internet", pasos: ["pagina-negocio", "calendario"], txt: "Crea tu página y planifica qué publicar cada semana." },
  { meta: "Busco trabajo o mis primeros clientes", pasos: ["portafolio", "prompts"], txt: "Muestra lo que haces y usa los prompts de la categoría Empleo." },
  { meta: "Ya tengo clientes y debo cotizar", pasos: ["cotizador", "prompts"], txt: "Haz cotizaciones claras y pide ayuda a la IA con los mensajes." },
];
const nombreDe = (id: string) => herramientas.find((h) => h.id === id)!.t;

const faq = [
  { q: "¿De verdad es gratis y sin registro?", a: "Sí. No pides cuenta ni pagas nada. Las herramientas funcionan en tu navegador." },
  { q: "¿Qué pasa con los datos que escribo?", a: "Se quedan en tu navegador. Las herramientas no los envían a ningún servidor. Los botones de guardar borrador usan el almacenamiento de tu propio navegador." },
  { q: "No sé programar, ¿puedo usarlas?", a: "Sí. Llenas los datos, ves cómo queda y descargas un archivo. Para publicarlo, sigue los tres pasos de abajo." },
  { q: "¿Cómo publico lo que descargo?", a: "Los archivos HTML se pueden subir gratis a GitHub Pages, Netlify o Vercel. Abajo está la guía paso a paso." },
  { q: "¿Puedo usar lo que genero para mi negocio?", a: "Sí, para tu propio negocio. Revisa siempre que los datos, precios y textos sean verdaderos antes de publicar, y usa solo fotos y logos que tengas derecho a usar." },
  { q: "Me falta una herramienta, ¿puedes hacerla?", a: "Cuéntame qué necesitas por WhatsApp. Si es algo que le sirve a más gente, puede convertirse en una herramienta nueva." },
];

function Kicker({ n }: { n: number }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="hud text-xl text-accent-2-ink">▸ Herramienta {n}</p>
      <a href="#herramientas" className="hud text-lg text-subtle underline underline-offset-4">↑ Todas las herramientas</a>
    </div>
  );
}

export default function RecursosPage() {
  const ld = [
    { "@context": "https://schema.org", "@type": "ItemList", name: "Recursos gratis", itemListElement: herramientas.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.t, url: `${site.siteUrl}/recursos#${h.id}` })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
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
      <section id="herramientas" className="mt-10 scroll-mt-24" aria-labelledby="herr-t">
        <h2 id="herr-t" className="pixel-font text-2xl font-bold md:text-3xl">Elige tu herramienta</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {herramientas.map((h) => (
            <li key={h.id}>
              <a href={`#${h.id}`} className="px-card flex h-full flex-col gap-2 p-5 transition-transform hover:-translate-y-0.5">
                <span className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={h.icon} className="size-5" /></span>
                  <span className="hud text-lg text-subtle">Herramienta {h.n}</span>
                </span>
                <span className="pixel-font text-xl font-bold leading-tight">{h.t}</span>
                <span className="text-sm text-muted">{h.d}</span>
                <span className="hud mt-auto text-base text-accent-2-ink">Para: {h.para}</span>
              </a>
            </li>
          ))}
        </ul>

        <h2 className="pixel-font mt-12 text-2xl font-bold md:text-3xl">¿Por dónde empiezo?</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {empezar.map((e) => (
            <li key={e.meta} className="px-card p-5">
              <p className="text-lg font-bold">{e.meta}</p>
              <p className="mt-1 text-sm text-muted">{e.txt}</p>
              <p className="mt-3 flex flex-wrap gap-2">
                {e.pasos.map((id, k) => <a key={id} href={`#${id}`} className="chip !text-sm">{k + 1}. {nombreDe(id)}</a>)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="constructor" className="mt-14 scroll-mt-24">
        <Kicker n={1} />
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
        <Kicker n={2} />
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
        <Kicker n={3} />
        <h2 className="pixel-font text-3xl font-bold">Generador de textos y afiches</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Cuéntame qué ofreces y te propongo titulares, líneas de apoyo y llamadas a la acción. Elige las que te gusten (o escribe las tuyas), prueba tres diseños, súmale tu logo, una foto de fondo o un sello con el dato clave, y descárgalo en PNG o JPG para redes, enlaces o imprimir.
        </p>
        <AfichesGenerator />
      </section>

      <section id="prompts" className="mt-20 scroll-mt-24">
        <Kicker n={4} />
        <h2 className="pixel-font text-3xl font-bold">Biblioteca de prompts</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">Busca, filtra por tema, completa los huecos [entre corchetes] con tus datos, guarda tus favoritos y copia con un clic, o descarga el pack completo.</p>
        <PromptLibrary />
      </section>

      <section id="calendario" className="mt-20 scroll-mt-24">
        <Kicker n={5} />
        <h2 className="pixel-font text-3xl font-bold">Calendario de contenido</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Un mes de publicaciones para tu negocio: qué subir, en qué formato y con qué texto. Cambia lo que quieras, pide otra idea para cualquier día, mira las fechas especiales del mes, márcalo cuando lo publiques y descárgalo para Excel o tu calendario.
        </p>
        <CalendarioContenido />
      </section>

      <section id="portafolio" className="mt-20 scroll-mt-24">
        <Kicker n={6} />
        <h2 className="pixel-font text-3xl font-bold">Portafolio con estilo propio</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Tu historia, tus habilidades y tus proyectos en una página con estilo de videojuego retro, como mi portafolio. Llena los datos, mira cómo queda y descarga un archivo listo para publicar, con modo claro u oscuro.
        </p>
        <PortafolioBuilder />
        <p className="mt-4 text-sm text-subtle">
          ¿Prefieres editarlo a mano? <a href="/descargas/plantilla-portafolio-pixel.html" download className="font-bold underline underline-offset-4">Descarga la plantilla base</a> y cambia el bloque CONFIG. Mi versión completa está en <a href="https://gustavoanampa-portafolio.vercel.app" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">mi portafolio</a>.
        </p>
      </section>

      <section id="cotizador" className="mt-20 scroll-mt-24">
        <Kicker n={7} />
        <h2 className="pixel-font text-3xl font-bold">Cotizador de servicios</h2>
        <p className="mb-8 mt-2 max-w-3xl text-muted">
          Arma una cotización clara en minutos: líneas con cantidad y precio, descuento, impuesto opcional y condiciones. Descárgala para imprimir o guardar como PDF, o cópiala lista para enviar por WhatsApp.
        </p>
        <CotizadorServicios />
      </section>

      <section id="publicar" className="mt-20 scroll-mt-24">
        <h2 className="pixel-font text-2xl font-bold md:text-3xl">Cómo publicar lo que descargues</h2>
        <p className="mt-2 max-w-3xl text-muted">Las herramientas 1, 2 y 6 te dan un archivo HTML: una página completa en un solo archivo, sin servidor ni base de datos.</p>
        <ol className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            { t: "Pruébalo", d: "Abre el archivo con doble clic. Revisa textos, precios, enlaces y tu número de WhatsApp." },
            { t: "Súbelo gratis", d: "Usa GitHub Pages, Netlify o Vercel: arrastras el archivo y te dan un enlace público." },
            { t: "Compártelo", d: "Pon el enlace en tu bio, tus estados de WhatsApp y tus afiches." },
          ].map((x, i) => (
            <li key={x.t} className="px-card p-5">
              <span className="pixel-font text-3xl font-bold text-accent-2-ink">{i + 1}</span>
              <p className="mt-1 text-lg font-bold">{x.t}</p>
              <p className="mt-1 text-sm text-muted">{x.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-subtle">Todo lo que escribas en una página publicada será público, incluido tu WhatsApp. Si cambias algo, descarga el archivo de nuevo y reemplázalo.</p>
      </section>

      <Faq items={faq} />
      <CtaBand title="¿Falta algo para tu negocio?" text="Cuéntame qué necesitas: puedo adaptar una herramienta o construirte una a tu medida.">
        <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tus recursos gratis y necesito algo para mi negocio.")}`} target="_blank" rel="noopener noreferrer" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">Escríbeme por WhatsApp</a>
        <Link href="/servicios" className="px-btn">Ver servicios</Link>
      </CtaBand>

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
