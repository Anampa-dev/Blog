"use client";
import Icon from "@/components/Icon";
import { useMemo, useState } from "react";

type Pilar = "educar" | "mostrar" | "vender" | "prueba" | "comunidad";
type Objetivo = "ventas" | "visibilidad" | "comunidad";
type Plataforma = "instagram" | "tiktok" | "facebook" | "estado";
type Tipo = "video" | "carrusel" | "foto" | "historia";
type Tono = "cercano" | "formal";

const pilares: Record<Pilar, { l: string; emoji: string; color: string }> = {
  educar: { l: "Educar", emoji: "bulb", color: "#5a3ae6" },
  mostrar: { l: "Mostrar", emoji: "video", color: "#0f766e" },
  vender: { l: "Vender", emoji: "cart", color: "#e11d48" },
  prueba: { l: "Prueba social", emoji: "star", color: "#b45309" },
  comunidad: { l: "Comunidad", emoji: "chat", color: "#1d4ed8" },
};

const objetivos: { id: Objetivo; l: string; patron: Pilar[] }[] = [
  { id: "ventas", l: "Vender más", patron: ["vender", "educar", "prueba", "vender", "mostrar", "comunidad", "vender"] },
  { id: "visibilidad", l: "Que me conozcan", patron: ["educar", "mostrar", "comunidad", "educar", "prueba", "mostrar", "vender"] },
  { id: "comunidad", l: "Crear comunidad", patron: ["comunidad", "mostrar", "educar", "comunidad", "prueba", "mostrar", "vender"] },
];

const plataformas: { id: Plataforma; l: string; formatos: Record<Tipo, string> }[] = [
  { id: "instagram", l: "Instagram", formatos: { video: "Reel", carrusel: "Carrusel", foto: "Foto", historia: "Historia" } },
  { id: "tiktok", l: "TikTok", formatos: { video: "Video", carrusel: "Fotos con música", foto: "Foto con música", historia: "Video corto" } },
  { id: "facebook", l: "Facebook", formatos: { video: "Video", carrusel: "Álbum", foto: "Foto", historia: "Historia" } },
  { id: "estado", l: "Estado de WhatsApp", formatos: { video: "Video corto", carrusel: "Varios estados", foto: "Foto", historia: "Estado" } },
];

