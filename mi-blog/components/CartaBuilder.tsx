"use client";
import { useState } from "react";

type Prod = { nombre: string; detalle: string; precio: number; emoji: string };
const colores = ["#5a3ae6", "#e11d48", "#0f766e", "#d97706", "#0ea5e9", "#111827"];

export default function CartaBuilder() {
  const [nombre, setNombre] = useState("Dulces Luna");
  const [lema, setLema] = useState("Hechos con cariño, pedidos en un minuto");
  const [wa, setWa] = useState("");
  const [color, setColor] = useState(colores[0]);
  const [moneda, setMoneda] = useState("S/");
  const [prods, setProds] = useState<Prod[]>([
    { nombre: "Torta de chocolate", detalle: "Porción grande", precio: 12.5, emoji: "🍰" },
    { nombre: "Alfajores x6", detalle: "Con manjar blanco", precio: 15, emoji: "🍪" },
  ]);
  const [qty, setQty] = useState<Record<number, number>>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const total = prods.reduce((s, p, i) => s + p.precio * (qty[i] ?? 0), 0);
  const setP = (i: number, patch: Partial<Prod>) => setProds((l) => l.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const fmt = (n: number) => `${moneda} ${n.toFixed(2)}`;

  async function descargar() {
    setErr(""); setBusy(true);
    try {
      const html = await (await fetch("/descargas/plantilla-carta-whatsapp.html")).text();
      const cfg = {
        nombre: nombre.trim() || "Mi Negocio", lema: lema.trim(), whatsapp: wa.replace(/\D/g, "") || "51999999999",
        moneda: moneda.trim() || "S/", colorPrincipal: color,
        categorias: [{ titulo: "Nuestra carta", productos: prods.filter((p) => p.nombre.trim()).map((p) => ({ ...p, nombre: p.nombre.trim(), detalle: p.detalle.trim(), precio: Number(p.precio) || 0 })) }],
        pie: "Pedidos por WhatsApp",
      };
      const json = JSON.stringify(cfg, null, 2).replace(/</g, "\\u003c");
      const out = html.replace(/const CONFIG = \{[\s\S]*?\n\};/, `const CONFIG = ${json};`);
      if (out === html) throw new Error("plantilla");
      const url = URL.createObjectURL(new Blob([out], { type: "text/html" }));
      Object.assign(document.createElement("a"), { href: url, download: "mi-carta.html" }).click();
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
        <label className="block"><span className="hud text-lg text-subtle">Frase corta</span><input className="field" value={lema} maxLength={70} onChange={(e) => setLema(e.target.value)} /></label>
        <div className="flex flex-wrap items-center gap-3">
          <span className="hud text-lg text-subtle">Color</span>
          {colores.map((c) => (
            <button key={c} type="button" onClick={() => setColor(c)} aria-label={`Color ${c}`} aria-pressed={color === c} className="size-8 rounded-full border-2 border-fg" style={{ background: c, outline: color === c ? "3px solid var(--accent)" : "none", outlineOffset: 2 }} />
          ))}
          <label className="ml-auto flex items-center gap-2"><span className="hud text-lg text-subtle">Moneda</span><input className="field !w-20" value={moneda} maxLength={4} onChange={(e) => setMoneda(e.target.value)} /></label>
        </div>
        <div className="space-y-3">
          <p className="hud text-lg text-subtle">Productos</p>
          {prods.map((p, i) => (
            <div key={i} className="px-card grid grid-cols-[48px_1fr_90px_auto] items-center gap-2 p-3">
              <input className="field !px-1 text-center" aria-label="Emoji" value={p.emoji} maxLength={2} onChange={(e) => setP(i, { emoji: e.target.value })} />
              <div className="min-w-0 space-y-1">
                <input className="field" aria-label="Nombre del producto" value={p.nombre} maxLength={40} onChange={(e) => setP(i, { nombre: e.target.value })} />
                <input className="field" aria-label="Detalle" value={p.detalle} maxLength={50} onChange={(e) => setP(i, { detalle: e.target.value })} />
              </div>
              <input className="field" aria-label="Precio" type="number" min={0} step="0.5" value={p.precio} onChange={(e) => setP(i, { precio: Number(e.target.value) })} />
              <button type="button" aria-label="Quitar producto" onClick={() => setProds((l) => l.filter((_, j) => j !== i))} className="px-btn !px-3 !py-2">✕</button>
            </div>
          ))}
          {prods.length < 8 && <button type="button" onClick={() => setProds((l) => [...l, { nombre: "", detalle: "", precio: 10, emoji: "⭐" }])} className="px-btn !py-2 text-sm">+ Agregar producto</button>}
        </div>
        <button type="button" onClick={descargar} disabled={busy} className="px-btn primary w-full">{busy ? "Generando…" : "Descargar mi carta personalizada ↓"}</button>
        {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
        <p className="text-sm text-subtle">Se genera en tu navegador: tus datos no se envían a ningún servidor.</p>
      </div>

      <div className="mx-auto w-full max-w-sm">
        <p className="hud mb-2 text-center text-lg text-subtle">Vista previa en vivo</p>
        <div className="overflow-hidden rounded-[28px] border-2 border-fg bg-white text-[#1b1b24] shadow-[6px_6px_0_var(--shadow)]">
          <div className="px-4 py-5 text-center text-white" style={{ background: color }}>
            <p className="text-xl font-bold">{nombre || "Mi Negocio"}</p>
            <p className="text-sm opacity-90">{lema}</p>
          </div>
          <div className="space-y-2 bg-[#faf8ff] p-3">
            {prods.filter((p) => p.nombre.trim()).map((p) => {
              const i = prods.indexOf(p);
              return (
                <div key={i} className="flex items-center gap-2 rounded-xl border border-[#e4e0f2] bg-white p-2">
                  <span className="w-9 text-center text-2xl">{p.emoji}</span>
                  <span className="min-w-0 flex-1 text-sm"><strong className="block truncate">{p.nombre}</strong><small className="text-[#666]">{p.detalle}</small></span>
                  <span className="text-sm font-bold">{fmt(Number(p.precio) || 0)}</span>
                  <span className="flex items-center gap-1">
                    <button type="button" aria-label="Quitar uno" onClick={() => setQty((q) => ({ ...q, [i]: Math.max(0, (q[i] ?? 0) - 1) }))} className="size-7 rounded-full border text-sm" style={{ borderColor: color, color }}>−</button>
                    <span className="w-4 text-center text-sm font-bold">{qty[i] ?? 0}</span>
                    <button type="button" aria-label="Agregar uno" onClick={() => setQty((q) => ({ ...q, [i]: (q[i] ?? 0) + 1 }))} className="size-7 rounded-full border text-sm" style={{ borderColor: color, color }}>+</button>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between border-t border-[#e4e0f2] p-3">
            <strong className="text-sm">Total: {fmt(total)}</strong>
            <span className="rounded-lg px-3 py-2 text-sm font-bold text-white" style={{ background: total > 0 ? "#25d366" : "#b8c4bc" }}>Pedir por WhatsApp</span>
          </div>
        </div>
      </div>
    </div>
  );
}
