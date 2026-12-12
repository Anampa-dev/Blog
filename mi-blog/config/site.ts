import { siteUrl } from "@/lib/siteUrl";
import { profile } from "@/lib/profile";

/** Datos del sitio. Los datos personales vienen de content/profile.json (fuente única). */
export const site = {
  name: profile.name,
  shortName: profile.shortName,
  title: profile.title,
  location: profile.location,
  description:
    "Blog de Gustavo Anampa: proyectos de software, análisis de datos y aprendizaje continuo, desde Lima.",
  siteUrl,
  cv: "/cv-gustavo.pdf",
  /** WhatsApp con código de país (Perú = 51), solo dígitos. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "51999042058",
  roles: profile.roles,
  skills: profile.skills,
  social: {
    twitter: "",
    github: profile.links.github,
    linkedin: profile.links.linkedin,
    youtube: profile.links.youtube,
    email: "",
  },
} as const;
