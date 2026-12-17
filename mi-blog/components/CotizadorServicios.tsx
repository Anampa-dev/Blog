"use client";
import Icon from "@/components/Icon";
import { useState } from "react";

type Item = { desc: string; cant: string; precio: string };
const colores = ["#5a3ae6", "#e11d48", "#0f766e", "#d97706", "#0ea5e9", "#111827"];
const monedas = [{ id: "S/", l: "Soles (S/)" }, { id: "US$", l: "Dólares (US$)" }];

const num = (s: string) => { const n = Number(s.replace(",", ".")); return Number.isFinite(n) && n > 0 ? n : 0; };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export default function CotizadorServicios() {
  const [emisor, setEmisor] = useState("Ana Torres · Diseño web");
  const [cliente, setCliente] = useState("Taller Los Andes");
  const [moneda, setMoneda] = useState("S/");
  const [items, setItems] = useState<Item[]>([
    { desc: "Diseño de página de una sola sección", cant: "1", precio: "450" },
    { desc: "Textos y fotos optimizadas", cant: "1", precio: "150" },
    { desc: "Publicación y configuración", cant: "1", precio: "100" },
  ]);
  const [dcto, setDcto] = useState("0");
  const [conImp, setConImp] = useState(false);
  const [imp, setImp] = useState("18");
  const [validez, setValidez] = useState("15");
  const [condiciones, setCondiciones] = useState("50% al iniciar y 50% al entregar. Entrega estimada: 10 días hábiles.");
  const [contacto, setContacto] = useState("");
  const [copiado, setCopiado] = useState(false);
  const [numero, setNumero] = useState("");
  const [adelanto, setAdelanto] = useState("0");
  const [color, setColor] = useState("#5a3ae6");
  const [aviso, setAviso] = useState("");

  const setI = (i: number, patch: Partial<Item>) => setItems((l) => l.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const filas = items.filter((x) => x.desc.trim() && num(x.cant) > 0 && num(x.precio) > 0);
  const sub = filas.reduce((a, x) => a + num(x.cant) * num(x.precio), 0);
  const pct = Math.min(Math.max(Number(dcto.replace(",", ".")) || 0, 0), 100);
  const descuento = sub * (pct / 100);
  const base = sub - descuento;
  const tasa = Math.min(Math.max(Number(imp.replace(",", ".")) || 0, 0), 100);
  const impuesto = conImp ? base * (tasa / 100) : 0;
  const total = base + impuesto;
  const m = (n: number) => `${moneda} ${n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const dias = Math.max(Math.round(num(validez)), 0);
  const pAdel = Math.min(Math.max(Number(adelanto.replace(",", ".")) || 0, 0), 100);
  const adel = total * (pAdel / 100);
  const saldo = total - adel;
  const incompletas = items.filter((x) => (x.desc.trim() || x.precio.trim()) && !(x.desc.trim() && num(x.cant) > 0 && num(x.precio) > 0)).length;
  const fmt = (d: Date) => d.toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" });
  const vence = () => { const d = new Date(); d.setDate(d.getDate() + dias); return fmt(d); };
  const KEY = "cotizador-borrador";
  const estado = () => ({ emisor, cliente, moneda, items, dcto, conImp, imp, validez, condiciones, contacto, numero, adelanto, color });
  const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(estado())); setAviso("Borrador guardado en este navegador."); } catch { setAviso("No se pudo guardar el borrador."); } };
  const recuperar = () => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) { setAviso("Todavía no hay un borrador guardado."); return; }
      const d = JSON.parse(raw);
      if (typeof d.emisor === "string") setEmisor(d.emisor.slice(0, 60));
      if (typeof d.cliente === "string") setCliente(d.cliente.slice(0, 60));
      if (monedas.some((x) => x.id === d.moneda)) setMoneda(d.moneda);
      if (Array.isArray(d.items)) setItems(d.items.slice(0, 10).map((x: Item) => ({ desc: String(x.desc ?? "").slice(0, 90), cant: String(x.cant ?? "1").slice(0, 6), precio: String(x.precio ?? "").slice(0, 10) })));
      if (typeof d.dcto === "string") setDcto(d.dcto.slice(0, 5));
      if (typeof d.conImp === "boolean") setConImp(d.conImp);
      if (typeof d.imp === "string") setImp(d.imp.slice(0, 5));
      if (typeof d.validez === "string") setValidez(d.validez.slice(0, 3));
      if (typeof d.condiciones === "string") setCondiciones(d.condiciones.slice(0, 240));
      if (typeof d.contacto === "string") setContacto(d.contacto.slice(0, 80));
      if (typeof d.numero === "string") setNumero(d.numero.slice(0, 20));
      if (typeof d.adelanto === "string") setAdelanto(d.adelanto.slice(0, 5));
      if (colores.includes(d.color)) setColor(d.color);
      setAviso("Borrador recuperado.");
    } catch { setAviso("No se pudo recuperar el borrador."); }
  };
  const duplicar = (i: number) => setItems((l) => (l.length >= 10 ? l : [...l.slice(0, i + 1), { ...l[i] }, ...l.slice(i + 1)]));
  const mover = (i: number, d: number) => setItems((l) => { const j = i + d; if (j < 0 || j >= l.length) return l; const c = [...l]; [c[i], c[j]] = [c[j], c[i]]; return c; });

  const texto = () => [
    `*Cotización${numero.trim() ? " " + numero.trim() : ""}${cliente.trim() ? " para " + cliente.trim() : ""}*`,
    emisor.trim(),
    "",
    ...filas.map((x) => `• ${x.desc.trim()} (${num(x.cant)} × ${m(num(x.precio))}) = ${m(num(x.cant) * num(x.precio))}`),
    "",
    ...(pct > 0 ? [`Descuento ${pct}%: -${m(descuento)}`] : []),
    ...(conImp ? [`Impuesto ${tasa}%: ${m(impuesto)}`] : []),
    `*Total: ${m(total)}*`,
    ...(pAdel > 0 ? [`Adelanto ${pAdel}%: ${m(adel)} · Saldo: ${m(saldo)}`] : []),
    ...(dias ? [`Válida hasta el ${vence()}.`] : []),
    ...(condiciones.trim() ? ["", condiciones.trim()] : []),
    ...(contacto.trim() ? [contacto.trim()] : []),
  ].join("\n");

  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto()); setCopiado(true); setTimeout(() => setCopiado(false), 2000); } catch { /* sin permiso */ }
  };

  function descargar() {
    const hoy = fmt(new Date());
    const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Cotización${cliente.trim() ? " - " + esc(cliente.trim()) : ""}</title>
<style>body{--c:${color};font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#1b1b24;max-width:760px;margin:32px auto;padding:0 20px;line-height:1.5}h1{margin:0;font-size:1.8rem;color:var(--c)}.meta{color:#555;margin:4px 0 24px}table{width:100%;border-collapse:collapse}th,td{padding:10px 8px;border-bottom:1px solid #e4e0f2;text-align:left}th{background:var(--c);color:#fff}td.n,th.n{text-align:right;white-space:nowrap}.tot td{border:0}.total td{font-size:1.2rem;font-weight:700;border-top:2px solid var(--c)}.pago td{border:0;color:#444}.nota{margin-top:24px;color:#444}button{margin-top:24px;padding:10px 18px;font:inherit;font-weight:700;cursor:pointer}@media print{button{display:none}}</style></head><body>
<h1>Cotización${numero.trim() ? " " + esc(numero.trim()) : ""}</h1><p class="meta">${esc(emisor.trim())}<br>Para: ${esc(cliente.trim() || "—")}<br>Fecha: ${hoy}${dias ? `<br>Válida hasta el ${vence()}` : ""}</p>
<table><thead><tr><th>Descripción</th><th class="n">Cant.</th><th class="n">Precio</th><th class="n">Importe</th></tr></thead><tbody>
${filas.map((x) => `<tr><td>${esc(x.desc.trim())}</td><td class="n">${num(x.cant)}</td><td class="n">${m(num(x.precio))}</td><td class="n">${m(num(x.cant) * num(x.precio))}</td></tr>`).join("\n")}
</tbody><tfoot>
<tr class="tot"><td colspan="3" class="n">Subtotal</td><td class="n">${m(sub)}</td></tr>
${pct > 0 ? `<tr class="tot"><td colspan="3" class="n">Descuento ${pct}%</td><td class="n">-${m(descuento)}</td></tr>` : ""}
${conImp ? `<tr class="tot"><td colspan="3" class="n">Impuesto ${tasa}%</td><td class="n">${m(impuesto)}</td></tr>` : ""}
<tr class="total"><td colspan="3" class="n">Total</td><td class="n">${m(total)}</td></tr>
${pAdel > 0 ? `<tr class="pago"><td colspan="3" class="n">Adelanto ${pAdel}% al iniciar</td><td class="n">${m(adel)}</td></tr><tr class="pago"><td colspan="3" class="n">Saldo al entregar</td><td class="n">${m(saldo)}</td></tr>` : ""}</tfoot></table>
${condiciones.trim() ? `<p class="nota"><strong>Condiciones:</strong> ${esc(condiciones.trim())}</p>` : ""}
${contacto.trim() ? `<p class="nota">${esc(contacto.trim())}</p>` : ""}
<button onclick="window.print()">Imprimir o guardar como PDF</button></body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    Object.assign(document.createElement("a"), { href: url, download: `cotizacion${numero.trim() ? "-" + numero.trim().replace(/[^\w-]+/g, "") : ""}.html` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={guardar} className="px-btn !py-2 text-sm">Guardar borrador</button>
          <button type="button" onClick={recuperar} className="px-btn !py-2 text-sm">Recuperar borrador</button>
          {aviso && <span role="status" className="text-sm text-subtle">{aviso}</span>}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block"><span className="hud text-lg text-subtle">Quién cotiza</span><input className="field" value={emisor} maxLength={60} onChange={(e) => setEmisor(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Para quién</span><input className="field" value={cliente} maxLength={60} onChange={(e) => setCliente(e.target.value)} /></label>
        </div>
        <label className="block sm:max-w-xs"><span className="hud text-lg text-subtle">Número de cotización (opcional)</span><input className="field" value={numero} maxLength={20} placeholder="COT-001" onChange={(e) => setNumero(e.target.value)} /></label>
        <div className="flex flex-wrap items-center gap-2">
          <span className="hud text-lg text-subtle">Moneda</span>
          {monedas.map((x) => <button key={x.id} type="button" className={`chip ${moneda === x.id ? "on" : ""}`} aria-pressed={moneda === x.id} onClick={() => setMoneda(x.id)}>{x.l}</button>)}
        </div>
        <div className="space-y-3">
          <p className="hud text-lg text-subtle">Qué incluye</p>
          {items.map((x, i) => (
            <div key={i} className="px-card grid grid-cols-[1fr_auto] items-start gap-2 p-3">
              <div className="min-w-0 space-y-1">
                <input className="field" aria-label="Descripción" placeholder="Descripción del servicio" value={x.desc} maxLength={90} onChange={(e) => setI(i, { desc: e.target.value })} />
                <div className="grid grid-cols-2 gap-2">
                  <input className="field" aria-label="Cantidad" inputMode="decimal" placeholder="Cant." value={x.cant} maxLength={6} onChange={(e) => setI(i, { cant: e.target.value })} />
                  <input className="field" aria-label="Precio unitario" inputMode="decimal" placeholder="Precio" value={x.precio} maxLength={10} onChange={(e) => setI(i, { precio: e.target.value })} />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <button type="button" aria-label="Quitar" onClick={() => setItems((l) => l.filter((_, j) => j !== i))} className="px-btn !px-3 !py-1">✕</button>
                <button type="button" aria-label="Duplicar línea" onClick={() => duplicar(i)} className="px-btn !px-3 !py-1">⧉</button>
                <button type="button" aria-label="Subir línea" disabled={i === 0} onClick={() => mover(i, -1)} className="px-btn !px-3 !py-1">↑</button>
                <button type="button" aria-label="Bajar línea" disabled={i === items.length - 1} onClick={() => mover(i, 1)} className="px-btn !px-3 !py-1">↓</button>
              </div>
            </div>
          ))}
          {items.length < 10 && <button type="button" onClick={() => setItems((l) => [...l, { desc: "", cant: "1", precio: "" }])} className="px-btn !py-2 text-sm">+ Agregar línea</button>}
          {incompletas > 0 && <p role="status" className="text-sm text-red-500">{incompletas === 1 ? "Una línea está incompleta y no aparecerá" : `${incompletas} líneas están incompletas y no aparecerán`}: necesita descripción, cantidad y precio mayores a cero.</p>}
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          <label className="block"><span className="hud text-lg text-subtle">Adelanto %</span><input className="field" inputMode="decimal" value={adelanto} maxLength={5} onChange={(e) => setAdelanto(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Descuento %</span><input className="field" inputMode="decimal" value={dcto} maxLength={5} onChange={(e) => setDcto(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Válida (días)</span><input className="field" inputMode="numeric" value={validez} maxLength={3} onChange={(e) => setValidez(e.target.value)} /></label>
          <div className="block"><span className="hud text-lg text-subtle">Impuesto</span>
            <div className="mt-1 flex items-center gap-2"><label className="flex items-center gap-1 text-sm"><input type="checkbox" checked={conImp} onChange={(e) => setConImp(e.target.checked)} /> Sumar</label>
              <input className="field !w-16" aria-label="Porcentaje de impuesto" inputMode="decimal" value={imp} maxLength={5} onChange={(e) => setImp(e.target.value)} disabled={!conImp} />%</div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="hud text-lg text-subtle">Color del documento</span>
          {colores.map((c) => <button key={c} type="button" onClick={() => setColor(c)} aria-label={`Color ${c}`} aria-pressed={color === c} className="size-8 rounded-full border-2 border-fg" style={{ background: c, outline: color === c ? "3px solid var(--accent)" : "none", outlineOffset: 2 }} />)}
        </div>
        <label className="block"><span className="hud text-lg text-subtle">Condiciones (pago, plazo)</span><textarea className="field min-h-20" value={condiciones} maxLength={240} onChange={(e) => setCondiciones(e.target.value)} /></label>
        <label className="block"><span className="hud text-lg text-subtle">Contacto (opcional)</span><input className="field" value={contacto} maxLength={80} onChange={(e) => setContacto(e.target.value)} placeholder="WhatsApp 999 999 999" /></label>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={descargar} disabled={filas.length === 0} className="px-btn primary">Descargar cotización ↓</button>
          <button type="button" onClick={copiar} disabled={filas.length === 0} className="px-btn">{copiado ? "¡Copiado!" : <><Icon name="copy" className="size-4" /> Copiar para WhatsApp</>}</button>
        </div>
        <p className="text-sm text-subtle">Se genera en tu navegador: nada se envía a un servidor. Abre el archivo y usa «Imprimir o guardar como PDF». El impuesto es opcional y editable; confirma con tu contador qué corresponde a tu caso.</p>
      </div>

      <div className="mx-auto w-full max-w-md lg:sticky lg:top-24">
        <p className="hud mb-2 text-center text-lg text-subtle">Vista previa en vivo</p>
        <div className="rounded-2xl border-2 border-fg bg-white p-5 text-[#1b1b24] shadow-[6px_6px_0_var(--shadow)]">
          <p className="text-2xl font-bold" style={{ color }}>Cotización{numero.trim() ? ` ${numero}` : ""}</p>
          <p className="mb-4 text-sm text-[#555]">{emisor}<br />Para: {cliente || "—"}{dias ? <><br />Válida por {dias} días (hasta el {vence()})</> : null}</p>
          {filas.length === 0 ? <p className="text-sm text-[#555]">Agrega una línea con descripción, cantidad y precio.</p> : (
            <table className="w-full text-sm">
              <thead><tr className="text-left text-white" style={{ background: color }}><th className="p-1.5">Descripción</th><th className="p-1.5 text-right">Importe</th></tr></thead>
              <tbody>{filas.map((x, i) => <tr key={i} className="border-b border-[#e4e0f2]"><td className="p-1.5">{x.desc}<span className="block text-xs text-[#777]">{num(x.cant)} × {m(num(x.precio))}</span></td><td className="p-1.5 text-right whitespace-nowrap">{m(num(x.cant) * num(x.precio))}</td></tr>)}</tbody>
            </table>
          )}
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{m(sub)}</dd></div>
            {pct > 0 && <div className="flex justify-between"><dt>Descuento {pct}%</dt><dd>-{m(descuento)}</dd></div>}
            {conImp && <div className="flex justify-between"><dt>Impuesto {tasa}%</dt><dd>{m(impuesto)}</dd></div>}
            <div className="flex justify-between border-t-2 pt-2 text-lg font-bold" style={{ borderColor: color }}><dt>Total</dt><dd>{m(total)}</dd></div>
            {pAdel > 0 && <><div className="flex justify-between text-[#444]"><dt>Adelanto {pAdel}% al iniciar</dt><dd>{m(adel)}</dd></div><div className="flex justify-between text-[#444]"><dt>Saldo al entregar</dt><dd>{m(saldo)}</dd></div></>}
          </dl>
          {condiciones.trim() && <p className="mt-3 text-xs text-[#555]"><strong>Condiciones:</strong> {condiciones}</p>}
        </div>
      </div>
    </div>
  );
}
