import { siteUrl } from "@/lib/siteUrl";

export const site = {
  name: "Wiliams Gustavo Anampa Ventura",
  shortName: "Gustavo",
  title: "Gestor / Desarrollador en Sistemas Informáticos",
  location: "Lima, Perú",
  description:
    "Blog de Gustavo Anampa: proyectos de software, análisis de datos y aprendizaje continuo, desde Lima.",
  siteUrl,
  cv: "/cv-gustavo.pdf",
  roles: [
    "construyo software que se usa de verdad",
    "analizo datos con SQL",
    "automatizo procesos que duelen",
    "cuento lo que aprendo",
  ],
  skills: [
    "Next.js", "TypeScript", "React", "SQL", "DuckDB", "Kotlin", "Jetpack Compose", "Android",
    "Tailwind CSS", "HTML · CSS · JS", "PHP · MySQL", "GitHub", "Vercel", "MDX",
  ],
  social: {
    twitter: "",
    github: "https://github.com/Anampa-dev",
    linkedin: "https://www.linkedin.com/in/gustavo-wiliams-anampa-ventura/",
    youtube: "https://www.youtube.com/@gustavoanampaventura4019",
    email: "",
  },
} as const;
