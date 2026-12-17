import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.shortName} · Blog y proyectos`,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "browser",
    lang: "es-PE",
    background_color: "#0d0b24",
    theme_color: "#0d0b24",
  };
}
