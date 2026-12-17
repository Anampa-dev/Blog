import type { ReactNode } from "react";

export default function CtaBand({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="px-card mt-16 flex flex-wrap items-center justify-between gap-6 p-8" style={{ background: "var(--accent)", color: "var(--on-accent)", boxShadow: "5px 5px 0 var(--shadow)" }}>
      <div>
        <h2 className="pixel-font text-2xl font-bold md:text-3xl">{title}</h2>
        <p className="mt-1 font-medium">{text}</p>
      </div>
      <div className="flex flex-wrap gap-3">{children}</div>
    </div>
  );
}
