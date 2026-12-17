"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

export type Step = { lvl: string; t: string; d: string; href: string; minutes?: number; goals: string[] };
const KEY = "empieza-aqui-hecho";
const goalsList = [
  { id: "todos", label: "Todo el recorrido" },
  { id: "trabajo", label: "Usarla en mi trabajo" },
  { id: "negocio", label: "Para mi negocio" },
  { id: "estudio", label: "Para estudiar" },
];

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb); window.addEventListener("ea-change", cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener("ea-change", cb); };
}
const snap = () => { try { return localStorage.getItem(KEY) ?? "[]"; } catch { return "[]"; } };

export default function StartPath({ steps }: { steps: Step[] }) {
  const [goal, setGoal] = useState("todos");
  const raw = useSyncExternalStore(subscribe, snap, () => "[]");
  const done: string[] = JSON.parse(raw);
  const shown = steps.filter((s) => goal === "todos" || s.goals.includes(goal));
  const count = shown.filter((s) => done.includes(s.href)).length;
  const pct = shown.length ? Math.round((count / shown.length) * 100) : 0;

  function toggle(href: string) {
    const next = done.includes(href) ? done.filter((h) => h !== href) : [...done, href];
    try { localStorage.setItem(KEY, JSON.stringify(next)); window.dispatchEvent(new Event("ea-change")); } catch { /* sin almacenamiento */ }
  }

  return (
    <div>
      <p className="hud text-xl text-accent-2-ink">▸ ¿Qué quieres lograr?</p>
      <ul className="mt-2 flex flex-wrap gap-2" aria-label="Objetivo">
        {goalsList.map((g) => (
          <li key={g.id}><button type="button" onClick={() => setGoal(g.id)} aria-pressed={goal === g.id} className={`chip !text-sm ${goal === g.id ? "on" : ""}`}>{g.label}</button></li>
        ))}
      </ul>

      <div className="px-card mt-6 p-4" role="status">
        <div className="flex items-center justify-between">
          <span className="hud text-xl">{pct === 100 ? "¡Nivel completado! 🎉" : "Tu progreso"}</span>
          <span className="hud text-xl">{count}/{shown.length}</span>
        </div>
        <div className="mt-2 h-4 overflow-hidden rounded-full border-2 border-fg bg-surface-2" aria-hidden>
          <div className="h-full bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-sm text-subtle">Se guarda en este navegador; nadie más lo ve.</p>
      </div>

      <ol className="mt-6 space-y-4">
        {shown.map((s, i) => {
          const ok = done.includes(s.href);
          return (
            <li key={s.href} className="px-card flex flex-wrap items-center gap-4 p-5" style={ok ? { opacity: 0.75 } : undefined}>
              <button type="button" onClick={() => toggle(s.href)} aria-pressed={ok} aria-label={ok ? "Marcar como pendiente" : "Marcar como hecho"} className="grid size-10 shrink-0 place-items-center rounded-lg border-2 border-fg text-xl" style={{ background: ok ? "var(--accent)" : "transparent", color: ok ? "var(--on-accent)" : "inherit" }}>{ok ? "✓" : i + 1}</button>
              <Link href={s.href} className="min-w-0 flex-1 hover:underline">
                <span className="hud block text-lg text-subtle">{s.lvl}{s.minutes ? ` · ${s.minutes} min de lectura` : ""}</span>
                <span className="pixel-font block text-xl font-bold leading-tight">{s.t}</span>
                <span className="text-muted">{s.d}</span>
              </Link>
              <Link href={s.href} className="px-btn !py-2 text-sm">Leer →</Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
