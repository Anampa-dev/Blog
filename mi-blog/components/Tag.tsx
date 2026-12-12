import Link from "next/link";

export default function Tag({ tag, count }: { tag: string; count?: number }) {
  return (
    <Link href={`/tags/${tag}`} className="chip !text-base !px-4 !py-1.5">
      #{tag}{typeof count === "number" ? <span className="hud text-lg text-subtle">×{count}</span> : null}
    </Link>
  );
}
