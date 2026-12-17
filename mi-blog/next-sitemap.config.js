/* eslint-disable @typescript-eslint/no-require-imports -- archivo de configuración CommonJS que lee next-sitemap */
/** @type {import('next-sitemap').IConfig} */
const fs = require("node:fs");
const path = require("node:path");

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

// Fecha real de cada artículo (del frontmatter), para que lastmod no sea siempre "hoy".
const dir = path.join(process.cwd(), "content", "posts");
const fechas = {};
const borradores = new Set();
for (const f of fs.readdirSync(dir).filter((x) => /\.mdx?$/.test(x))) {
  const txt = fs.readFileSync(path.join(dir, f), "utf8");
  const slug = f.replace(/\.mdx?$/, "");
  const d = txt.match(/^date:\s*["']?([\d-]+)/m);
  if (d) fechas[slug] = new Date(d[1]).toISOString();
  if (/^draft:\s*true/m.test(txt)) borradores.add(slug);
}
const ultima = Object.values(fechas).sort().pop();

module.exports = {
  siteUrl,
  generateRobotsTxt: false,
  outDir: "public",
  exclude: ["/api/*", "/*/opengraph-image*", "/opengraph-image*", ...[...borradores].map((s) => `/blog/${s}`)],
  changefreq: "weekly",
  priority: 0.7,
  transform: async (config, p) => {
    const base = { loc: p, changefreq: config.changefreq, priority: config.priority, alternateRefs: config.alternateRefs ?? [] };
    if (p === "/") return { ...base, changefreq: "weekly", priority: 1.0, lastmod: ultima };
    const post = p.match(/^\/blog\/([^/]+)$/);
    if (post && post[1] !== "categoria") return { ...base, changefreq: "monthly", priority: 0.8, lastmod: fechas[post[1]] };
    if (p === "/blog") return { ...base, changefreq: "weekly", priority: 0.9, lastmod: ultima };
    if (p.startsWith("/blog/categoria/")) return { ...base, changefreq: "weekly", priority: 0.6, lastmod: ultima };
    if (p === "/tags" || p.startsWith("/tags/")) return { ...base, changefreq: "weekly", priority: 0.4, lastmod: ultima };
    if (["/servicios", "/recursos", "/empieza-aqui", "/plantillas", "/proyectos", "/newsletter", "/contacto"].includes(p)) return { ...base, changefreq: "monthly", priority: 0.8 };
    if (p === "/search") return null; // página de utilidad: no aporta en buscadores
    return { ...base, changefreq: "monthly", priority: 0.6 };
  },
};
