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
  { bg: "#0ea5e9", bg2: "#0c4a6e", fg: "#ffffff", ac: "#ffe14d", acFg: "#12130d" },
  { bg: "#fdf2e9", bg2: "#f4d7c0", fg: "#3b1f14", ac: "#b4451f", acFg: "#ffffff" },
  { bg: "#ec4899", bg2: "#831843", fg: "#ffffff", ac: "#ffffff", acFg: "#831843" },
];
type Diseno = "clasico" | "centrado" | "franja";
const disenos: { id: Diseno; l: string }[] = [{ id: "clasico", l: "Clásico" }, { id: "centrado", l: "Centrado" }, { id: "franja", l: "Franja" }];
const formatos = [
  { id: "cuadrado", l: "Cuadrado 1080×1080 (post)", w: 1080, h: 1080 }, { id: "vertical", l: "Vertical 1080×1350 (post)", w: 1080, h: 1350 },
  { id: "historia", l: "Historia 1080×1920", w: 1080, h: 1920 }, { id: "horizontal", l: "Horizontal 1200×630 (enlaces, Facebook)", w: 1200, h: 630 },
  { id: "a4", l: "A4 para imprimir 1240×1754", w: 1240, h: 1754 },
];
const MAX_IMG = 8 * 1024 * 1024;
/** Carga una imagen elegida por la persona; no sale de su navegador. */
function cargarImagen(file: File | undefined, ok: (img: HTMLImageElement) => void, fail: (m: string) => void) {
  if (!file) return;
  if (!file.type.startsWith("image/")) { fail("Elige un archivo de imagen (JPG, PNG o WebP)."); return; }
  if (file.size > MAX_IMG) { fail("La imagen pesa más de 8 MB. Elige una más liviana."); return; }
  const url = URL.createObjectURL(file); const img = new Image();
  img.onload = () => { ok(img); URL.revokeObjectURL(url); };
  img.onerror = () => { fail("No se pudo leer esa imagen."); URL.revokeObjectURL(url); };
  img.src = url;
}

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
  const [diseno, setDiseno] = useState<Diseno>("clasico");
  const [foto, setFoto] = useState<HTMLImageElement | null>(null);
  const [logo, setLogo] = useState<HTMLImageElement | null>(null);
  const [sello, setSello] = useState(false);
  const [msgImg, setMsgImg] = useState("");
  const [myT, setMyT] = useState(""); const [myS, setMyS] = useState(""); const [myC, setMyC] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);

  const nombre = N.trim() || "Tu negocio"; const oferta = O.trim() || "tu oferta aquí";
  const T = useMemo(() => { const p = titulares(tipo, tono, nombre, oferta); const k = (mix * 3) % p.length; return [...p.slice(k), ...p.slice(0, k)].slice(0, 6); }, [tipo, tono, nombre, oferta, mix]);
  const S = useMemo(() => apoyos(tipo, nombre, sello ? "" : D.trim()).slice(0, 4), [tipo, nombre, D, sello]);
  const K = useMemo(() => ctas(C.trim()).slice(0, 4), [C]);
  const title = myT.trim() || T[Math.min(ti, T.length - 1)]; const sub = myS.trim() || S[Math.min(si, S.length - 1)]; const cta = myC.trim() || K[Math.min(ci, K.length - 1)];
  const selloTxt = D.trim();
  const words = title.split(/\s+/).length;

  useEffect(() => {
    const cv = canvas.current; if (!cv) return; const ctx = cv.getContext("2d"); if (!ctx) return;
    const { w, h } = formatos[fmt]; const p = paletas[pal]; cv.width = w; cv.height = h;
    const k = Math.min(w, h * 1.3) / 1080; const m = Math.round(Math.min(w, h) * 0.083);
    const font = "system-ui, 'Segoe UI', Roboto, sans-serif"; const maxW = w - m * 2;
    const centrado = diseno !== "clasico"; const ax = centrado ? w / 2 : m; const alto = h > w;
    const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, p.bg); g.addColorStop(1, p.bg2); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    if (foto) {
      const r = Math.max(w / foto.width, h / foto.height); const iw = foto.width * r, ih = foto.height * r;
      ctx.drawImage(foto, (w - iw) / 2, (h - ih) / 2, iw, ih);
      const ov = ctx.createLinearGradient(0, 0, 0, h); ov.addColorStop(0, p.bg2); ov.addColorStop(1, p.bg);
      ctx.globalAlpha = 0.78; ctx.fillStyle = ov; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1;
    } else {
      ctx.globalAlpha = 0.08; ctx.fillStyle = p.fg; for (let x = 0; x < w; x += 54 * k) for (let y = 0; y < h; y += 54 * k) ctx.fillRect(x, y, 6 * k, 6 * k); ctx.globalAlpha = 1;
    }
    ctx.textAlign = centrado ? "center" : "left"; ctx.textBaseline = "top";
    ctx.fillStyle = p.ac; ctx.font = `bold ${44 * k}px ${font}`; ctx.fillText(nombre.toUpperCase(), ax, m, maxW - (logo ? 300 * k : 0));
    ctx.fillRect(centrado ? w / 2 - 60 * k : m, m + 62 * k, 120 * k, 8 * k);
    if (logo) {
      const lr = Math.min((110 * k) / logo.height, (260 * k) / logo.width); const lw = logo.width * lr, lh = logo.height * lr;
      ctx.drawImage(logo, w - m - lw, m, lw, lh);
    }
    const maxLines = alto ? 5 : 3; let size = (h > 1500 ? 150 : 130) * k; let lines: string[] = [];
    const bandPad = diseno === "franja" ? 40 * k : 0; const textW = maxW - bandPad * 0;
    for (; size > 56 * k; size -= 6 * k) { ctx.font = `800 ${size}px ${font}`; lines = wrap(ctx, title, textW); if (lines.length <= maxLines && lines.every((l) => ctx.measureText(l).width <= textW)) break; }
    const lh = size * 1.08; const blockH = lines.length * lh; const midY = h * 0.5 - blockH / 2 - 20 * k;
    if (diseno === "franja") { ctx.fillStyle = p.ac; ctx.fillRect(0, midY - 44 * k, w, blockH + 88 * k); }
    ctx.fillStyle = diseno === "franja" ? p.acFg : p.fg; ctx.font = `800 ${size}px ${font}`; lines.forEach((l, i) => ctx.fillText(l, ax, midY + i * lh));
    const subY = midY + blockH + (diseno === "franja" ? 84 : 36) * k;
    ctx.font = `500 ${(alto ? 52 : 44) * k}px ${font}`; ctx.fillStyle = p.fg; ctx.globalAlpha = 0.92; wrap(ctx, sub, maxW).slice(0, 3).forEach((l, i) => ctx.fillText(l, ax, subY + i * 64 * k)); ctx.globalAlpha = 1;
    const R = 140 * k; const conSello = sello && !!selloTxt;
    ctx.font = `bold ${52 * k}px ${font}`; ctx.textAlign = "left";
    const cw = Math.min(ctx.measureText(cta).width + 90 * k, maxW - (conSello ? 2 * R + 30 * k : 0)); const ch = 110 * k; const cy = h - m - ch;
    const cx = centrado && !conSello ? (w - cw) / 2 : m;
    ctx.fillStyle = p.ac; roundRect(ctx, cx, cy, cw, ch, 28 * k); ctx.fill();
    ctx.fillStyle = p.acFg; ctx.textBaseline = "middle"; ctx.fillText(cta, cx + 45 * k, cy + ch / 2 + 3 * k, cw - 60 * k);
    if (conSello) {
      ctx.save(); ctx.translate(w - m - R, cy + ch / 2 - R * 0.2); ctx.rotate(-0.14);
      ctx.fillStyle = p.ac; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 6 * k; ctx.strokeStyle = p.acFg; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(0, 0, R - 14 * k, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = p.acFg; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      let fs = 46 * k; let sl: string[] = [];
      for (; fs > 20 * k; fs -= 2 * k) { ctx.font = `800 ${fs}px ${font}`; sl = wrap(ctx, selloTxt, R * 1.45); if (sl.length * fs * 1.1 <= R * 1.4) break; }
      sl.forEach((l, i) => ctx.fillText(l, 0, (i - (sl.length - 1) / 2) * fs * 1.1, R * 1.6)); ctx.restore();
    }
  }, [title, sub, cta, nombre, pal, fmt, diseno, foto, logo, sello, selloTxt]);

  function descargar(jpg = false) {
    const nom = (nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "mi") + "-afiche." + (jpg ? "jpg" : "png");
    canvas.current?.toBlob((b) => { if (!b) return; const url = URL.createObjectURL(b); Object.assign(document.createElement("a"), { href: url, download: nom }).click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }, jpg ? "image/jpeg" : "image/png", 0.92);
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
        <div>
          <p className="hud text-lg text-subtle">Diseño</p>
          <ul className="mt-1 flex flex-wrap gap-2">{disenos.map((x) => (<li key={x.id}><button type="button" onClick={() => setDiseno(x.id)} aria-pressed={diseno === x.id} className={`chip !text-sm ${diseno === x.id ? "on" : ""}`}>{x.l}</button></li>))}</ul>
        </div>
        <div className="space-y-2">
          <p className="hud text-lg text-subtle">Imágenes (opcional)</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="px-card p-3 text-sm">
              <label className="block"><span className="font-bold">Foto de fondo</span>
                <input type="file" accept="image/*" className="mt-1 block w-full text-xs" onChange={(e) => { setMsgImg(""); cargarImagen(e.target.files?.[0], setFoto, setMsgImg); e.target.value = ""; }} /></label>
              {foto && <button type="button" onClick={() => setFoto(null)} className="mt-1 text-xs font-bold underline underline-offset-4">Quitar foto</button>}
            </div>
            <div className="px-card p-3 text-sm">
              <label className="block"><span className="font-bold">Tu logo</span>
                <input type="file" accept="image/*" className="mt-1 block w-full text-xs" onChange={(e) => { setMsgImg(""); cargarImagen(e.target.files?.[0], setLogo, setMsgImg); e.target.value = ""; }} /></label>
              {logo && <button type="button" onClick={() => setLogo(null)} className="mt-1 text-xs font-bold underline underline-offset-4">Quitar logo</button>}
            </div>
          </div>
          {msgImg && <p role="alert" className="text-sm text-red-500">{msgImg}</p>}
          <p className="text-xs text-subtle">Las imágenes se quedan en tu navegador: no se suben a ningún servidor. Usa fotos tuyas o con permiso de uso.</p>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={sello} onChange={(e) => setSello(e.target.checked)} disabled={!selloTxt} /> Destacar el dato clave como sello{!selloTxt && " (escribe un dato clave arriba)"}</label>
        </div>
        <Choice items={T} sel={ti} set={(i) => { setTi(i); setMyT(""); }} label="Titular (elige uno)" />
        <button type="button" onClick={() => { setMix((m) => m + 1); setTi(0); }} className="px-btn !py-2 text-sm"><Icon name="shuffle" className="size-4" /> Mezclar otras opciones</button>
        {!myT.trim() && words > 6 && <p className="text-sm text-subtle"><Icon name="bulb" className="size-4" /> Este titular tiene {words} palabras. Los mejores suelen tener 6 o menos: prueba acortar tu oferta.</p>}
        <Choice items={S} sel={si} set={(i) => { setSi(i); setMyS(""); }} label="Línea de apoyo" />
        <Choice items={K} sel={ci} set={(i) => { setCi(i); setMyC(""); }} label="Llamada a la acción" />
        <details className="px-card p-4">
          <summary className="cursor-pointer font-bold">Escribir mi propio texto</summary>
          <p className="mt-2 text-sm text-muted">Si lo llenas, reemplaza la opción elegida. Déjalo vacío para volver a las sugerencias.</p>
          <div className="mt-2 space-y-2">
            <input className="field" aria-label="Mi titular" placeholder="Mi titular" value={myT} maxLength={70} onChange={(e) => setMyT(e.target.value)} />
            <input className="field" aria-label="Mi línea de apoyo" placeholder="Mi línea de apoyo" value={myS} maxLength={90} onChange={(e) => setMyS(e.target.value)} />
            <input className="field" aria-label="Mi llamada a la acción" placeholder="Mi llamada a la acción" value={myC} maxLength={40} onChange={(e) => setMyC(e.target.value)} />
          </div>
        </details>
      </div>

      <div className="mx-auto w-full max-w-md lg:sticky lg:top-24">
        <p className="hud mb-2 text-center text-lg text-subtle">Tu afiche en vivo</p>
        <canvas ref={canvas} role="img" aria-label={`Afiche: ${title}. ${sub}. ${cta}`} className="w-full rounded-2xl border-2 border-fg shadow-[6px_6px_0_var(--shadow)]" />
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {paletas.map((p, i) => (<button key={i} type="button" onClick={() => setPal(i)} aria-label={`Paleta ${i + 1}`} aria-pressed={pal === i} className="size-8 rounded-full border-2 border-fg" style={{ background: `linear-gradient(135deg, ${p.bg}, ${p.bg2})`, outline: pal === i ? "3px solid var(--accent)" : "none", outlineOffset: 2 }} />))}
          <select value={fmt} onChange={(e) => setFmt(Number(e.target.value))} aria-label="Formato" className="field ml-auto !w-auto">{formatos.map((f, i) => (<option key={f.id} value={i}>{f.l}</option>))}</select>
        </div>
        <div className="mt-4 grid grid-cols-[2fr_1fr] gap-2">
          <button type="button" onClick={() => descargar()} className="px-btn primary w-full">Descargar afiche (PNG) ↓</button>
          <button type="button" onClick={() => descargar(true)} className="px-btn w-full" title="Archivo más liviano, ideal para enviar por WhatsApp">JPG</button>
        </div>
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
