import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import PageHeader from "@/components/PageHeader";
import VideoLibrary from "@/components/VideoLibrary";
import { profile } from "@/lib/profile";
import { getPublishedVideos } from "@/lib/videos";

export const metadata = {
  alternates: { canonical: "/videos" },
  title: "Videos",
  description: "Un espacio privado para guardar tus videos en tu navegador y otro con los videos que publico para todos.",
};

const como = [
  { i: "video", t: "Súbelos", d: "Arrastra tus videos o elígelos desde tu equipo. Puedes subir varios a la vez." },
  { i: "check", t: "Quedan privados", d: "Se guardan solo en tu navegador. No se envían a ningún servidor ni los ve nadie más." },
  { i: "globe", t: "Los públicos, aparte", d: "Abajo están los que publico para todos, con filtros por tema." },
];

const faq = [
  { q: "¿Dónde se guardan mis videos?", a: "En el almacenamiento de tu propio navegador, en este dispositivo. No pasan por mi servidor." },
  { q: "¿Los puedo ver desde otro dispositivo?", a: "No. Como son privados y locales, solo aparecen en el navegador donde los subiste. Usa Descargar si quieres llevarlos contigo." },
  { q: "¿Se pueden perder?", a: "Sí, si borras los datos del navegador o desinstalas la app. Si un video es importante, descárgalo y guarda una copia aparte." },
  { q: "¿Puedo subir videos de otras personas?", a: "Solo los tuyos o los que tengas permiso de guardar. Aquí no se publica nada: tus videos no salen de tu navegador." },
  { q: "¿Hay límite de tamaño?", a: "Lo define el espacio que tu navegador te permita usar. Si se llena, la página te avisa al guardar." },
];

export default async function VideosPage() {
  const published = await getPublishedVideos();
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      {published.some((v) => v.youtube) && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(published.filter((v) => v.youtube).map((v) => ({ "@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.description || v.title, thumbnailUrl: `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`, embedUrl: `https://www.youtube-nocookie.com/embed/${v.youtube}` }))) }} />
      )}
      <PageHeader kicker="Sala de cine" title="Videos">
        <p>Un espacio privado para guardar tus videos y otro con los que publico para todos.</p>
        <p className="mt-4 flex flex-wrap gap-3 text-base">
          <a href="#privado" className="px-btn primary !py-2 text-sm">Subir mis videos ↓</a>
          <a href={profile.links.youtube} target="_blank" rel="noopener noreferrer" className="px-btn !py-2 text-sm">Mi canal de YouTube ↗</a>
        </p>
      </PageHeader>

      <ul className="mb-12 grid gap-4 md:grid-cols-3">
        {como.map((c) => (
          <li key={c.t} className="px-card p-5">
            <span className="grid size-10 place-items-center rounded-lg border-2 border-fg bg-accent text-on-accent"><Icon name={c.i} className="size-5" /></span>
            <h2 className="pixel-font mt-3 text-xl font-bold">{c.t}</h2>
            <p className="mt-1 text-muted">{c.d}</p>
          </li>
        ))}
      </ul>

      <VideoLibrary published={published} />

      <Faq items={faq} />
      <CtaBand title="¿Quieres más contenido en video?" text="Sigue mi canal y recibe en tu correo lo que publico.">
        <a href={profile.links.youtube} target="_blank" rel="noopener noreferrer" className="px-btn !bg-[#12130d] !text-white !border-[#12130d]">Mi canal ↗</a>
        <a href="/newsletter" className="px-btn">Newsletter</a>
      </CtaBand>
    </section>
  );
}
