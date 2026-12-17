"use client";
import { useState } from "react";

type Prod = { nombre: string; detalle: string; precio: string; emoji: string; agotado: boolean };
type Cat = { titulo: string; productos: Prod[] };
const colores = ["#5a3ae6", "#e11d48", "#0f766e", "#d97706", "#0ea5e9", "#111827", "#ec4899", "#65a30d"];
const nuevo = (): Prod => ({ nombre: "", detalle: "", precio: "", emoji: "⭐", agotado: false });
const num = (s: string) => { const n = Number(String(s).replace(",", ".")); return Number.isFinite(n) && n > 0 ? n : 0; };
const lista = (t: string) => t.split(",").map((x) => x.trim()).filter(Boolean);

const ejemplos: { id: string; l: string; nombre: string; lema: string; cats: Cat[] }[] = [
  { id: "pasteleria", l: "Pastelería", nombre: "Dulces Luna", lema: "Hechos con cariño, pedidos en un minuto", cats: [
    { titulo: "Tortas", productos: [{ nombre: "Torta de chocolate", detalle: "Porción grande", precio: "12.5", emoji: "🍰", agotado: false }, { nombre: "Torta de vainilla", detalle: "Con frutas", precio: "11", emoji: "🎂", agotado: false }] },
    { titulo: "Para compartir", productos: [{ nombre: "Alfajores x6", detalle: "Con manjar blanco", precio: "15", emoji: "🍪", agotado: false }] } ] },
  { id: "comida", l: "Comida", nombre: "Sazón de Casa", lema: "Menú del día y platos a la carta", cats: [
    { titulo: "Platos", productos: [{ nombre: "Menú del día", detalle: "Entrada, segundo y refresco", precio: "14", emoji: "🍲", agotado: false }, { nombre: "Pollo a la brasa 1/4", detalle: "Con papas y ensalada", precio: "18", emoji: "🍗", agotado: false }] },
    { titulo: "Bebidas", productos: [{ nombre: "Chicha morada 1 L", detalle: "Hecha en casa", precio: "8", emoji: "🥤", agotado: false }] } ] },
  { id: "tienda", l: "Tienda", nombre: "Bazar Mía", lema: "Útiles y regalos a tu medida", cats: [
    { titulo: "Más pedidos", productos: [{ nombre: "Cuaderno A5", detalle: "Tapa dura, 80 hojas", precio: "9", emoji: "📓", agotado: false }, { nombre: "Set de lapiceros", detalle: "Caja de 12 colores", precio: "7.5", emoji: "🖊️", agotado: false }] } ] },
];

