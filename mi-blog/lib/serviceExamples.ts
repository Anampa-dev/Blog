
const proy = (slug: string, label: string) => ({ href: `/proyectos#${slug}`, label });

/** Servicio -> proyectos reales del blog que lo demuestran. */
export const ejemploDeServicio: Record<string, { href: string; label: string }[]> = {
  "sitio-web": [proy("almendra", "Almendra"), proy("citaya", "Citaya")],
  "a-medida": [proy("nova", "Nova"), proy("ventas-retail", "Ventas retail")],
  asesoria: [proy("swipelab", "SwipeLab")],
  "tu-sitio-con-ia": [{ href: "/plantillas", label: "Plantillas" }],
};
