import VideoLibrary from "@/components/VideoLibrary";
import { getPublishedVideos } from "@/lib/videos";

export const metadata = {
  title: "Videos",
  description: "Mis videos personales.",
};

export default async function VideosPage() {
  const published = await getPublishedVideos();
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold tracking-tight">Videos</h1>
      <p className="mt-2 text-neutral-500">Mi espacio para subir y guardar videos personales.</p>
      <div className="mt-8">
        <VideoLibrary published={published} />
      </div>
    </section>
  );
}
