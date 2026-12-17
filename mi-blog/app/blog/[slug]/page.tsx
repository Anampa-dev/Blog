import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AuthorBox from "@/components/AuthorBox";
import CodeCopy from "@/components/CodeCopy";
import Comments from "@/components/Comments";
import NewsletterCard from "@/components/NewsletterCard";
import PostCard from "@/components/PostCard";
import ReadingProgress from "@/components/ReadingProgress";
import ShareButtons from "@/components/ShareButtons";
import { site } from "@/config/site";
import { giscusReady } from "@/lib/giscus";
import { getCategory } from "@/lib/categories";
import { practica } from "@/lib/practica";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  const description = post.description ?? "Publicación del blog";
  return {
    title: post.title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { title: post.title, description, type: "article", publishedTime: post.date, tags: post.tags, url: `/blog/${slug}` },
    twitter: { card: "summary_large_image", title: post.title, description },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return notFound();

  const all = await getAllPosts();
  const commentsOn = await giscusReady();
  const related = getRelatedPosts(all, post);
  const idx = all.findIndex((p) => p.slug === slug);
  const newer = idx > 0 ? all[idx - 1] : null;
  const older = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
  const url = `${site.siteUrl}/blog/${slug}`;

  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.siteUrl },
    mainEntityOfPage: url,
    keywords: post.tags.join(", "),
    inLanguage: "es",
    image: `${url}/opengraph-image`,
    publisher: { "@type": "Person", name: site.name },
  };
  const prac = post.category ? practica[post.category] : undefined;
  const waPost = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hola Gustavo, leí "${post.title}" y quisiera aplicarlo en mi caso.`)}`;

  return (
    <>
      <ReadingProgress />
      <CodeCopy />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article className="min-w-0 max-w-3xl">
          <nav aria-label="Migas de pan" className="hud text-lg text-subtle">
            <Link href="/" className="hover:underline">Inicio</Link> / <Link href="/blog" className="hover:underline">Blog</Link>
            {getCategory(post.category) && (<> / <Link href={`/blog/categoria/${post.category}`} className="hover:underline">{getCategory(post.category)!.name}</Link></>)}
          </nav>
          <header className="mt-3 space-y-4">
            <h1 className="pixel-font text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">{post.title}</h1>
            {post.description && <p className="text-xl text-muted">{post.description}</p>}
            <div className="hud flex flex-wrap items-center gap-x-3 text-xl text-subtle">
              <span>Gustavo Anampa Ventura</span><span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time><span aria-hidden>·</span>
              <span>{post.readingTimeMinutes} min de lectura</span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {post.tags.map((t) => (<li key={t}><Link href={`/tags/${t}`} className="chip">#{t}</Link></li>))}
            </ul>
          </header>
          {post.toc.length > 1 && (
            <details className="px-card mt-6 p-4 lg:hidden">
              <summary className="cursor-pointer font-bold">En este artículo</summary>
              <ul className="mt-2 space-y-1.5 text-sm">
                {post.toc.map((t) => (
                  <li key={t.id} className={t.level === 3 ? "pl-4" : ""}><a href={`#${t.id}`} className="font-semibold text-muted hover:underline">{t.text}</a></li>
                ))}
              </ul>
            </details>
          )}
          <hr className="my-8 border-t-2 border-dashed border-line" />
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />

          <div className="mt-12 border-t-2 border-dashed border-line pt-6">
            <ShareButtons title={post.title} url={url} />
          </div>

          {prac && (
            <Link href={prac.href} className="px-card hoverable mt-8 flex flex-wrap items-center justify-between gap-3 p-4">
              <span><span className="hud text-lg text-accent-2-ink">▸ Ponlo en práctica</span><span className="block font-bold">{prac.t}</span><span className="text-sm text-muted">{prac.d}</span></span>
              <span className="px-btn !py-2 text-sm">Ir →</span>
            </Link>
          )}
          <p className="mt-4 text-sm text-muted">¿Quieres aplicarlo a tu caso? <a href={waPost} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">Cuéntame por WhatsApp ↗</a></p>

          <AuthorBox />
          <NewsletterCard title="¿Te sirvió? Recibe más así" />

          <Comments ready={commentsOn} title={post.title} />

          {(newer || older) && (
            <nav aria-label="Más artículos" className="mt-12 grid gap-4 sm:grid-cols-2">
              {older ? (
                <Link href={`/blog/${older.slug}`} className="px-card p-4">
                  <span className="hud text-lg text-subtle">← ANTERIOR</span>
                  <span className="block font-bold">{older.title}</span>
                </Link>
              ) : <span />}
              {newer && (
                <Link href={`/blog/${newer.slug}`} className="px-card p-4 text-right">
                  <span className="hud text-lg text-subtle">SIGUIENTE →</span>
                  <span className="block font-bold">{newer.title}</span>
                </Link>
              )}
            </nav>
          )}

          {related.length > 0 && (
            <section className="mt-14" aria-label="Artículos relacionados">
              <h2 className="pixel-font text-2xl font-bold">Sigue leyendo</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {related.map((p) => (
                  <PostCard key={p.slug} title={p.title} description={p.description} date={p.date} tags={p.tags} slug={p.slug} minutes={p.readingTimeMinutes} category={p.category} />
                ))}
              </div>
            </section>
          )}
        </article>

        {post.toc.length > 1 && (
          <aside className="hidden lg:block">
            <nav aria-label="Contenido del artículo" className="sticky top-24 px-card p-5">
              <p className="hud text-xl text-accent-2-ink">EN ESTE ARTÍCULO</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {post.toc.map((t) => (
                  <li key={t.id} className={t.level === 3 ? "pl-4" : ""}>
                    <a href={`#${t.id}`} className="font-semibold text-muted hover:text-fg hover:underline">{t.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        )}
      </div>
    </>
  );
}
