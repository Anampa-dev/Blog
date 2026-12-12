/** Valores públicos de Giscus para Anampa-dev/Blog (no son secretos). */
export const giscus = {
  repo: process.env.NEXT_PUBLIC_GISCUS_REPO ?? "Anampa-dev/Blog",
  repoId: process.env.NEXT_PUBLIC_GISCUS_REPO_ID ?? "R_kgDOQJLe4w",
  category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY ?? "Announcements",
  categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID ?? "DIC_kwDOQJLe484DNRoV",
};

/** True solo si la app de Giscus está instalada en el repo; así nunca se muestra un cuadro roto. */
export async function giscusReady(): Promise<boolean> {
  try {
    const res = await fetch(`https://giscus.app/api/discussions/categories?repo=${giscus.repo}`, {
      next: { revalidate: 600 },
    });
    return res.ok;
  } catch {
    return false;
  }
}
