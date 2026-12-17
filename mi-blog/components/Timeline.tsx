import { profile } from "@/lib/profile";

export default function Timeline() {
  return (
    <ol className="relative space-y-6 border-l-[3px] border-dashed border-line pl-6">
      {profile.timeline.map((t) => (
        <li key={t.org} className="relative">
          <span
            className={`absolute -left-[34px] top-5 size-4 rounded-sm border-2 border-fg ${t.type === "trabajo" ? "bg-accent" : "bg-accent-2"}`}
            aria-hidden
          />
          <div className="px-card p-5">
            <p className="hud text-lg text-subtle">
              {t.type === "trabajo" ? "EXPERIENCIA" : "FORMACIÓN"} · {t.period}
            </p>
            <h3 className="pixel-font text-2xl font-bold leading-tight">{t.role}</h3>
            <p className="font-semibold text-accent-2-ink">{t.org}</p>
            {t.summary && <p className="mt-2 text-muted">{t.summary}</p>}
            {t.points && t.points.length > 0 && (
              <ul className="mt-3 list-[square] space-y-1 pl-5 text-sm text-muted marker:text-accent-2-ink">
                {t.points.map((k) => (<li key={k}>{k}</li>))}
              </ul>
            )}
            {t.takeaways && t.takeaways.length > 0 && (
              <div className="mt-3 rounded-lg border-2 border-dashed border-line p-3">
                <p className="hud text-base text-subtle">LO QUE ME LLEVÉ</p>
                <ul className="mt-1 list-[square] space-y-1 pl-5 text-sm text-muted marker:text-accent-2-ink">
                  {t.takeaways.map((k) => (<li key={k}>{k}</li>))}
                </ul>
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