type Idea = { t: Tipo; h: string; c: string };
// {N} = negocio, {O} = lo que ofreces, {P} = a quién le sirves
const ideas: Record<Pilar, Idea[]> = {
  educar: [
    { t: "carrusel", h: "3 errores al elegir {O}", c: "Los 3 errores más comunes al elegir {O} y cómo evitarlos." },
    { t: "video", h: "Mito vs. realidad sobre {O}", c: "Se dice mucho sobre {O}, pero no todo es cierto. Te cuento qué sí y qué no." },
    { t: "carrusel", h: "Checklist antes de contratar o comprar {O}", c: "Guarda esta lista: lo que conviene revisar antes de decidirte por {O}." },
    { t: "video", h: "Respondo la pregunta que más me hacen sobre {O}", c: "La duda que más me llega sobre {O}, respondida en menos de un minuto." },
    { t: "foto", h: "Un consejo rápido para {P}", c: "Un consejo simple que le sirve a {P} y que casi nadie aplica." },
  ],
  mostrar: [
    { t: "video", h: "Así se hace {O} (detrás de cámaras)", c: "Un vistazo a cómo trabajamos {O} en {N}. Lo que casi nunca se ve." },
    { t: "foto", h: "Conoce a quien está detrás de {N}", c: "Soy quien está detrás de {N}. Te cuento por qué empecé y qué me motiva." },
    { t: "historia", h: "Un día en {N}, en 5 historias", c: "Así es un día normal en {N}, desde la mañana hasta el cierre." },
    { t: "foto", h: "Nuestro espacio o herramientas de trabajo", c: "Mira con qué y dónde trabajamos {O}. Cada detalle cuenta." },
    { t: "video", h: "Lo que aprendí este mes con {N}", c: "Una lección real de este mes. Se aprende más de lo que sale mal." },
  ],
  vender: [
    { t: "foto", h: "Esta semana en {N}: {O}", c: "Esta semana destacamos {O}. Disponibilidad limitada." },
    { t: "carrusel", h: "Cómo pedir o reservar en 3 pasos", c: "Pedir {O} en {N} es fácil: 1) escríbenos, 2) elige, 3) confirma." },
    { t: "historia", h: "Últimos cupos o unidades disponibles", c: "Quedan pocos espacios para {O} esta semana. Escríbenos antes de que se agoten." },
    { t: "foto", h: "Combo o paquete especial de {O}", c: "Armamos un paquete de {O} pensado para {P}. Pregunta por el detalle." },
    { t: "video", h: "Por qué elegir {N} para {O}", c: "Tres razones para elegir {N} cuando buscas {O}." },
  ],
  prueba: [
    { t: "foto", h: "Mensaje de un cliente satisfecho (con su permiso)", c: "Gracias por confiar en {N}. Compartimos este mensaje con su autorización." },
    { t: "carrusel", h: "Antes y después con {O}", c: "El antes y el después de un trabajo reciente de {O}." },
    { t: "video", h: "Entrega de un pedido o proyecto", c: "Así fue la entrega de un trabajo reciente de {O}. Ver la cara del cliente no tiene precio." },
    { t: "historia", h: "Reseñas de la semana", c: "Lo que dijeron esta semana quienes probaron {O}. Gracias por cada palabra." },
  ],
  comunidad: [
    { t: "historia", h: "Encuesta: ¿qué prefieres?", c: "Ayúdame a decidir: ¿qué te gustaría ver más en {N}? Vota en la historia." },
    { t: "historia", h: "Pregúntame lo que quieras sobre {O}", c: "Abro la caja de preguntas sobre {O}. Respondo todas esta semana." },
    { t: "foto", h: "Pregunta abierta para {P}", c: "Cuéntame en los comentarios: ¿cuál es tu mayor reto con {O}?" },
    { t: "video", h: "Reto o tendencia de la semana, a tu manera", c: "Sumo mi versión de la tendencia del momento, con el sello de {N}." },
    { t: "foto", h: "Gracias por una semana más", c: "Cerramos la semana agradeciendo a quienes nos siguen y escriben. Esto es por y para ustedes." },
  ],
};

const aperturas: Record<Tono, string[]> = {
  cercano: ["", "¿Sabías esto? ", "Ojo: ", "Para guardar. "],
  formal: ["", "Información útil: ", "Le compartimos: ", "Recomendación: "],
};
const cierres = (tono: Tono, C: string) => {
  const via = C ? `Escríbenos al ${C}` : "Escríbenos por mensaje directo";
  return tono === "formal"
    ? [`${via} para más información.`, "Solicite su cotización sin compromiso.", `${via} para coordinar.`]
    : [`${via} 💬`, "Guárdalo y compártelo con alguien que lo necesite.", "Cuéntame en comentarios qué opinas.", `${via} y lo vemos.`];
};

const rellenar = (s: string, N: string, O: string, P: string) => s.replaceAll("{N}", N).replaceAll("{O}", O).replaceAll("{P}", P);

const sinTildes = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const PARES = new Set(["para", "con", "sin", "de", "del", "la", "las", "los", "el", "y", "en", "por", "que", "una", "uno", "sus", "tus", "tu", "mi"]);
/** Etiquetas sugeridas a partir del negocio y lo que ofrece. Son un punto de partida: se editan. */
function hashtags(N: string, O: string): string {
  const limpia = (t: string) => sinTildes(t.toLowerCase()).replace(/[^a-z0-9]/g, "");
  const palabras = O.split(/\s+/).map(limpia).filter((w) => w.length > 3 && !PARES.has(w));
  const tags = [limpia(N), ...palabras.slice(0, 3), "negocioslocales", "emprendimiento"].filter((t) => t.length > 2);
  return [...new Set(tags)].slice(0, 5).map((t) => "#" + t).join(" ");
}
const limiteTexto: Record<Plataforma, number> = { instagram: 2200, tiktok: 2200, facebook: 5000, estado: 700 };

