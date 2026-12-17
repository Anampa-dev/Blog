export default function Faq({ items, title = "Preguntas frecuentes" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <>
      <h2 className="pixel-font mt-16 text-2xl font-bold md:text-3xl">{title}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {items.map((f) => (
          <details key={f.q} className="px-card group p-5">
            <summary className="cursor-pointer list-none font-bold marker:hidden">{f.q}<span className="float-right text-accent-2-ink transition-transform group-open:rotate-45" aria-hidden>+</span></summary>
            <p className="mt-3 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
