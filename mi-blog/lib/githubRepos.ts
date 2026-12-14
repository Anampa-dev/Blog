import { profile } from "@/lib/profile";

export type GhRepo = { name: string; url: string; description: string | null; language: string | null; pushedAt: string; stars: number };

/**
 * Repos públicos de tu GitHub que aún no están en tu lista curada: aparecen solos al subirlos.
 * Se refresca cada hora. Excluye forks y los nombres de profile.github.exclude.
 */
export async function getOtherRepos(): Promise<GhRepo[]> {
  const known = new Set(
    profile.projects.map((p) => p.repo?.split("github.com/")[1]?.toLowerCase()).filter(Boolean) as string[]
  );
  const skip = new Set(profile.github.exclude.map((n) => n.toLowerCase()));
  try {
    const res = await fetch(`https://api.github.com/users/${profile.github.user}/repos?sort=pushed&per_page=50&type=owner`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "blog-gustavo" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const list = (await res.json()) as {
      name: string; full_name: string; html_url: string; description: string | null; language: string | null;
      pushed_at: string; stargazers_count: number; fork: boolean; private: boolean; archived: boolean;
    }[];
    return list
      .filter((r) => !r.fork && !r.private && !r.archived && !known.has(r.full_name.toLowerCase()) && !skip.has(r.name.toLowerCase()))
      .map((r) => ({ name: r.name, url: r.html_url, description: r.description, language: r.language, pushedAt: r.pushed_at, stars: r.stargazers_count }));
  } catch {
    return [];
  }
}
