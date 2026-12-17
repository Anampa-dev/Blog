import data from "@/content/profile.json";

/**
 * Fuente única de tus datos públicos. Se edita en content/profile.json y de ahí salen:
 * inicio, "Acerca", proyectos, CV imprimible, datos estructurados para buscadores y /profile.json.
 * No pongas aquí datos privados (teléfono, DNI, dirección): todo lo de este archivo es público.
 */
export type TimelineEntry = {
  org: string; role: string; period: string; type: "trabajo" | "estudio";
  summary: string; takeaways?: string[]; points?: string[];
};

export type Project = {
  slug: string; title: string; tagline: string; description: string; stack: string[];
  live?: string; repo?: string; post?: string;
  links?: { label: string; href: string }[];
  palette: [string, string, string]; glyph: string; featured: boolean;
};

export type Service = {
  slug: string; title: string; audience: string; summary: string; cta: string;
  href?: string; glyph: string; palette: [string, string];
  detail?: { facts: string[]; includes: string[]; steps: string[]; price?: string; priceNote?: string };
};

export const profile = data as unknown as {
  tagline: string; headline: string;
  services: Service[];
  faq: { q: string; a: string }[];
  github: { user: string; exclude: string[] };
  name: string; shortName: string; title: string; location: string; summary: string; availability: string;
  roles: string[];
  links: { github: string; linkedin: string; youtube: string; portfolio: string };
  skills: string[];
  courses?: string[];
  pillars: { title: string; text: string }[];
  timeline: TimelineEntry[];
  projects: Project[];
};
