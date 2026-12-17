import Link from "next/link";
import HeroAvatar from "@/components/HeroAvatar";
import NotFoundSearch from "@/components/NotFoundSearch";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/mdx";

export const metadata = { title: "404 · Página no encontrada", robots: { index: false, follow: true } };

const atajos = [
  { h: "/empieza-aqui", t: "Empieza aquí", d: "Recorrido para empezar con la IA." },
  { h: "/recursos", t: "Recursos gratis", d: "Siete herramientas que funcionan al instante." },
  { h: "/servicios", t: "Servicios", d: "Cómo puedo ayudarte." },
  { h: "/contacto", t: "Contacto", d: "Escríbeme por WhatsApp." },
];

export default async function NotFound() {
  const posts = (await getAllPosts()).slice(0, 3);
  return (
    <section className="mx-auto max-w-5xl px-4 py-16">
      <div className="grid place-items-center gap-5 text-center">
        <HeroAvatar className="float-y w-28" />
        <p className="hud text-2xl text-accent-2-ink">GAME OVER · ERROR 404</p>
        <h1 className="pixel-font text-4xl font-bold tracking-tight sm:text-5xl">Este nivel no existe</h1>
        <p className="max-w-md text-lg text-muted">La página que buscas se movió o nunca estuvo aquí. Prueba buscándola, o vuelve al mapa.</p>
        <NotFoundSearch />
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="px-btn primary">▶ Volver al inicio</Link>
          <Link href="/blog" className="px-btn">Ir al blog</Link>
        </div>
      </div>

      <h2 className="pixel-font mt-14 text-2xl font-bold">Quizá buscabas esto</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {atajos.map((a) => (
          <li key={a.h}>
            <Link href={a.h} className="px-card hoverable block h-full p-4">
              <span className="pixel-font block text-lg font-bold">{a.t}</span>
              <span className="text-sm text-muted">{a.d}</span>
            </Link>
          </li>
        ))}
      </ul>

      {posts.length > 0 && (
        <>
          <h2 className="pixel-font mt-12 text-2xl font-bold">Lo último del blog</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            {posts.map((p) => <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} category={p.category} />)}
          </div>
        </>
      )}
    </section>
  );
}
