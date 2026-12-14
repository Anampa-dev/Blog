import Link from "next/link";
import { getCategory } from "@/lib/categories";
import { formatDate } from "@/lib/utils";

export default function PostCard({
  title, description, date, tags, slug, minutes, category,
}: {
  title: string; description?: string; date: string; tags: string[]; slug: string; minutes?: number; category?: string;
}) {
  const cat = getCategory(category);
  return (
    <article className="px-card hoverable relative flex h-full flex-col gap-3 p-5">
      {cat && (
        <p className="relative z-10 -mb-1">
          <Link href={`/blog/categoria/${cat.slug}`} className="chip on !text-xs">{cat.name}</Link>
        </p>
      )}
      <div className="hud flex items-center gap-2 text-lg text-subtle">
        <time dateTime={date}>{formatDate(date)}</time>
        {minutes ? <><span aria-hidden>·</span><span>{minutes} min</span></> : null}
      </div>
      <h3 className="pixel-font text-2xl font-bold leading-tight">
        <Link href={`/blog/${slug}`} className="after:absolute after:inset-0 after:content-[''] hover:underline decoration-accent decoration-4 underline-offset-4">
          {title}
        </Link>
      </h3>
      {description && <p className="text-muted">{description}</p>}
      <ul className="relative z-10 mt-auto flex flex-wrap gap-1.5 pt-1">
        {tags.map((t) => (
          <li key={t}><Link href={`/tags/${t}`} className="chip">#{t}</Link></li>
        ))}
      </ul>
    </article>
  );
}
