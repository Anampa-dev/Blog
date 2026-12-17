import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Recursos gratis",
  description: "Plantillas y prompts gratis para armar tu sitio y tus afiches con IA.",
};

const aiPrompt = `Te pego una plantilla HTML de carta con pedidos por WhatsApp.
Reemplaza SOLO el bloque CONFIG con los datos de mi negocio:
- Nombre: [tu negocio]
- WhatsApp: [51 + tu número]
- Productos con nombre, detalle y precio: [tu lista]
- Color principal: [un color]
No cambies nada más del archivo. Devuélveme el archivo completo.`;

export default function RecursosPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <PageHeader kicker="Gratis" title="Recursos para armar tu sitio con IA">
        <p>Material listo para usar. Descárgalo, cámbiale los datos y publícalo.</p>
      </PageHeader>

      <article className="px-card p-6" id="carta-whatsapp">
        <p className="hud text-xl text-accent-2-ink">▸ Plantilla</p>
        <h2 className="pixel-font text-3xl font-bold">Carta web con pedidos por WhatsApp</h2>
        <p className="mt-2 text-muted">
          Un solo archivo, sin servidor ni mensualidad. Tus clientes eligen productos y cantidades, y el pedido te llega ordenado a tu WhatsApp. Es la base de la carta que hice para una pastelería de Lima.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href="/descargas/plantilla-carta-whatsapp.html" download className="px-btn primary">Descargar plantilla ↓</a>
          <a href="/descargas/plantilla-carta-whatsapp.html" target="_blank" rel="noopener noreferrer" className="px-btn">Ver cómo se ve ↗</a>
        </div>

        <h3 className="pixel-font mt-8 text-2xl font-bold">Cómo usarla en 4 pasos</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-muted">
          <li><strong className="text-fg">Descarga</strong> el archivo y ábrelo con doble clic para ver cómo queda.</li>
          <li><strong className="text-fg">Cambia el bloque CONFIG</strong>: nombre, tu número de WhatsApp (país + número, sin + ni espacios) y tus productos. Puedes hacerlo a mano con el Bloc de notas o con la IA (prompt abajo).</li>
          <li><strong className="text-fg">Prueba el pedido:</strong> agrega productos y pulsa «Pedir por WhatsApp»; debe abrir un mensaje con el resumen.</li>
          <li><strong className="text-fg">Publícala</strong> en un servicio gratuito de páginas estáticas (por ejemplo GitHub Pages, Netlify o Vercel) y comparte el enlace en tus redes.</li>
        </ol>

        <h3 className="pixel-font mt-8 text-2xl font-bold">Prompt para llenarla con IA</h3>
        <p className="mt-2 text-muted">Pega la plantilla en tu asistente favorito y escribe esto:</p>
        <pre className="mt-3 overflow-x-auto rounded-xl border-2 border-fg bg-surface-2 p-4 text-sm"><code>{aiPrompt}</code></pre>
        <p className="mt-3 text-sm text-subtle">Revisa siempre precios y número de WhatsApp antes de publicar.</p>
      </article>

      <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
        <div>
          <h2 className="pixel-font text-2xl font-bold">Recibe las próximas plantillas</h2>
          <p className="mt-2 text-muted">Cuando salga una nueva (página de negocio, pack de afiches) te aviso por correo.</p>
        </div>
        <NewsletterForm />
      </div>

      <p className="mt-10 text-muted">
        ¿Prefieres que la adapte yo a tu negocio? Mira las <Link href="/plantillas" className="font-bold underline underline-offset-4">plantillas</Link> o los <Link href="/servicios" className="font-bold underline underline-offset-4">servicios</Link>.
      </p>
    </section>
  );
}
