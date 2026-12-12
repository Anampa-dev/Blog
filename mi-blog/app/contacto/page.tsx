import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { site } from "@/config/site";

export const metadata = {
  title: "Contacto",
  description: "Escríbeme para colaborar en desarrollo web, análisis de datos o automatización.",
};

export default function ContactoPage() {
  const hasForm = Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_KEY);
  const whatsapp = site.whatsapp;
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader kicker="¿Continuamos la partida?" title="Contacto">
        <p>Cuéntame qué se traba en tu operación o qué producto quieres construir.</p>
      </PageHeader>

      {hasForm ? (
        <ContactForm />
      ) : (
        <div className="px-card p-7">
          <p className="text-lg text-muted">La forma más rápida de escribirme es por LinkedIn. Respondo personalmente.</p>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className={`px-btn ${hasForm ? "" : "primary"}`}>LinkedIn ↗</a>
        {whatsapp && (
          <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hola Gustavo, vi tu blog y quiero conversar.")}`} target="_blank" rel="noopener noreferrer" className="px-btn primary">Escríbeme por WhatsApp ↗</a>
        )}
        <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="px-btn">GitHub ↗</a>
        <a href={site.cv} download className="px-btn">Descargar CV ↓</a>
      </div>
    </section>
  );
}
