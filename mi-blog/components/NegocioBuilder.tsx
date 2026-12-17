"use client";
import { useState } from "react";

type Serv = { emoji: string; titulo: string; detalle: string };
const colores = ["#5a3ae6", "#e11d48", "#0f766e", "#d97706", "#0ea5e9", "#111827"];

export default function NegocioBuilder() {
  const [nombre, setNombre] = useState("Taller Los Andes");
  const [lema, setLema] = useState("Reparamos tu bicicleta el mismo día");
  const [sobre, setSobre] = useState("Somos un taller familiar en Lima con más de 10 años ayudando a ciclistas de todos los niveles.");
  const [wa, setWa] = useState("");
  const [color, setColor] = useState(colores[2]);
  const [horario, setHorario] = useState("Lunes a sábado, 9:00 a 18:00");
  const [direccion, setDireccion] = useState("Lima, Perú");
  const [instagram, setInstagram] = useState("");
  const [servs, setServs] = useState<Serv[]>([
    { emoji: "🔧", titulo: "Mantenimiento", detalle: "Frenos, cambios y ajuste general" },
    { emoji: "🚲", titulo: "Armado a medida", detalle: "Tu bicicleta con las piezas que eliges" },
    { emoji: "🛞", titulo: "Llantas y repuestos", detalle: "Venta e instalación" },
  ]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const setS = (i: number, patch: Partial<Serv>) => setServs((l) => l.map((s, j) => (j === i ? { ...s, ...patch } : s)));

  async function descargar() {
    setErr(""); setBusy(true);
    try {
      const html = await (await fetch("/descargas/plantilla-pagina-negocio.html")).text();
      const cfg = {
        nombre: nombre.trim() || "Mi Negocio", lema: lema.trim(), sobre: sobre.trim(), whatsapp: wa.replace(/\D/g, "") || "51999999999",
        colorPrincipal: color, servicios: servs.filter((s) => s.titulo.trim()).map((s) => ({ emoji: s.emoji, titulo: s.titulo.trim(), detalle: s.detalle.trim() })),
        horario: horario.trim(), direccion: direccion.trim(), instagram: instagram.trim().replace(/^@/, ""),
      };
      const json = JSON.stringify(cfg, null, 2).replace(/</g, "\\u003c");
      const out = html.replace(/const CONFIG = \{[\s\S]*?\n\};/, `const CONFIG = ${json};`);
      if (out === html) throw new Error("plantilla");
      const url = URL.createObjectURL(new Blob([out], { type: "text/html" }));
      Object.assign(document.createElement("a"), { href: url, download: "mi-pagina.html" }).click();
      URL.revokeObjectURL(url);
    } catch { setErr("No se pudo generar el archivo. Descarga la plantilla base e inténtalo de nuevo."); }
    setBusy(false);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block"><span className="hud text-lg text-subtle">Nombre del negocio</span><input className="field" value={nombre} maxLength={40} onChange={(e) => setNombre(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Tu WhatsApp (con país)</span><input className="field" inputMode="numeric" placeholder="51999999999" value={wa} maxLength={15} onChange={(e) => setWa(e.target.value)} /></label>
        </div>
        <label className="block"><span className="hud text-lg text-subtle">Qué haces, en una frase</span><input className="field" value={lema} maxLength={90} onChange={(e) => setLema(e.target.value)} /></label>
        <label className="block"><span className="hud text-lg text-subtle">Sobre ti o tu negocio</span><textarea className="field min-h-24" value={sobre} maxLength={260} onChange={(e) => setSobre(e.target.value)} /></label>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block"><span className="hud text-lg text-subtle">Horario</span><input className="field" value={horario} maxLength={60} onChange={(e) => setHorario(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Dirección o zona</span><input className="field" value={direccion} maxLength={60} onChange={(e) => setDireccion(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Instagram (opcional)</span><input className="field" placeholder="tunegocio" value={instagram} maxLength={30} onChange={(e) => setInstagram(e.target.value)} /></label>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="hud text-lg text-subtle">Color</span>
          {colores.map((c) => (
            <button key={c} type="button" onClick={() => setColor(c)} aria-label={`Color ${c}`} aria-pressed={color === c} className="size-8 rounded-full border-2 border-fg" style={{ background: c, outline: color === c ? "3px solid var(--accent)" : "none", outlineOffset: 2 }} />
          ))}
        </div>
        <div className="space-y-3">
          <p className="hud text-lg text-subtle">Servicios</p>
          {servs.map((s, i) => (
            <div key={i} className="px-card grid grid-cols-[48px_1fr_auto] items-center gap-2 p-3">
              <input className="field !px-1 text-center" aria-label="Emoji" value={s.emoji} maxLength={2} onChange={(e) => setS(i, { emoji: e.target.value })} />
              <div className="min-w-0 space-y-1">
                <input className="field" aria-label="Título del servicio" value={s.titulo} maxLength={30} onChange={(e) => setS(i, { titulo: e.target.value })} />
                <input className="field" aria-label="Detalle" value={s.detalle} maxLength={70} onChange={(e) => setS(i, { detalle: e.target.value })} />
              </div>
              <button type="button" aria-label="Quitar servicio" onClick={() => setServs((l) => l.filter((_, j) => j !== i))} className="px-btn !px-3 !py-2">✕</button>
            </div>
          ))}
          {servs.length < 6 && <button type="button" onClick={() => setServs((l) => [...l, { emoji: "⭐", titulo: "", detalle: "" }])} className="px-btn !py-2 text-sm">+ Agregar servicio</button>}
        </div>
        <button type="button" onClick={descargar} disabled={busy} className="px-btn primary w-full">{busy ? "Generando…" : "Descargar mi página ↓"}</button>
        {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
        <p className="text-sm text-subtle">Se genera en tu navegador: tus datos no se envían a ningún servidor.</p>
      </div>

      <div className="mx-auto w-full max-w-md">
        <p className="hud mb-2 text-center text-lg text-subtle">Vista previa en vivo</p>
        <div className="overflow-hidden rounded-2xl border-2 border-fg bg-white text-[#1b1b24] shadow-[6px_6px_0_var(--shadow)]">
          <div className="flex items-center justify-between border-b border-[#e4e0f2] px-4 py-2 text-sm"><strong className="truncate">{nombre || "Mi Negocio"}</strong><span className="font-semibold" style={{ color }}>Servicios · Contacto</span></div>
          <div className="px-5 py-10 text-center text-white" style={{ background: color }}>
            <p className="text-2xl font-bold leading-tight">{nombre || "Mi Negocio"}</p>
            <p className="mx-auto mt-2 max-w-xs text-sm opacity-95">{lema}</p>
            <span className="mt-4 inline-block rounded-xl bg-[#25d366] px-4 py-2 text-sm font-bold">Escríbenos por WhatsApp</span>
          </div>
          <div className="p-4">
            <p className="mb-3 font-bold">Lo que hacemos</p>
            <div className="grid grid-cols-2 gap-2">
              {servs.filter((s) => s.titulo.trim()).map((s, i) => (
                <div key={i} className="rounded-xl border border-[#e4e0f2] bg-[#f6f4ff] p-3">
                  <span className="text-2xl">{s.emoji}</span>
                  <p className="text-sm font-bold">{s.titulo}</p>
                  <p className="text-xs text-[#555]">{s.detalle}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#f6f4ff] p-4 text-sm"><p className="font-bold">Sobre nosotros</p><p className="mt-1 text-[#555]">{sobre}</p></div>
          <ul className="space-y-1 p-4 text-sm">
            {horario && <li>🕒 {horario}</li>}
            {direccion && <li>📍 {direccion}</li>}
            {instagram && <li>📷 @{instagram.replace(/^@/, "")}</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
