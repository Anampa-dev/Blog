import type { ReactNode } from "react";

export default function PageHeader({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-10">
      <p className="hud text-xl text-accent-2-ink">▸ {kicker}</p>
      <h1 className="pixel-font text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-lg text-muted">{children}</div>}
    </header>
  );
}
