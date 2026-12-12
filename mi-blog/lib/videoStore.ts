// Biblioteca privada de videos guardada en el navegador (IndexedDB).
// Los archivos nunca salen de tu equipo.
export type StoredVideo = {
  id: string;
  title: string;
  description: string;
  createdAt: number;
  size: number;
  type: string;
  duration: number;
  thumb: string; // data URL
  blob: Blob;
};

const DB = "mi-blog-videos";
const STORE = "videos";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const req = fn(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function listVideos(): Promise<StoredVideo[]> {
  const all = await tx<StoredVideo[]>("readonly", (s) => s.getAll());
  return all.sort((a, b) => b.createdAt - a.createdAt);
}
export const saveVideo = (v: StoredVideo) => tx("readwrite", (s) => s.put(v));
export const deleteVideo = (id: string) => tx("readwrite", (s) => s.delete(id));

/** Lee duración y captura un fotograma como miniatura. */
export function inspectVideo(file: File): Promise<{ duration: number; thumb: string }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const v = document.createElement("video");
    v.preload = "metadata";
    v.muted = true;
    v.src = url;
    const done = (thumb: string) => {
      const duration = isFinite(v.duration) ? v.duration : 0;
      URL.revokeObjectURL(url);
      resolve({ duration, thumb });
    };
    v.onerror = () => done("");
    v.onloadedmetadata = () => {
      v.currentTime = Math.min(1, (v.duration || 1) / 4);
    };
    v.onseeked = () => {
      try {
        const c = document.createElement("canvas");
        const w = 480;
        c.width = w;
        c.height = Math.round((w * v.videoHeight) / (v.videoWidth || 1)) || 270;
        c.getContext("2d")!.drawImage(v, 0, 0, c.width, c.height);
        done(c.toDataURL("image/jpeg", 0.7));
      } catch {
        done("");
      }
    };
  });
}
