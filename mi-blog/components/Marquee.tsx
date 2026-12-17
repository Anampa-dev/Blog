import Icon from "@/components/Icon";
export default function Marquee({ items }: { items: readonly string[] }) {
  const row = (
    <ul className="flex shrink-0 items-center gap-4 pr-4" aria-hidden>
      {items.map((s, i) => (
        <li key={i} className="flex items-center gap-4">
          <span className="pixel-font whitespace-nowrap text-2xl font-bold">{s}</span>
          <Icon name="spark" className="size-5 text-accent-2-ink" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden border-y-2 border-fg bg-accent py-3 text-on-accent" role="presentation">
      <p className="sr-only">Tecnologías: {items.join(", ")}</p>
      <div className="marquee-track">{row}{row}</div>
    </div>
  );
}