export default function CartaBuilder() {
  const [nombre, setNombre] = useState("Dulces Luna");
  const [lema, setLema] = useState("Hechos con cariño, pedidos en un minuto");
  const [wa, setWa] = useState("");
  const [color, setColor] = useState(colores[0]);
  const [moneda, setMoneda] = useState("S/");
  const [cats, setCats] = useState<Cat[]>(ejemplos[0].cats);
  const [pie, setPie] = useState("Pedidos por WhatsApp");
  const [delivery, setDelivery] = useState(false);
  const [costo, setCosto] = useState("");
  const [minimo, setMinimo] = useState("");
  const [zona, setZona] = useState("");
  const [recojo, setRecojo] = useState(true);
  const [dirRecojo, setDirRecojo] = useState("");
  const [pagos, setPagos] = useState("");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [modo, setModo] = useState<"delivery" | "recojo">("recojo");
  const [aviso, setAviso] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const waNum = wa.replace(/\D/g, "");
  const waOk = waNum.length >= 8;
  const fmt = (n: number) => `${moneda || "S/"} ${n.toFixed(2)}`;
  const setP = (ci: number, pi: number, patch: Partial<Prod>) => setCats((l) => l.map((c, i) => (i === ci ? { ...c, productos: c.productos.map((p, j) => (j === pi ? { ...p, ...patch } : p)) } : c)));
  const setC = (ci: number, titulo: string) => setCats((l) => l.map((c, i) => (i === ci ? { ...c, titulo } : c)));
  const total = cats.reduce((s, c, ci) => s + c.productos.reduce((a, p, pi) => a + num(p.precio) * (qty[`${ci}-${pi}`] ?? 0), 0), 0);
  const modoEf = delivery && recojo ? modo : delivery ? "delivery" : "recojo";
  const envio = modoEf === "delivery" && delivery ? num(costo) : 0;
  const totalProductos = cats.flatMap((c) => c.productos).filter((p) => p.nombre.trim()).length;
  const sinPrecio = cats.flatMap((c) => c.productos).filter((p) => p.nombre.trim() && !num(p.precio)).length;

  const KEY = "carta-builder-borrador";
  const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify({ nombre, lema, wa, color, moneda, cats, pie, delivery, costo, minimo, zona, recojo, dirRecojo, pagos })); setAviso("Borrador guardado en este navegador."); } catch { setAviso("No se pudo guardar."); } };
  const recuperar = () => {
    try {
      const raw = localStorage.getItem(KEY); if (!raw) { setAviso("Todavía no hay un borrador guardado."); return; }
      const d = JSON.parse(raw); const t = (x: unknown, n: number) => (typeof x === "string" ? x.slice(0, n) : "");
      setNombre(t(d.nombre, 40)); setLema(t(d.lema, 70)); setWa(t(d.wa, 15)); setMoneda(t(d.moneda, 4)); setPie(t(d.pie, 100));
      if (/^#[0-9a-f]{6}$/i.test(d.color)) setColor(d.color);
      setDelivery(d.delivery === true); setRecojo(d.recojo !== false); setCosto(t(d.costo, 8)); setMinimo(t(d.minimo, 8)); setZona(t(d.zona, 80)); setDirRecojo(t(d.dirRecojo, 100)); setPagos(t(d.pagos, 100));
      if (Array.isArray(d.cats)) setCats(d.cats.slice(0, 4).map((c: Cat) => ({ titulo: t(c?.titulo, 30), productos: (Array.isArray(c?.productos) ? c.productos : []).slice(0, 8).map((p: Prod) => ({ nombre: t(p?.nombre, 40), detalle: t(p?.detalle, 50), precio: t(p?.precio, 8), emoji: t(p?.emoji, 4) || "⭐", agotado: p?.agotado === true })) })));
      setQty({}); setAviso("Borrador recuperado.");
    } catch { setAviso("No se pudo recuperar el borrador."); }
  };
  const aplicar = (e: (typeof ejemplos)[number]) => { setNombre(e.nombre); setLema(e.lema); setCats(e.cats); setQty({}); setAviso(`Cargué un ejemplo de ${e.l.toLowerCase()}. Cambia todo por tus productos y precios reales.`); };

  async function descargar() {
    setErr(""); setBusy(true);
    try {
      const html = await (await fetch("/descargas/plantilla-carta-whatsapp.html")).text();
      const cfg = {
        nombre: nombre.trim() || "Mi Negocio", lema: lema.trim(), whatsapp: waOk ? waNum : "",
        moneda: moneda.trim() || "S/", colorPrincipal: color,
        categorias: cats.map((c) => ({ titulo: c.titulo.trim() || "Nuestra carta", productos: c.productos.filter((p) => p.nombre.trim()).map((p) => ({ nombre: p.nombre.trim(), detalle: p.detalle.trim(), precio: num(p.precio), emoji: p.emoji, ...(p.agotado ? { agotado: true } : {}) })) })).filter((c) => c.productos.length > 0),
        entrega: { delivery, costoDelivery: num(costo), minimoDelivery: num(minimo), zona: zona.trim(), recojo: recojo || !delivery, direccionRecojo: dirRecojo.trim() },
        pagos: lista(pagos),
        pie: pie.trim(),
      };
      const json = JSON.stringify(cfg, null, 2).replace(/</g, "\\u003c");
      const out = html.replace(/const CONFIG = \{[\s\S]*?\n\};/, () => `const CONFIG = ${json};`);
      if (out === html) throw new Error("plantilla");
      const url = URL.createObjectURL(new Blob([out], { type: "text/html" }));
      Object.assign(document.createElement("a"), { href: url, download: "mi-carta.html" }).click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { setErr("No se pudo generar el archivo. Descarga la plantilla base e inténtalo de nuevo."); }
    setBusy(false);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="hud text-lg text-subtle">Empezar con un ejemplo</span>
          {ejemplos.map((e) => <button key={e.id} type="button" onClick={() => aplicar(e)} className="chip !text-sm">{e.l}</button>)}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={guardar} className="px-btn !py-2 text-sm">Guardar borrador</button>
          <button type="button" onClick={recuperar} className="px-btn !py-2 text-sm">Recuperar borrador</button>
          {aviso && <span role="status" className="text-sm text-subtle">{aviso}</span>}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block"><span className="hud text-lg text-subtle">Nombre del negocio</span><input className="field" value={nombre} maxLength={40} onChange={(e) => setNombre(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Tu WhatsApp (con país)</span><input className="field" inputMode="numeric" placeholder="51999999999" value={wa} maxLength={15} onChange={(e) => setWa(e.target.value)} /></label>
        </div>
        {!waOk && <p role="status" className="text-sm text-red-500">Sin un WhatsApp válido, la carta se verá pero no podrá enviar pedidos. Escríbelo con código de país (Perú: 51 y tu número).</p>}
        <label className="block"><span className="hud text-lg text-subtle">Frase corta</span><input className="field" value={lema} maxLength={70} onChange={(e) => setLema(e.target.value)} /></label>
        <div className="flex flex-wrap items-center gap-3">
          <span className="hud text-lg text-subtle">Color</span>
          {colores.map((c) => (
            <button key={c} type="button" onClick={() => setColor(c)} aria-label={`Color ${c}`} aria-pressed={color === c} className="size-8 rounded-full border-2 border-fg" style={{ background: c, outline: color === c ? "3px solid var(--accent)" : "none", outlineOffset: 2 }} />
          ))}
          <label className="ml-auto flex items-center gap-2"><span className="hud text-lg text-subtle">Moneda</span><input className="field !w-20" value={moneda} maxLength={4} onChange={(e) => setMoneda(e.target.value)} /></label>
        </div>

        <div className="space-y-4">
          <p className="hud text-lg text-subtle">Tu carta</p>
          {cats.map((c, ci) => (
            <div key={ci} className="px-card space-y-3 p-3">
              <div className="flex items-center gap-2">
                <input className="field" aria-label="Nombre de la categoría" placeholder="Categoría (ej. Tortas)" value={c.titulo} maxLength={30} onChange={(e) => setC(ci, e.target.value)} />
                {cats.length > 1 && <button type="button" aria-label="Quitar categoría" onClick={() => setCats((l) => l.filter((_, i) => i !== ci))} className="px-btn !px-3 !py-2">✕</button>}
              </div>
              {c.productos.map((p, pi) => (
                <div key={pi} className="grid grid-cols-[48px_1fr_90px_auto] items-center gap-2">
                  <input className="field !px-1 text-center" aria-label="Emoji" value={p.emoji} maxLength={4} onChange={(e) => setP(ci, pi, { emoji: e.target.value })} />
                  <div className="min-w-0 space-y-1">
                    <input className="field" aria-label="Nombre del producto" placeholder="Producto" value={p.nombre} maxLength={40} onChange={(e) => setP(ci, pi, { nombre: e.target.value })} />
                    <input className="field" aria-label="Detalle" placeholder="Detalle" value={p.detalle} maxLength={50} onChange={(e) => setP(ci, pi, { detalle: e.target.value })} />
                    <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={p.agotado} onChange={(e) => setP(ci, pi, { agotado: e.target.checked })} /> Agotado por ahora</label>
                  </div>
                  <input className="field" aria-label="Precio" inputMode="decimal" placeholder="Precio" value={p.precio} maxLength={8} onChange={(e) => setP(ci, pi, { precio: e.target.value })} />
                  <button type="button" aria-label="Quitar producto" onClick={() => setCats((l) => l.map((x, i) => (i === ci ? { ...x, productos: x.productos.filter((_, j) => j !== pi) } : x)))} className="px-btn !px-3 !py-2">✕</button>
                </div>
              ))}
              {c.productos.length < 8 && <button type="button" onClick={() => setCats((l) => l.map((x, i) => (i === ci ? { ...x, productos: [...x.productos, nuevo()] } : x)))} className="px-btn !py-2 text-sm">+ Agregar producto</button>}
            </div>
          ))}
          {cats.length < 4 && <button type="button" onClick={() => setCats((l) => [...l, { titulo: "", productos: [nuevo()] }])} className="px-btn !py-2 text-sm">+ Agregar categoría</button>}
          {sinPrecio > 0 && <p className="text-xs text-subtle">{sinPrecio === 1 ? "Un producto no tiene" : `${sinPrecio} productos no tienen`} precio: en la carta se mostrará «Consultar».</p>}
        </div>

        <div className="px-card space-y-3 p-3">
          <p className="hud text-lg text-subtle">Entrega y pago (opcional)</p>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={recojo} onChange={(e) => setRecojo(e.target.checked)} /> Se puede recoger en el local</label>
          {recojo && <input className="field" aria-label="Dirección de recojo" placeholder="Dirección para recoger (opcional)" value={dirRecojo} maxLength={100} onChange={(e) => setDirRecojo(e.target.value)} />}
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={delivery} onChange={(e) => setDelivery(e.target.checked)} /> Hago delivery</label>
          {delivery && (
            <div className="grid gap-2 sm:grid-cols-2">
              <input className="field" aria-label="Costo de delivery" inputMode="decimal" placeholder="Costo de delivery (0 = a coordinar)" value={costo} maxLength={8} onChange={(e) => setCosto(e.target.value)} />
              <input className="field" aria-label="Pedido mínimo para delivery" inputMode="decimal" placeholder="Pedido mínimo (opcional)" value={minimo} maxLength={8} onChange={(e) => setMinimo(e.target.value)} />
              <input className="field sm:col-span-2" aria-label="Zona de reparto" placeholder="Zonas de reparto (ej. Miraflores, Surco)" value={zona} maxLength={80} onChange={(e) => setZona(e.target.value)} />
            </div>
          )}
          <input className="field" aria-label="Medios de pago" placeholder="Medios de pago, separados por coma (Yape, Plin, efectivo)" value={pagos} maxLength={100} onChange={(e) => setPagos(e.target.value)} />
          <input className="field" aria-label="Texto al pie" placeholder="Texto al pie (horario, zona…)" value={pie} maxLength={100} onChange={(e) => setPie(e.target.value)} />
        </div>

        <button type="button" onClick={descargar} disabled={busy || totalProductos === 0} className="px-btn primary w-full">{busy ? "Generando…" : "Descargar mi carta personalizada ↓"}</button>
        {totalProductos === 0 && <p className="text-sm text-red-500">Agrega al menos un producto con nombre.</p>}
        {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
        <p className="text-sm text-subtle">Se genera en tu navegador: tus datos no se envían a ningún servidor. El pedido llega a tu WhatsApp como mensaje; tú confirmas disponibilidad y pago con tu cliente: la carta no cobra nada.</p>
      </div>

      <div className="mx-auto w-full max-w-sm lg:sticky lg:top-24">
        <p className="hud mb-2 text-center text-lg text-subtle">Vista previa en vivo</p>
        <div className="overflow-hidden rounded-[28px] border-2 border-fg bg-white text-[#1b1b24] shadow-[6px_6px_0_var(--shadow)]">
          <div className="px-4 py-5 text-center text-white" style={{ background: color }}>
            <p className="text-xl font-bold">{nombre || "Mi Negocio"}</p>
            <p className="text-sm opacity-90">{lema}</p>
          </div>
          <div className="space-y-2 bg-[#faf8ff] p-3">
            {cats.map((c, ci) => c.productos.some((p) => p.nombre.trim()) && (
              <div key={ci} className="space-y-2">
                {cats.length > 1 && <p className="pt-1 text-sm font-bold">{c.titulo || "Carta"}</p>}
                {c.productos.map((p, pi) => !p.nombre.trim() ? null : (
                  <div key={pi} className={`flex items-center gap-2 rounded-xl border border-[#e4e0f2] bg-white p-2 ${p.agotado ? "opacity-55" : ""}`}>
                    <span className="w-9 text-center text-2xl">{p.emoji}</span>
                    <span className="min-w-0 flex-1 text-sm"><strong className="block truncate">{p.nombre}</strong><small className="text-[#666]">{p.detalle}</small>{p.agotado && <span className="ml-1 rounded bg-red-100 px-1 text-[10px] font-bold text-red-900">Agotado</span>}</span>
                    <span className="text-sm font-bold">{num(p.precio) > 0 ? fmt(num(p.precio)) : "Consultar"}</span>
                    <span className="flex items-center gap-1">
                      <button type="button" aria-label={`Quitar uno de ${p.nombre}`} disabled={p.agotado} onClick={() => setQty((q) => ({ ...q, [`${ci}-${pi}`]: Math.max(0, (q[`${ci}-${pi}`] ?? 0) - 1) }))} className="size-7 rounded-full border text-sm disabled:opacity-40" style={{ borderColor: color, color }}>−</button>
                      <span className="w-4 text-center text-sm font-bold">{qty[`${ci}-${pi}`] ?? 0}</span>
                      <button type="button" aria-label={`Agregar uno de ${p.nombre}`} disabled={p.agotado} onClick={() => setQty((q) => ({ ...q, [`${ci}-${pi}`]: (q[`${ci}-${pi}`] ?? 0) + 1 }))} className="size-7 rounded-full border text-sm disabled:opacity-40" style={{ borderColor: color, color }}>+</button>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          {total > 0 && (
            <div className="space-y-2 border-t border-[#e4e0f2] p-3 text-sm">
              {delivery && recojo && (
                <div className="flex gap-2">{(["recojo", "delivery"] as const).map((m) => <button key={m} type="button" onClick={() => setModo(m)} aria-pressed={modo === m} className="rounded-lg border px-2 py-1 text-xs font-bold" style={{ borderColor: color, background: modo === m ? color : "#fff", color: modo === m ? "#fff" : color }}>{m === "recojo" ? "Recojo" : "Delivery"}</button>)}</div>
              )}
              {envio > 0 && <p className="flex justify-between"><span>Delivery</span><strong>{fmt(envio)}</strong></p>}
              {modoEf === "delivery" && num(minimo) > 0 && total < num(minimo) && <p className="text-xs text-red-700">Pedido mínimo para delivery: {fmt(num(minimo))}</p>}
              {lista(pagos).length > 0 && <p className="text-xs text-[#555]">Pago: {lista(pagos).join(" · ")}</p>}
            </div>
          )}
          <div className="flex items-center justify-between border-t border-[#e4e0f2] p-3">
            <strong className="text-sm">Total: {fmt(total + envio)}</strong>
            <span className="rounded-lg px-3 py-2 text-sm font-bold text-white" style={{ background: total > 0 && waOk ? "#128c4a" : "#9aa8a0" }}>{waOk ? "Pedir por WhatsApp" : "Falta tu WhatsApp"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
