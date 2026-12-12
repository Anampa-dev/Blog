import type { ReactNode } from "react";

export default function SectionTitle({ kicker, title, action }: { kicker: string; title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="hud text-xl text-accent-2-ink">▸ {kicker}</p>
        <h2 className="pixel-font text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}
