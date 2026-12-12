import PageHeader from "@/components/PageHeader";
import VideoLibrary from "@/components/VideoLibrary";
import { getPublishedVideos } from "@/lib/videos";

export const metadata = { title: "Videos", description: "Mi sala de cine: videos personales y publicados." };

export default async function VideosPage() {
  const published = await getPublishedVideos();
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <PageHeader kicker="Sala de cine" title="Videos">
        <p>Un espacio para subir y guardar tus videos personales, y otro para los que quiero compartir con todos.</p>
      </PageHeader>
      <VideoLibrary published={published} />
    </section>
  );
}
