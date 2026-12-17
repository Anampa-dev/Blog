"use client";
import { useState } from "react";

/** Texto listo para copiar con un clic. */
export default function CopyBox({ text, label = "Copiar" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  async function copy() {
    try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1800); } catch { /* sin permiso: se puede seleccionar a mano */ }
  }
  return (
    <div>
      <pre className="whitespace-pre-wrap rounded-lg border-2 border-line bg-surface-2 p-4 text-sm">{text}</pre>
      <button type="button" onClick={copy} className="px-btn mt-3 !py-2 text-sm" aria-live="polite">{ok ? "¡Copiado! ✓" : label}</button>
    </div>
  );
}
