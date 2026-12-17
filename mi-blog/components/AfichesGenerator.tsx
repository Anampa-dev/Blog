"use client";
import Icon from "@/components/Icon";
import { useEffect, useMemo, useRef, useState } from "react";

type Tipo = "oferta" | "evento" | "lanzamiento" | "servicio";
type Tono = "cercano" | "formal" | "divertido";

const tipos: { id: Tipo; l: string }[] = [
  { id: "oferta", l: "Oferta o promoción" }, { id: "evento", l: "Evento" },
  { id: "lanzamiento", l: "Lanzamiento" }, { id: "servicio", l: "Servicio" },
];
const tonos: { id: Tono; l: string }[] = [{ id: "cercano", l: "Cercano" }, { id: "formal", l: "Formal" }, { id: "divertido", l: "Divertido" }];
const paletas = [
  { bg: "#5a3ae6", bg2: "#1d1950", fg: "#ffffff", ac: "#c8f031", acFg: "#12130d" },
  { bg: "#e11d48", bg2: "#7f1030", fg: "#ffffff", ac: "#ffd36e", acFg: "#12130d" },
  { bg: "#0f766e", bg2: "#052e2b", fg: "#ffffff", ac: "#c8f031", acFg: "#12130d" },
  { bg: "#fde68a", bg2: "#f59e0b", fg: "#1b1b24", ac: "#1b1b24", acFg: "#ffffff" },
  { bg: "#111827", bg2: "#000000", fg: "#ffffff", ac: "#25d366", acFg: "#ffffff" },
];
const formatos = [{ id: "cuadrado", l: "Cuadrado 1080×1080", w: 1080, h: 1080 }, { id: "vertical", l: "Vertical 1080×1350", w: 1080, h: 1350 }, { id: "historia", l: "Historia 1080×1920", w: 1080, h: 1920 }];

const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