/* Fechas que mueven ventas en Perú. Revisa siempre cuáles aplican a tu negocio. */
function nesimo(anio: number, mes: number, dia: number, n: number) { // n-ésimo día de la semana (0=domingo) del mes
  const d = new Date(anio, mes, 1); const off = (dia - d.getDay() + 7) % 7; return new Date(anio, mes, 1 + off + (n - 1) * 7);
}
function fechasEspeciales(anio: number): { f: Date; n: string }[] {
  return [
    { f: new Date(anio, 0, 1), n: "Año Nuevo" }, { f: new Date(anio, 1, 14), n: "San Valentín" }, { f: new Date(anio, 2, 8), n: "Día de la Mujer" },
    { f: nesimo(anio, 3, 0, 3), n: "Día del Niño" }, { f: nesimo(anio, 4, 0, 2), n: "Día de la Madre" }, { f: nesimo(anio, 5, 0, 3), n: "Día del Padre" },
    { f: new Date(anio, 6, 28), n: "Fiestas Patrias" }, { f: new Date(anio, 9, 31), n: "Día de la Canción Criolla y Halloween" },
    { f: nesimo(anio, 10, 5, 4), n: "Black Friday" }, { f: new Date(anio, 11, 24), n: "Nochebuena" }, { f: new Date(anio, 11, 25), n: "Navidad" }, { f: new Date(anio, 11, 31), n: "Fin de año" },
  ];
}

const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const diasPorFrecuencia: Record<number, number[]> = { 3: [0, 2, 4], 4: [0, 1, 3, 5], 5: [0, 1, 2, 3, 4] };

type Post = { id: string; semana: number; dia: string; fecha: Date | null; pilar: Pilar; formato: string; idea: string; texto: string };

function lunesDe(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}
const fechaCorta = (d: Date) => d.toLocaleDateString("es-PE", { day: "numeric", month: "short" });
const ymd = (d: Date) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;

function generar(N: string, O: string, P: string, C: string, objetivo: Objetivo, plat: Plataforma, freq: number, tono: Tono, inicio: string, semilla: number, cambios: Record<string, number>): Post[] {
  const patron = objetivos.find((o) => o.id === objetivo)!.patron;
  const formatos = plataformas.find((p) => p.id === plat)!.formatos;
  const lunes = lunesDe(inicio);
  const usados: Record<string, number> = {};
  const out: Post[] = [];
  for (let w = 0; w < 4; w++) {
    diasPorFrecuencia[freq].forEach((off, k) => {
      const pilar = patron[(w * freq + k + semilla) % patron.length];
      const lista = ideas[pilar];
      const n = (usados[pilar] = (usados[pilar] ?? semilla % lista.length) + 1) - 1;
      const idea = lista[(n + (cambios[`${w}-${k}`] ?? 0)) % lista.length];
      const apertura = aperturas[tono][(w + k + semilla) % aperturas[tono].length];
      const cierre = cierres(tono, C)[(w + k * 2 + semilla) % cierres(tono, C).length];
      const fecha = lunes ? new Date(lunes.getFullYear(), lunes.getMonth(), lunes.getDate() + w * 7 + off) : null;
      out.push({
        id: `${w}-${k}`,
        semana: w + 1,
        dia: dias[off],
        fecha,
        pilar,
        formato: formatos[idea.t],
        idea: rellenar(idea.h, N, O, P),
        texto: `${apertura}${rellenar(idea.c, N, O, P)} ${cierre}`.trim(),
      });
    });
  }
  return out;
}

