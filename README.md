# Blog de Gustavo

Blog, proyectos y sala de videos de **Gustavo Anampa** (Lima, Perú), con estilo de juego pixel.

**En vivo:** https://blog-chi-lovat-34.vercel.app · **Portafolio:** https://gustavoanampa-portafolio.vercel.app

Next.js (App Router) · TypeScript · Tailwind CSS v4 · MDX · Vercel

## Qué incluye

- **Blog** en MDX: etiquetas, búsqueda, tabla de contenido, código resaltado, RSS (`/feed.xml`) y sitemap.
- **Proyectos** y **CV imprimible** (`/cv`), generados desde una sola fuente de datos.
- **Videos** (`/videos`): espacio privado en el navegador (IndexedDB, nada sale del equipo) y videos publicados.
- **Contacto** con Web3Forms, y comentarios con Giscus (ambos opcionales).
- Cabeceras de seguridad (CSP, HSTS…), analítica sin cookies y revisión automática (CI) en cada cambio.

## Fuente única de datos

Tus datos públicos viven en [`mi-blog/content/profile.json`](mi-blog/content/profile.json). De ahí salen el inicio, "Acerca", los proyectos, el CV y `/profile.json`.
No pongas datos privados en ese archivo: todo es público.

## Contenido

| Qué | Dónde |
|---|---|
| Artículos | `mi-blog/content/posts/*.mdx` |
| Videos publicados | `mi-blog/content/videos.json` (ID de YouTube o archivo en `public/videos`) |
| Perfil, trayectoria, proyectos | `mi-blog/content/profile.json` |

## Desarrollo

```bash
cd mi-blog
npm install
npm run dev        # http://localhost:3000
npm run build      # build de producción (+ sitemap)
npm run typecheck && npm run lint
```

## Variables de entorno (opcionales)

Ver [`mi-blog/env.example`](mi-blog/env.example). En Vercel: Settings → Environment Variables, y luego Redeploy.

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Activa el formulario de contacto |
| `NEXT_PUBLIC_WHATSAPP` | Botón de WhatsApp (dígitos con código de país) |
| `NEXT_PUBLIC_GISCUS_*` | Comentarios en los artículos |
| `SITE_URL` | URL pública (en Vercel se detecta sola) |

## Despliegue

Vercel, con **Root Directory** `mi-blog`. Cada push a `main` publica automáticamente.