function titulares(tipo: Tipo, tono: Tono, N: string, O: string): string[] {
  const o = cap(O);
  if (tono === "formal") {
    return {
      oferta: [`${N} le presenta: ${O}`, `${o} en ${N}`, `Una propuesta de ${N}: ${O}`, `${o}. Por tiempo limitado`, `Beneficio exclusivo: ${O}`, `${N}: ${O}`],
      evento: [`${N} le invita: ${O}`, `${o}. Confirme su asistencia`, `Le esperamos: ${O}`, `${o}. Cupos limitados`, `${N} presenta ${O}`, `Programe la fecha: ${O}`],
      lanzamiento: [`${N} presenta ${O}`, `Ya disponible: ${O}`, `Presentamos ${O}`, `${o}: una nueva propuesta`, `Conozca ${O}`, `${N} anuncia ${O}`],
      servicio: [`${o}, con respaldo profesional`, `${N}: ${O}`, `Confíe en ${N} para ${O}`, `${o}. Solicite información`, `Servicio de ${O}`, `${N} le ofrece ${O}`],
    }[tipo];
  }
  const d = tono === "divertido";
  const e = (s: string) => (d ? `${s} 🎉` : s);
  return {
    oferta: [e(`¡${o}!`), `Esto te va a encantar: ${O}`, e(`Aprovecha: ${O}`), `${N} te trae ${O}`, `Tu oportunidad: ${O}`, `${o}. ¡No te lo pierdas!`, e(`Hoy toca: ${O}`), `Corre, que se acaba: ${O}`],
    evento: [e(`Te esperamos: ${O}`), `${o}: ven a vivirlo`, e(`Guarda la fecha: ${O}`), `${N} presenta ${O}`, `${o}. Cupos limitados`, e(`Esto se viene: ${O}`), `¿Vienes? ${o}`, `Ven con tu gente: ${O}`],
    lanzamiento: [e(`¡Llegó ${O}!`), `Ya disponible: ${O}`, e(`Conoce ${O}`), `${N} presenta ${O}`, `Lo nuevo: ${O}`, e(`Descubre ${O}`), `Estrenamos ${O}`, `Por fin: ${O}`],
    servicio: [`${o}, sin complicaciones`, e(`${O} con ${N}`), `Confía en ${N} para ${O}`, `¿Necesitas ${O}? Aquí estamos`, e(`Hagámoslo: ${O}`), `${o}, hecho para ti`, `${N}: ${O} sin estrés`, `Deja ${O} en buenas manos`],
  }[tipo];
}
function apoyos(tipo: Tipo, N: string, D: string): string[] {
  const base = {
    oferta: ["Por tiempo limitado", "Hasta agotar stock", "Pregunta por disponibilidad"],
    evento: ["Cupos limitados", "Entrada libre previa inscripción", "Reserva tu lugar"],
    lanzamiento: ["Ya puedes pedirlo", "Disponible desde hoy", "Sé de los primeros en probarlo"],
    servicio: ["Atención personalizada", "Cotiza sin compromiso", "Trabajo garantizado"],
  }[tipo];
  return [...(D ? [D] : []), ...base, `Hecho con cariño por ${N}`];
}
function ctas(C: string): string[] {
  return [...(C ? [`Escríbenos al ${C}`] : []), "Escríbenos por WhatsApp", "Reserva ahora", "Pide el tuyo hoy", "Cotiza sin compromiso", "Visítanos"];
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(/\s+/); const lines: string[] = []; let cur = "";
  for (const w of words) { const t = cur ? `${cur} ${w}` : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function Choice({ items, sel, set, label }: { items: string[]; sel: number; set: (i: number) => void; label: string }) {
  return (
    <div>
      <p className="hud text-lg text-subtle">{label}</p>
      <ul className="mt-1 grid gap-2">
        {items.map((t, i) => (
          <li key={t + i}><button type="button" onClick={() => set(i)} aria-pressed={sel === i} className={`px-card w-full p-3 text-left text-sm ${sel === i ? "!bg-accent !text-on-accent" : ""}`}>{t}</button></li>
        ))}
      </ul>
    </div>
  );
}

export default function AfichesGenerator() {
  const [N, setN] = useState("Dulces Luna");
  const [O, setO] = useState("2x1 en tortas este sábado");
  const [D, setD] = useState("Solo sábado 20 de diciembre");
  const [C, setC] = useState("");
  const [tipo, setTipo] = useState<Tipo>("oferta");
  const [tono, setTono] = useState<Tono>("cercano");
  const [pal, setPal] = useState(0);
  const [fmt, setFmt] = useState(1);
  const [mix, setMix] = useState(0);
  const [ti, setTi] = useState(0); const [si, setSi] = useState(0); const [ci, setCi] = useState(0);
  const [copied, setCopied] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  const nombre = N.trim() || "Tu negocio"; const oferta = O.trim() || "tu oferta aquí";
  const T = useMemo(() => { const p = titulares(tipo, tono, nombre, oferta); const k = (mix * 3) % p.length; return [...p.slice(k), ...p.slice(0, k)].slice(0, 6); }, [tipo, tono, nombre, oferta, mix]);
  const S = useMemo(() => apoyos(tipo, nombre, D.trim()).slice(0, 4), [tipo, nombre, D]);
  const K = useMemo(() => ctas(C.trim()).slice(0, 4), [C]);
  const title = T[Math.min(ti, T.length - 1)]; const sub = S[Math.min(si, S.length - 1)]; const cta = K[Math.min(ci, K.length - 1)];
  const words = title.split(/\s+/).length;

  useEffect(() => {
    const cv = canvas.current; if (!cv) return; const ctx = cv.getContext("2d"); if (!ctx) return;
    const { w, h } = formatos[fmt]; const p = paletas[pal]; cv.width = w; cv.height = h;
    const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, p.bg); g.addColorStop(1, p.bg2); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 0.08; ctx.fillStyle = p.fg; for (let x = 0; x < w; x += 54) for (let y = 0; y < h; y += 54) ctx.fillRect(x, y, 6, 6); ctx.globalAlpha = 1;
    const m = 90; const font = "system-ui, 'Segoe UI', Roboto, sans-serif"; const maxW = w - m * 2;
    ctx.fillStyle = p.ac; ctx.font = `bold 44px ${font}`; ctx.textBaseline = "top"; ctx.fillText(nombre.toUpperCase(), m, m);
    ctx.fillRect(m, m + 62, 120, 8);
    let size = h > 1500 ? 150 : 130; let lines: string[] = [];
    for (; size > 60; size -= 6) { ctx.font = `800 ${size}px ${font}`; lines = wrap(ctx, title, maxW); if (lines.length <= 5 && lines.every((l) => ctx.measureText(l).width <= maxW)) break; }
    const lh = size * 1.08; const blockH = lines.length * lh; const midY = h * 0.5 - blockH / 2 - 20;
    ctx.fillStyle = p.fg; ctx.font = `800 ${size}px ${font}`; lines.forEach((l, i) => ctx.fillText(l, m, midY + i * lh));
    ctx.font = `500 52px ${font}`; ctx.fillStyle = p.fg; ctx.globalAlpha = 0.9; const sl = wrap(ctx, sub, maxW); sl.forEach((l, i) => ctx.fillText(l, m, midY + blockH + 36 + i * 64)); ctx.globalAlpha = 1;
    ctx.font = `bold 52px ${font}`; const cw = Math.min(ctx.measureText(cta).width + 90, maxW); const cy = h - m - 120;
    ctx.fillStyle = p.ac; roundRect(ctx, m, cy, cw, 110, 28); ctx.fill();
    ctx.fillStyle = p.acFg; ctx.textBaseline = "middle"; ctx.fillText(cta, m + 45, cy + 57, cw - 60);
  }, [title, sub, cta, nombre, pal, fmt]);

  function descargar() {
    canvas.current?.toBlob((b) => { if (!b) return; const url = URL.createObjectURL(b); Object.assign(document.createElement("a"), { href: url, download: "mi-afiche.png" }).click(); URL.revokeObjectURL(url); });
  }
  const prompt = `Necesito el texto de un afiche para ${nombre}. Es ${tipos.find((x) => x.id === tipo)!.l.toLowerCase()}: ${oferta}.${D.trim() ? ` Dato clave: ${D.trim()}.` : ""}\nDame: un titular de máximo 6 palabras, una línea de apoyo y la llamada a la acción. Tres opciones distintas. Tono: ${tono}. No inventes datos que no te di.`;
  async function copiar() { try { await navigator.clipboard.writeText(prompt); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* sin permiso */ } }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block"><span className="hud text-lg text-subtle">Tu negocio</span><input className="field" value={N} maxLength={40} onChange={(e) => setN(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Contacto (opcional)</span><input className="field" placeholder="999 999 999" value={C} maxLength={25} onChange={(e) => setC(e.target.value)} /></label>
        </div>
        <label className="block"><span className="hud text-lg text-subtle">¿Qué ofreces o anuncias?</span><input className="field" value={O} maxLength={70} onChange={(e) => { setO(e.target.value); setTi(0); }} /></label>
        <label className="block"><span className="hud text-lg text-subtle">Dato clave: fecha, precio o lugar (opcional)</span><input className="field" value={D} maxLength={60} onChange={(e) => setD(e.target.value)} /></label>
        <div>
          <p className="hud text-lg text-subtle">Tipo</p>
          <ul className="mt-1 flex flex-wrap gap-2">{tipos.map((x) => (<li key={x.id}><button type="button" onClick={() => { setTipo(x.id); setTi(0); setSi(0); }} aria-pressed={tipo === x.id} className={`chip !text-sm ${tipo === x.id ? "on" : ""}`}>{x.l}</button></li>))}</ul>
        </div>
        <div>
          <p className="hud text-lg text-subtle">Tono</p>
          <ul className="mt-1 flex flex-wrap gap-2">{tonos.map((x) => (<li key={x.id}><button type="button" onClick={() => { setTono(x.id); setTi(0); }} aria-pressed={tono === x.id} className={`chip !text-sm ${tono === x.id ? "on" : ""}`}>{x.l}</button></li>))}</ul>
        </div>
        <Choice items={T} sel={ti} set={setTi} label="Titular (elige uno)" />
        <button type="button" onClick={() => { setMix((m) => m + 1); setTi(0); }} className="px-btn !py-2 text-sm"><Icon name="shuffle" className="size-4" /> Mezclar otras opciones</button>
        {words > 6 && <p className="text-sm text-subtle"><Icon name="bulb" className="size-4" /> Este titular tiene {words} palabras. Los mejores suelen tener 6 o menos: prueba acortar tu oferta.</p>}
        <Choice items={S} sel={si} set={setSi} label="Línea de apoyo" />
        <Choice items={K} sel={ci} set={setCi} label="Llamada a la acción" />
      </div>

      <div className="mx-auto w-full max-w-md lg:sticky lg:top-24">
        <p className="hud mb-2 text-center text-lg text-subtle">Tu afiche en vivo</p>
        <canvas ref={canvas} role="img" aria-label={`Afiche: ${title}. ${sub}. ${cta}`} className="w-full rounded-2xl border-2 border-fg shadow-[6px_6px_0_var(--shadow)]" />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {paletas.map((p, i) => (<button key={i} type="button" onClick={() => setPal(i)} aria-label={`Paleta ${i + 1}`} aria-pressed={pal === i} className="size-8 rounded-full border-2 border-fg" style={{ background: `linear-gradient(135deg, ${p.bg}, ${p.bg2})`, outline: pal === i ? "3px solid var(--accent)" : "none", outlineOffset: 2 }} />))}
          <select value={fmt} onChange={(e) => setFmt(Number(e.target.value))} aria-label="Formato" className="field ml-auto !w-auto">{formatos.map((f, i) => (<option key={f.id} value={i}>{f.l}</option>))}</select>
        </div>
        <button type="button" onClick={descargar} className="px-btn primary mt-4 w-full">Descargar afiche (PNG) ↓</button>
        <details className="px-card mt-4 p-4">
          <summary className="cursor-pointer font-bold">¿Quieres más opciones con tu IA?</summary>
          <p className="mt-2 text-sm text-muted">Este generador usa fórmulas de redacción, no una IA. Copia este prompt y pégalo en tu asistente favorito para obtener textos más personalizados:</p>
          <pre className="mt-2 whitespace-pre-wrap rounded-lg border-2 border-line bg-surface-2 p-3 text-xs">{prompt}</pre>
          <button type="button" onClick={copiar} className="px-btn mt-2 !py-2 text-sm" aria-live="polite">{copied ? "¡Copiado! ✓" : "Copiar prompt"}</button>
        </details>
        <p className="mt-3 text-center text-sm text-subtle">Todo ocurre en tu navegador. Revisa ortografía y datos antes de publicar.</p>
      </div>
    </div>
  );
}
