import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import Search from "@/components/Search";
import { getCategory } from "@/lib/categories";
import { getAllPosts, getTagCounts } from "@/lib/mdx";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";
import type { PageItem } from "@/components/Search";

export const metadata = {
  alternates: { canonical: "/search" },
  title: "Buscar",
  description: "Busca entre todos los artículos por título, tema o etiqueta.",
};

const herramientas: PageItem[] = [
  { title: "Constructor de carta con pedidos por WhatsApp", description: "Arma tu carta y descarga el archivo listo para publicar.", href: "/recursos#constructor", kind: "Herramienta gratis" },
  { title: "Página web para tu negocio", description: "Una página de negocio con botón de WhatsApp.", href: "/recursos#pagina-negocio", kind: "Herramienta gratis" },
  { title: "Generador de textos y afiches", description: "Titulares y afiches descargables en PNG o JPG.", href: "/recursos#afiches", kind: "Herramienta gratis" },
  { title: "Biblioteca de prompts", description: "Prompts listos para copiar y completar.", href: "/recursos#prompts", kind: "Herramienta gratis" },
  { title: "Calendario de contenido", description: "Un mes de publicaciones para tus redes.", href: "/recursos#calendario", kind: "Herramienta gratis" },
  { title: "Portafolio con estilo propio", description: "Tu portafolio en estilo videojuego retro.", href: "/recursos#portafolio", kind: "Herramienta gratis" },
  { title: "Cotizador de servicios", description: "Cotizaciones para imprimir o enviar por WhatsApp.", href: "/recursos#cotizador", kind: "Herramienta gratis" },
  { title: "Empieza aquí", description: "Recorrido paso a paso para empezar con la IA.", href: "/empieza-aqui", kind: "Página" },
  { title: "Plantillas con IA", description: "Plantillas listas para personalizar.", href: "/plantillas", kind: "Página" },
  { title: "Newsletter", description: "Un correo a la semana con ideas y prompts.", href: "/newsletter", kind: "Página" },
  { title: "Videos", description: "Tu espacio privado de videos y los que publico.", href: "/videos", kind: "Página" },
  { title: "Contacto", description: "Escríbeme por WhatsApp.", href: "/contacto", kind: "Página" },
  { title: "Sobre mí", description: "Trayectoria, formación y herramientas.", href: "/about", kind: "Página" },
];

export default async function SearchPage() {
  const posts = await getAllPosts();
  const items = posts.map((p) => ({
    title: p.title,
    description: p.description,
    tags: p.tags,
    slug: p.slug,
    category: p.category,
    categoryName: getCategory(p.category)?.name,
    date: p.date,
  }));
  const suggestions = Object.entries(await getTagCounts())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([t]) => t);
  const pages: PageItem[] = [
    ...herramientas,
    ...profile.services.map((s) => ({ title: s.title, description: s.summary, href: `/servicios#${s.slug}`, kind: "Servicio" })),
    ...projects.map((p) => ({ title: p.title, description: p.tagline, href: "/proyectos", kind: "Proyecto" })),
  ];
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <PageHeader kicker="Encuentra algo" title="Buscar">
        <p>Entre {posts.length} artículos, además de las herramientas, servicios y proyectos. Escribe un tema, una herramienta o una duda.</p>
      </PageHeader>
      <Suspense fallback={null}><Search items={items} pages={pages} suggestions={suggestions} /></Suspense>
    </section>
  );
}
