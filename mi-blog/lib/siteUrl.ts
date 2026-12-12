/** URL pública: SITE_URL si existe; en Vercel, el dominio de producción; si no, localhost. */
export const siteUrl: string =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
