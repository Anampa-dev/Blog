export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  live?: string;
  repo: string;
  post?: string;
  /** Colores de la portada: [fondo A, fondo B, acento] */
  palette: [string, string, string];
  glyph: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "almendra",
    title: "Almendra",
    tagline: "Carta web con pedidos por WhatsApp",
    description:
      "Carta digital de una pastelería de Lima: el cliente arma su pedido con cantidades y fecha, y llega ordenado al WhatsApp del negocio. Sitio estático, sin servidor.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://anampa-dev.github.io/Bocaditos-ALMENDRA/",
    repo: "https://github.com/Anampa-dev/Bocaditos-ALMENDRA",
    post: "/blog/almendra-carta-web",
    palette: ["#ff8fb1", "#ffd36e", "#3a1230"],
    glyph: "🧁",
    featured: true,
  },
  {
    slug: "swipelab",
    title: "SwipeLab",
    tagline: "Agente Android que explica cada decisión",
    description:
      "Un AccessibilityService que lee la pantalla de otras apps, aplica tus filtros con reglas explicables y muestra el porqué en una capa flotante.",
    stack: ["Kotlin", "Jetpack Compose", "AccessibilityService"],
    repo: "https://github.com/Anampa-dev/SwipeLab",
    post: "/blog/swipelab-agente-android",
    palette: ["#5a3ae6", "#1d1950", "#c8f031"],
    glyph: "🤖",
    featured: true,
  },
  {
    slug: "ventas-retail",
    title: "Ventas retail con SQL",
    tagline: "¿De dónde vino el crecimiento?",
    description:
      "Más de un millón de líneas de factura modeladas en esquema estrella con DuckDB, y un tablero web que lee solo el resultado de las consultas.",
    stack: ["SQL", "DuckDB", "Next.js"],
    repo: "https://github.com/Anampa-dev/analisis-ventas-retail-sql",
    post: "/blog/analisis-ventas-retail-sql",
    palette: ["#0f766e", "#052e2b", "#9ae6b4"],
    glyph: "📊",
    featured: true,
  },
  {
    slug: "portafolio",
    title: "Portafolio jugable",
    tagline: "Del piso de tienda al software",
    description:
      "Mi historia contada como un juego: al hacer scroll caminas por una calle pixel de Lima y cada local es un nivel.",
    stack: ["Next.js", "TypeScript", "Pixel art en SVG"],
    live: "https://portafolio-beta-pink.vercel.app",
    repo: "https://github.com/Anampa-dev/portafolio",
    palette: ["#c8f031", "#7c62ff", "#12130d"],
    glyph: "🎮",
    featured: true,
  },
];
