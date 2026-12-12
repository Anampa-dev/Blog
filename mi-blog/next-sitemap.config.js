/** @type {import('next-sitemap').IConfig} */
const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

module.exports = {
  siteUrl,
  generateRobotsTxt: false,
  outDir: "public",
  exclude: ["/api/*", "/*/opengraph-image*", "/opengraph-image*"],
  changefreq: "weekly",
  priority: 0.7,
};
