import { site } from "@/config/site";
import { profile } from "@/lib/profile";

export const dynamic = "force-static";

/** Perfil público en JSON: otros sitios (p. ej. el portafolio) pueden leerlo para no duplicar datos. */
export async function GET() {
  const body = { ...profile, source: `${site.siteUrl}/profile.json` };
  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
