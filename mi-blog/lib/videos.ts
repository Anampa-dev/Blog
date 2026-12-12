import fs from "node:fs/promises";
import path from "node:path";

export type PublishedVideo = {
  title: string;
  description?: string;
  /** ID de YouTube (ej. dQw4w9WgXcQ) */
  youtube?: string;
  /** Ruta de un archivo en /public, ej. /videos/clip.mp4 */
  src?: string;
  poster?: string;
  /** Lista/tema para filtrar, ej. "Tutoriales" */
  category?: string;
};

export async function getPublishedVideos(): Promise<PublishedVideo[]> {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), "content", "videos.json"), "utf8");
    return JSON.parse(raw) as PublishedVideo[];
  } catch {
    return [];
  }
}
