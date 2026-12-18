import { profile } from "@/lib/profile";
export type { Project } from "@/lib/profile";

export const projects = profile.projects;

/** Proyecto del blog -> caso de estudio técnico en el portafolio (análisis, arquitectura y decisiones). */
export const casoTecnico: Record<string, string> = {
  almendra: "pasteleria-almendra",
  citaya: "citaya",
  swipelab: "swipelab-agente-android",
  nova: "nova-vendedor-ia",
  "ventas-retail": "analisis-ventas-retail",
};
