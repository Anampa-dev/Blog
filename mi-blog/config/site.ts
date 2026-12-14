import { siteUrl } from "@/lib/siteUrl";
import { profile } from "@/lib/profile";

/** Datos del sitio. Los datos personales vienen de content/profile.json (fuente única). */
export const site = {
  name: profile.name,
  shortName: profile.shortName,
  title: profile.title,
  location: profile.location,
  tagline: profile.tagline,
  description:
    "IA y tecnología en simple, por Gustavo Anampa (Lima): newsletter, blog, asesorías, sitios web y software a medida para personas y negocios.",
  /** Usuario de Buttondown (gratis) para el newsletter. Vacío = el formulario deriva a WhatsApp. */
  newsletterUser: process.env.NEXT_PUBLIC_BUTTONDOWN_USER ?? "anampa_ventura",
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
