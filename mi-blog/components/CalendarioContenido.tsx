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

function generar(N: string, O: string, P: string, C: string, objetivo: Objetivo, plat: Plataforma, freq: number, tono: Tono, inicio: string, semilla: number): Post[] {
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
      const idea = lista[n % lista.length];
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

  const nombre = N.trim() || "tu negocio";
  const oferta = O.trim() || "tus productos";
  const publico = P.trim() || "tus clientes";
  const posts = useMemo(() => generar(nombre, oferta, publico, C.trim(), objetivo, plat, freq, tono, inicio, semilla), [nombre, oferta, publico, C, objetivo, plat, freq, tono, inicio, semilla]);
  const textoDe = (p: Post) => editados[p.idea + "|" + p.texto] ?? p.texto;
  const total = posts.length;
  const listos = posts.filter((p) => hechos[p.id + p.idea]).length;
  const conteo = (Object.keys(pilares) as Pilar[]).map((k) => ({ k, n: posts.filter((p) => p.pilar === k).length })).filter((x) => x.n > 0);

  const etiquetaDia = (p: Post) => (p.fecha ? `${p.dia} ${fechaCorta(p.fecha)}` : p.dia);

  const csv = () => {
    const filas = [["Semana", "Dia", "Fecha", "Pilar", "Formato", "Idea", "Texto sugerido"]];
    posts.forEach((p) => filas.push([String(p.semana), p.dia, p.fecha ? `${p.fecha.getFullYear()}-${String(p.fecha.getMonth() + 1).padStart(2, "0")}-${String(p.fecha.getDate()).padStart(2, "0")}` : "", pilares[p.pilar].l, p.formato, p.idea, textoDe(p)]));
    descargar("calendario-de-contenido.csv", "\uFEFF" + filas.map((f) => f.map(csvCelda).join(",")).join("\r\n"), "text/csv;charset=utf-8");
  };
  const ics = () => {
    const ev = posts.filter((p) => p.fecha).map((p) => {
      const d = p.fecha!; const sig = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
      return ["BEGIN:VEVENT", `UID:${ymd(d)}-${p.id}@calendario-contenido`, `DTSTAMP:${ymd(new Date())}T000000Z`, `DTSTART;VALUE=DATE:${ymd(d)}`, `DTEND;VALUE=DATE:${ymd(sig)}`, `SUMMARY:${icsTexto(`${p.formato}: ${p.idea}`)}`, `DESCRIPTION:${icsTexto(textoDe(p))}`, "END:VEVENT"].join("\r\n");
    });
    descargar("calendario-de-contenido.ics", ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Calendario de contenido//ES", ...ev, "END:VCALENDAR"].join("\r\n"), "text/calendar;charset=utf-8");
  };
  const copiar = async () => {
    const txt = posts.map((p) => `Semana ${p.semana} · ${etiquetaDia(p)} · ${p.formato}\n${p.idea}\n${textoDe(p)}`).join("\n\n");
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
        <button type="button" className="px-btn" onClick={() => setSemilla((s) => s + 1)}><Icon name="shuffle" className="size-4" /> Mezclar ideas</button>
      </div>

      <div>
        <div className="px-card mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 p-4">
          <p className="pixel-font text-xl font-bold">{total} publicaciones · 4 semanas</p>
          <ul className="flex flex-wrap gap-2">{conteo.map((x) => <li key={x.k} className="chip !text-sm" style={{ borderColor: pilares[x.k].color }}><Icon name={pilares[x.k].emoji} className="size-4" /> {pilares[x.k].l} · {x.n}</li>)}</ul>
          <p className="hud w-full text-lg text-subtle" aria-live="polite">Marcadas como hechas: {listos}/{total}</p>
        </div>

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
                    <label className="mt-2 grid gap-1"><span className="sr-only">Texto sugerido, editable</span>
                      <textarea className="field text-sm" rows={4} value={textoDe(p)} onChange={(e) => setEditados((m) => ({ ...m, [p.idea + "|" + p.texto]: e.target.value }))} />
                    </label>
                    <label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={hecho} onChange={(e) => setHechos((m) => ({ ...m, [clave]: e.target.checked }))} /> Ya la publiqué</label>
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
