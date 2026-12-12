import type { Project } from "@/lib/profile";

export type RepoMeta = { pushedAt: string; language: string | null; stars: number };

/**
 * Datos vivos de GitHub (último push, lenguaje, estrellas) para cada proyecto con repo público.
 * Se actualizan solos (cada hora). Si GitHub no responde, simplemente no se muestran.
 */
export async function getRepoMeta(projects: Project[]): Promise<Record<string, RepoMeta>> {
  const out: Record<string, RepoMeta> = {};
  await Promise.all(
    projects.map(async (p) => {
      const m = p.repo?.match(/github\.com\/([^/]+\/[^/]+?)\/?$/);
      if (!m) return;
      try {
        const res = await fetch(`https://api.github.com/repos/${m[1]}`, {
          headers: { Accept: "application/vnd.github+json", "User-Agent": "blog-gustavo" },
          next: { revalidate: 3600 },
        });
        if (!res.ok) return;
        const j = (await res.json()) as { pushed_at: string; language: string | null; stargazers_count: number };
        out[p.slug] = { pushedAt: j.pushed_at, language: j.language, stars: j.stargazers_count };
      } catch {
        /* sin datos: la tarjeta se muestra igual */
      }
    })
  );
  return out;
}
