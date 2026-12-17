"use client";
import { useState } from "react";

const temas = ["Asesoría 1:1", "Sitio web", "Proyecto a medida", "Colaborar o preguntar"];

/** Arma el mensaje y abre WhatsApp: no envía nada a ningún servidor. */
export default function WhatsAppForm({ whatsapp }: { whatsapp: string }) {
  const [tema, setTema] = useState(temas[0]);
  const [nombre, setNombre] = useState("");
  const [msg, setMsg] = useState("");
  const [copiado, setCopiado] = useState(false);

  const texto = [
    `Hola Gustavo, me llamo ${nombre.trim() || "…"}. Te escribo por: ${tema}.`,
    msg.trim() || "Quisiera conversar sobre mi caso.",
  ].join("\n");
  const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`;

  async function copiar() {
    try { await navigator.clipboard.writeText(texto); setCopiado(true); setTimeout(() => setCopiado(false), 1800); } catch { /* sin permiso */ }
  }

  return (
    <div id="escribir" className="px-card space-y-4 p-6 sm:p-8">
      <p className="pixel-font text-xl font-bold">Arma tu mensaje</p>
      <fieldset>
        <legend className="mb-2 text-sm font-bold">¿Sobre qué me escribes?</legend>
        <div className="flex flex-wrap gap-2">
          {temas.map((t) => <button key={t} type="button" aria-pressed={tema === t} onClick={() => setTema(t)} className={`chip !text-sm ${tema === t ? "on" : ""}`}>{t}</button>)}
        </div>
      </fieldset>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Tu nombre</span>
        <input className="field" value={nombre} maxLength={60} autoComplete="given-name" onChange={(e) => setNombre(e.target.value)} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Cuéntame tu caso</span>
        <textarea className="field resize-y" rows={5} maxLength={800} value={msg} placeholder="Qué haces, qué quieres lograr y si tienes fecha límite." onChange={(e) => setMsg(e.target.value)} />
      </label>
      <div>
        <p className="hud text-lg text-subtle">Así se enviará</p>
        <pre className="mt-1 whitespace-pre-wrap rounded-lg border-2 border-line bg-surface-2 p-3 text-sm">{texto}</pre>
      </div>
      <div className="flex flex-wrap gap-3">
        <a href={url} target="_blank" rel="noopener noreferrer" className="px-btn primary">Abrir en WhatsApp ↗</a>
        <button type="button" onClick={copiar} className="px-btn" aria-live="polite">{copiado ? "¡Copiado! ✓" : "Copiar mensaje"}</button>
      </div>
      <p className="text-xs text-subtle">Se abre WhatsApp con el mensaje listo; tú decides si lo envías. Lo que escribes aquí no se guarda.</p>
    </div>
  );
}