function descargar(nombre: string, contenido: string, mime: string) {
  const url = URL.createObjectURL(new Blob([contenido], { type: mime }));
  const a = document.createElement("a");
  a.href = url; a.download = nombre; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
const csvCelda = (s: string) => `"${s.replaceAll('"', '""')}"`;
const icsTexto = (s: string) => s.replaceAll("\\", "\\\\").replaceAll(";", "\\;").replaceAll(",", "\\,").replaceAll("\n", "\\n");

export default function CalendarioContenido() {
  const [N, setN] = useState("Dulces Luna");
  const [O, setO] = useState("tortas personalizadas");
  const [P, setP] = useState("quienes celebran en casa");
  const [C, setC] = useState("");
  const [objetivo, setObjetivo] = useState<Objetivo>("ventas");
  const [plat, setPlat] = useState<Plataforma>("instagram");
  const [freq, setFreq] = useState(4);
  const [tono, setTono] = useState<Tono>("cercano");
  const [inicio, setInicio] = useState("");
  const [semilla, setSemilla] = useState(0);
  const [editados, setEditados] = useState<Record<string, string>>({});
  const [hechos, setHechos] = useState<Record<string, boolean>>({});
  const [copiado, setCopiado] = useState(false);
  const [cambios, setCambios] = useState<Record<string, number>>({});
  const [tags, setTags] = useState(true);
  const [hora, setHora] = useState("");
  const [aviso, setAviso] = useState("");
  const [copiadoId, setCopiadoId] = useState<string | null>(null);

  const nombre = N.trim() || "tu negocio";
  const oferta = O.trim() || "tus productos";
  const publico = P.trim() || "tus clientes";
  const posts = useMemo(() => generar(nombre, oferta, publico, C.trim(), objetivo, plat, freq, tono, inicio, semilla, cambios), [nombre, oferta, publico, C, objetivo, plat, freq, tono, inicio, semilla, cambios]);
  const etiquetas = useMemo(() => hashtags(nombre, oferta), [nombre, oferta]);
  const conTags = tags && (plat === "instagram" || plat === "tiktok" || plat === "facebook");
  const textoDe = (p: Post) => editados[p.idea + "|" + p.texto] ?? p.texto;
  /** Texto completo tal como se publicaría: con sus etiquetas si están activadas. */
  const textoFinal = (p: Post) => textoDe(p) + (conTags && etiquetas ? "\n\n" + etiquetas : "");
  const especiales = useMemo(() => {
    const l = lunesDe(inicio); if (!l) return [];
    const fin = new Date(l.getFullYear(), l.getMonth(), l.getDate() + 28);
    return [...fechasEspeciales(l.getFullYear()), ...fechasEspeciales(l.getFullYear() + 1)].filter((x) => x.f >= l && x.f < fin).sort((a, b) => a.f.getTime() - b.f.getTime());
  }, [inicio]);
  const cercana = (p: Post) => (p.fecha ? especiales.find((e) => e.f >= p.fecha! && e.f.getTime() - p.fecha!.getTime() <= 4 * 86400000) : undefined);
  const KEY = "calendario-contenido-borrador";
  const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify({ N, O, P, C, objetivo, plat, freq, tono, inicio, semilla, editados, hechos, cambios, tags, hora })); setAviso("Progreso guardado en este navegador."); } catch { setAviso("No se pudo guardar."); } };
  const recuperar = () => {
    try {
      const raw = localStorage.getItem(KEY); if (!raw) { setAviso("Todavía no hay progreso guardado."); return; }
      const d = JSON.parse(raw);
      if (typeof d.N === "string") setN(d.N.slice(0, 40)); if (typeof d.O === "string") setO(d.O.slice(0, 60)); if (typeof d.P === "string") setP(d.P.slice(0, 60)); if (typeof d.C === "string") setC(d.C.slice(0, 30));
      if (objetivos.some((o) => o.id === d.objetivo)) setObjetivo(d.objetivo); if (plataformas.some((x) => x.id === d.plat)) setPlat(d.plat);
      if ([3, 4, 5].includes(d.freq)) setFreq(d.freq); if (d.tono === "cercano" || d.tono === "formal") setTono(d.tono);
      if (typeof d.inicio === "string" && /^(\d{4}-\d{2}-\d{2})?$/.test(d.inicio)) setInicio(d.inicio);
      if (Number.isInteger(d.semilla) && d.semilla >= 0) setSemilla(d.semilla);
      const obj = (x: unknown) => (x && typeof x === "object" && !Array.isArray(x) ? (x as Record<string, unknown>) : {});
      setEditados(Object.fromEntries(Object.entries(obj(d.editados)).filter(([, v]) => typeof v === "string").map(([k, v]) => [k, String(v).slice(0, 2400)])));
      setHechos(Object.fromEntries(Object.entries(obj(d.hechos)).map(([k, v]) => [k, v === true])));
      setCambios(Object.fromEntries(Object.entries(obj(d.cambios)).filter(([, v]) => Number.isInteger(v)).map(([k, v]) => [k, Number(v)])));
      if (typeof d.tags === "boolean") setTags(d.tags); if (typeof d.hora === "string" && /^(\d{2}:\d{2})?$/.test(d.hora)) setHora(d.hora);
      setAviso("Progreso recuperado.");
    } catch { setAviso("No se pudo recuperar el progreso."); }
  };
  const copiarUno = async (p: Post) => { try { await navigator.clipboard.writeText(textoFinal(p)); setCopiadoId(p.id + p.idea); setTimeout(() => setCopiadoId(null), 1600); } catch { /* sin permiso */ } };

  const total = posts.length;
  const listos = posts.filter((p) => hechos[p.id + p.idea]).length;
  const conteo = (Object.keys(pilares) as Pilar[]).map((k) => ({ k, n: posts.filter((p) => p.pilar === k).length })).filter((x) => x.n > 0);

  const etiquetaDia = (p: Post) => (p.fecha ? `${p.dia} ${fechaCorta(p.fecha)}` : p.dia);

  const csv = () => {
    const filas = [["Semana", "Dia", "Fecha", "Hora", "Pilar", "Formato", "Idea", "Texto sugerido", "Hecho"]];
    posts.forEach((p) => filas.push([String(p.semana), p.dia, p.fecha ? `${p.fecha.getFullYear()}-${String(p.fecha.getMonth() + 1).padStart(2, "0")}-${String(p.fecha.getDate()).padStart(2, "0")}` : "", hora, pilares[p.pilar].l, p.formato, p.idea, textoFinal(p), hechos[p.id + p.idea] ? "Sí" : "No"]));
    descargar("calendario-de-contenido.csv", "\uFEFF" + filas.map((f) => f.map(csvCelda).join(",")).join("\r\n"), "text/csv;charset=utf-8");
  };
  const ics = () => {
    const ev = posts.filter((p) => p.fecha).map((p) => {
      const d = p.fecha!; const sig = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
      return ["BEGIN:VEVENT", `UID:${ymd(d)}-${p.id}@calendario-contenido`, `DTSTAMP:${ymd(new Date())}T000000Z`, ...(hora ? [`DTSTART:${ymd(d)}T${hora.replace(":", "")}00`, `DTEND:${ymd(d)}T${hora.startsWith("23") ? "235900" : String(Number(hora.slice(0, 2)) + 1).padStart(2, "0") + hora.slice(3) + "00"}`] : [`DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(sig)}`]), `SUMMARY:${icsTexto(`${p.formato}: ${p.idea}`)}`, `DESCRIPTION:${icsTexto(textoFinal(p))}`, "END:VEVENT"].join("\r\n");
    });
    descargar("calendario-de-contenido.ics", ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Calendario de contenido//ES", ...ev, "END:VCALENDAR"].join("\r\n"), "text/calendar;charset=utf-8");
  };
  const copiar = async () => {
    const txt = posts.map((p) => `Semana ${p.semana} · ${etiquetaDia(p)}${hora ? " " + hora : ""} · ${p.formato}\n${p.idea}\n${textoFinal(p)}`).join("\n\n");
    try { await navigator.clipboard.writeText(txt); setCopiado(true); setTimeout(() => setCopiado(false), 2000); } catch { /* sin permiso de portapapeles */ }
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[340px_1fr]">
      <div className="px-card grid gap-4 p-5 lg:sticky lg:top-24">
        <label className="grid gap-1"><span className="hud text-lg">Nombre de tu negocio</span><input className="field" value={N} onChange={(e) => setN(e.target.value)} maxLength={40} /></label>
        <label className="grid gap-1"><span className="hud text-lg">¿Qué ofreces?</span><input className="field" value={O} onChange={(e) => setO(e.target.value)} maxLength={60} /></label>
        <label className="grid gap-1"><span className="hud text-lg">¿A quién le sirve?</span><input className="field" value={P} onChange={(e) => setP(e.target.value)} maxLength={60} /></label>
        <label className="grid gap-1"><span className="hud text-lg">WhatsApp o contacto <span className="text-subtle">(opcional)</span></span><input className="field" value={C} onChange={(e) => setC(e.target.value)} maxLength={30} placeholder="999 999 999" /></label>

        <fieldset><legend className="hud text-lg">Objetivo del mes</legend>
          <div className="mt-1 flex flex-wrap gap-2">{objetivos.map((o) => <button key={o.id} type="button" className={`chip ${objetivo === o.id ? "on" : ""}`} aria-pressed={objetivo === o.id} onClick={() => setObjetivo(o.id)}>{o.l}</button>)}</div>
        </fieldset>
        <fieldset><legend className="hud text-lg">Dónde publicas</legend>
          <div className="mt-1 flex flex-wrap gap-2">{plataformas.map((p) => <button key={p.id} type="button" className={`chip ${plat === p.id ? "on" : ""}`} aria-pressed={plat === p.id} onClick={() => setPlat(p.id)}>{p.l}</button>)}</div>
        </fieldset>
        <fieldset><legend className="hud text-lg">Publicaciones por semana</legend>
          <div className="mt-1 flex flex-wrap gap-2">{[3, 4, 5].map((n) => <button key={n} type="button" className={`chip ${freq === n ? "on" : ""}`} aria-pressed={freq === n} onClick={() => setFreq(n)}>{n} por semana</button>)}</div>
        </fieldset>
        <fieldset><legend className="hud text-lg">Tono</legend>
          <div className="mt-1 flex flex-wrap gap-2">{(["cercano", "formal"] as Tono[]).map((t) => <button key={t} type="button" className={`chip ${tono === t ? "on" : ""}`} aria-pressed={tono === t} onClick={() => setTono(t)}>{t === "cercano" ? "Cercano" : "Formal"}</button>)}</div>
        </fieldset>
        <label className="grid gap-1"><span className="hud text-lg">¿Desde cuándo? <span className="text-subtle">(opcional, pone fechas)</span></span><input type="date" className="field" value={inicio} onChange={(e) => setInicio(e.target.value)} /></label>
        <label className="grid gap-1"><span className="hud text-lg">Hora de publicación <span className="text-subtle">(opcional)</span></span><input type="time" className="field" value={hora} onChange={(e) => setHora(e.target.value)} /></label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={tags} onChange={(e) => setTags(e.target.checked)} /> Sumar etiquetas (#) a cada texto</label>
        <button type="button" className="px-btn" onClick={() => { setSemilla((s) => s + 1); setCambios({}); }}><Icon name="shuffle" className="size-4" /> Mezclar ideas</button>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="px-btn !py-2 text-sm" onClick={guardar}>Guardar progreso</button>
          <button type="button" className="px-btn !py-2 text-sm" onClick={recuperar}>Recuperar</button>
        </div>
        {aviso && <p role="status" className="text-sm text-subtle">{aviso}</p>}
      </div>

      <div>
        <div className="px-card mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 p-4">
          <p className="pixel-font text-xl font-bold">{total} publicaciones · 4 semanas</p>
          <ul className="flex flex-wrap gap-2">{conteo.map((x) => <li key={x.k} className="chip !text-sm" style={{ borderColor: pilares[x.k].color }}><Icon name={pilares[x.k].emoji} className="size-4" /> {pilares[x.k].l} · {x.n}</li>)}</ul>
          <p className="hud w-full text-lg text-subtle" aria-live="polite">Marcadas como hechas: {listos}/{total}</p>
        </div>

        <div className="px-card mb-4 p-4">
          <p className="font-bold">Vista del mes</p>
          <div className="mt-2 overflow-x-auto"><table className="w-full min-w-[420px] text-center text-xs">
            <thead><tr><th className="p-1 text-left text-subtle" scope="col">Semana</th>{dias.map((d) => <th key={d} scope="col" className="p-1 text-subtle">{d.slice(0, 3)}</th>)}</tr></thead>
            <tbody>{[1, 2, 3, 4].map((sem) => (
              <tr key={sem}><th scope="row" className="p-1 text-left">{sem}</th>
                {dias.map((d) => { const ps = posts.filter((p) => p.semana === sem && p.dia === d);
                  return <td key={d} className="p-1">{ps.length ? ps.map((p) => <span key={p.id} title={`${pilares[p.pilar].l}: ${p.idea}`} aria-label={`${pilares[p.pilar].l}: ${p.idea}`} className="inline-block size-4 rounded-sm border border-fg" style={{ background: pilares[p.pilar].color }} />) : <span className="text-subtle" aria-hidden>·</span>}</td>; })}
              </tr>))}</tbody>
          </table></div>
          <p className="mt-2 text-xs text-subtle">Cada cuadro es una publicación; el color indica su tipo. Los días con punto son de descanso.</p>
        </div>

        {especiales.length > 0 && (
          <div className="px-card mb-4 p-4">
            <p className="font-bold">Fechas especiales en estas 4 semanas</p>
            <ul className="mt-2 flex flex-wrap gap-2">{especiales.map((e) => <li key={e.n + e.f.getTime()} className="chip !text-sm">{fechaCorta(e.f)} · {e.n}</li>)}</ul>
            <p className="mt-2 text-xs text-subtle">Si aplican a tu negocio, cambia una idea de la semana para aprovecharlas. Con el botón «Otra idea» de cada publicación o editando el texto.</p>
          </div>
        )}

        {[1, 2, 3, 4].map((s) => (
          <section key={s} className="mb-6">
            <h3 className="pixel-font mb-2 text-xl font-bold">Semana {s}</h3>
            <ul className="grid gap-3 md:grid-cols-2">
              {posts.filter((p) => p.semana === s).map((p) => {
                const clave = p.id + p.idea; const hecho = !!hechos[clave];
                return (
                  <li key={clave} className={`px-card p-4 ${hecho ? "opacity-60" : ""}`} style={{ borderLeft: `6px solid ${pilares[p.pilar].color}` }}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="hud text-lg"><Icon name={pilares[p.pilar].emoji} className="size-4" /> {pilares[p.pilar].l} · {p.formato}</p>
                      <p className="hud text-lg text-subtle">{etiquetaDia(p)}</p>
                    </div>
                    <p className="mt-1 font-bold">{p.idea}</p>
                    {cercana(p) && <p className="mt-1 text-xs font-bold text-accent-2-ink">Se acerca: {cercana(p)!.n} ({fechaCorta(cercana(p)!.f)})</p>}
                    <label className="mt-2 grid gap-1"><span className="sr-only">Texto sugerido, editable</span>
                      <textarea className="field text-sm" rows={4} value={textoDe(p)} onChange={(e) => setEditados((m) => ({ ...m, [p.idea + "|" + p.texto]: e.target.value }))} />
                    </label>
                    {conTags && etiquetas && <p className="mt-1 text-xs text-subtle">{etiquetas}</p>}
                    <p className={`mt-1 text-xs ${textoFinal(p).length > limiteTexto[plat] ? "font-bold text-red-500" : "text-subtle"}`}>{textoFinal(p).length}/{limiteTexto[plat]} caracteres</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={hecho} onChange={(e) => setHechos((m) => ({ ...m, [clave]: e.target.checked }))} /> Ya la publiqué</label>
                      <button type="button" onClick={() => setCambios((m) => ({ ...m, [p.id]: (m[p.id] ?? 0) + 1 }))} className="text-sm font-bold underline underline-offset-4">Otra idea</button>
                      <button type="button" onClick={() => copiarUno(p)} className="text-sm font-bold underline underline-offset-4" aria-live="polite">{copiadoId === clave ? "¡Copiado!" : "Copiar"}</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <div className="flex flex-wrap gap-3">
          <button type="button" className="px-btn primary" onClick={csv}>⬇ Descargar para Excel / Sheets (CSV)</button>
          <button type="button" className="px-btn" onClick={ics} disabled={!inicio} title={inicio ? "" : "Elige una fecha de inicio para usar el calendario"}><Icon name="calendar" className="size-4" /> Añadir a mi calendario (.ics)</button>
          <button type="button" className="px-btn" onClick={copiar}>{copiado ? "¡Copiado!" : <><Icon name="copy" className="size-4" /> Copiar todo</>}</button>
        </div>
        <p className="mt-3 text-sm text-subtle">Las ideas salen de una mezcla de cinco tipos de contenido (educar, mostrar, vender, prueba social y comunidad) ordenada según tu objetivo. No es una IA: es un punto de partida que tú ajustas. Todo se genera en tu navegador y no se envía a ningún servidor.</p>
      </div>
    </div>
  );
}
