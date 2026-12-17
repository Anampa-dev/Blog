import Link from "next/link";
import Icon from "@/components/Icon";
import { categories } from "@/lib/categories";

export default function CategoryCards({ counts, active }: { counts: Record<string, number>; active?: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Categorías">
      {categories.map((c) => (
        <li key={c.slug}>
          <Link href={`/blog/categoria/${c.slug}`} aria-current={c.slug === active ? "page" : undefined} className={`px-card hoverable flex h-full items-start gap-3 p-4 ${c.slug === active ? "!bg-accent !text-on-accent" : ""}`}>
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border-2 border-fg bg-white text-[#12130d]"><Icon name={c.icon} className="size-5" /></span>
            <span className="min-w-0">
              <span className="pixel-font block text-lg font-bold leading-tight">{c.name}</span>
              <span className={`mt-0.5 block text-sm ${c.slug === active ? "" : "text-muted"}`}>{c.description}</span>
              <span className="hud mt-1 block text-base">{counts[c.slug] ?? 0} {(counts[c.slug] ?? 0) === 1 ? "artículo" : "artículos"}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
