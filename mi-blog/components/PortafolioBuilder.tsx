"use client";
import { useState } from "react";

type Proy = { titulo: string; detalle: string; etiquetas: string; enlace: string; estado: string };
type Exp = { cargo: string; lugar: string; periodo: string; detalle: string };
const estados = ["", "En producción", "En desarrollo", "Prototipo"];
type Stat = { numero: string; etiqueta: string };
const colores = ["#7c62ff", "#e11d48", "#0f766e", "#d97706", "#0ea5e9", "#84cc16", "#ec4899", "#111827"];
const emojis = ["🎮", "🚀", "💻", "🎨", "📚", "🧠"];
/** Reduce una foto elegida a un cuadrado de 480 px dentro del navegador, para incluirla en el archivo sin servidor. */
function fotoCuadrada(file: File, ok: (dataUrl: string) => void, fail: (m: string) => void) {
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { fail("Elige una foto JPG, PNG o WebP."); return; }
  if (file.size > 12 * 1024 * 1024) { fail("La foto pesa más de 12 MB. Elige una más liviana."); return; }
  const url = URL.createObjectURL(file); const img = new Image();
  img.onload = () => {
    const lado = Math.min(img.width, img.height); const cv = document.createElement("canvas"); cv.width = cv.height = 480;
    cv.getContext("2d")?.drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 480, 480);
    ok(cv.toDataURL("image/jpeg", 0.82)); URL.revokeObjectURL(url);
  };
  img.onerror = () => { fail("No se pudo leer esa foto."); URL.revokeObjectURL(url); };
  img.src = url;
}
const ejemplos = [
  { id: "diseno", l: "Diseño", nombre: "Ana Torres", rol: "Estudiante de diseño que aprende a programar", sobre: "Me gusta convertir ideas en cosas que se puedan usar. Estoy buscando mis primeras prácticas.", skills: "Figma, HTML y CSS, Redacción", proys: [{ titulo: "Carta digital de una cafetería", detalle: "Diseñé la carta con pedidos por WhatsApp.", etiquetas: "Web, Diseño" }] },
  { id: "datos", l: "Datos", nombre: "Luis Rojas", rol: "Analista de datos junior", sobre: "Convierto hojas de cálculo desordenadas en respuestas claras para decidir mejor.", skills: "Excel, SQL, Power BI", proys: [{ titulo: "Análisis de ventas de una tienda", detalle: "Limpié y analicé un año de ventas para encontrar los productos que más rotan.", etiquetas: "SQL, Excel" }] },
  { id: "oficio", l: "Oficio o servicio", nombre: "Rosa Quispe", rol: "Pastelera y repostera por encargo", sobre: "Preparo tortas y postres para celebraciones en casa, con recetas propias.", skills: "Tortas personalizadas, Postres fríos, Atención al cliente", proys: [{ titulo: "Torta de cumpleaños temática", detalle: "Diseño y preparación de una torta de tres pisos para 40 personas.", etiquetas: "Pastelería" }] },
];
const lista = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);

export default function PortafolioBuilder() {
  const [nombre, setNombre] = useState("Ana Torres");
  const [rol, setRol] = useState("Estudiante de diseño que aprende a programar");
  const [sobre, setSobre] = useState("Me gusta convertir ideas en cosas que se puedan usar. Estoy buscando mis primeras prácticas y proyectos reales.");
  const [emoji, setEmoji] = useState(emojis[0]);
  const [color, setColor] = useState(colores[0]);
  const [tema, setTema] = useState<"oscuro" | "claro" | "auto">("oscuro");
  const [disponible, setDisponible] = useState("");
  const [foto, setFoto] = useState("");
  const [fotoLocal, setFotoLocal] = useState("");
  const [msgFoto, setMsgFoto] = useState("");
  const [aviso, setAviso] = useState("");
  const [exps, setExps] = useState<Exp[]>([{ cargo: "", lugar: "", periodo: "", detalle: "" }]);
  const [formacion, setFormacion] = useState("");
  const [stats, setStats] = useState<Stat[]>([{ numero: "3", etiqueta: "proyectos" }, { numero: "2", etiqueta: "años de práctica" }]);
  const [skills, setSkills] = useState("Figma, HTML y CSS, Redacción, Excel");
  const [proys, setProys] = useState<Proy[]>([
    { titulo: "Carta digital de una cafetería", detalle: "Diseñé y armé la carta con pedidos por WhatsApp.", etiquetas: "Web, Diseño", enlace: "", estado: "" },
    { titulo: "Afiches para un evento", detalle: "Serie de piezas para redes e impresión.", etiquetas: "Diseño", enlace: "", estado: "" },
  ]);
  const [wa, setWa] = useState("");
  const [email, setEmail] = useState("");
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const setP = (i: number, patch: Partial<Proy>) => setProys((l) => l.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const setS = (i: number, patch: Partial<Stat>) => setStats((l) => l.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const setE = (i: number, patch: Partial<Exp>) => setExps((l) => l.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const experiencia = exps.filter((x) => x.cargo.trim());
  const proyectos = proys.filter((p) => p.titulo.trim());
  const habil = lista(skills);

  const KEY = "portafolio-builder-borrador";
  const aplicar = (e: (typeof ejemplos)[number]) => {
    setNombre(e.nombre); setRol(e.rol); setSobre(e.sobre); setSkills(e.skills);
    setProys(e.proys.map((p) => ({ ...p, enlace: "", estado: "" }))); setAviso(`Cargué un ejemplo de ${e.l.toLowerCase()}. Cambia todo por tus datos reales.`);
  };
  const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify({ nombre, rol, sobre, emoji, color, tema, disponible, foto, fotoLocal, exps, formacion, stats, skills, proys, wa, email, github, linkedin })); setAviso("Borrador guardado en este navegador."); } catch { setAviso("No se pudo guardar (la foto puede ser muy pesada)."); } };
  const recuperar = () => {
    try {
      const raw = localStorage.getItem(KEY); if (!raw) { setAviso("Todavía no hay un borrador guardado."); return; }
      const d = JSON.parse(raw); const t = (x: unknown, n: number) => (typeof x === "string" ? x.slice(0, n) : "");
      setNombre(t(d.nombre, 40)); setRol(t(d.rol, 80)); setSobre(t(d.sobre, 280)); setSkills(t(d.skills, 160)); setDisponible(t(d.disponible, 80)); setFoto(t(d.foto, 200)); setFormacion(t(d.formacion, 200));
      setWa(t(d.wa, 15)); setEmail(t(d.email, 60)); setGithub(t(d.github, 40)); setLinkedin(t(d.linkedin, 60));
      if (emojis.includes(d.emoji)) setEmoji(d.emoji); if (/^#[0-9a-f]{6}$/i.test(d.color)) setColor(d.color); if (["oscuro", "claro", "auto"].includes(d.tema)) setTema(d.tema);
      if (typeof d.fotoLocal === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.fotoLocal)) setFotoLocal(d.fotoLocal);
      if (Array.isArray(d.exps)) setExps(d.exps.slice(0, 3).map((x: Exp) => ({ cargo: t(x?.cargo, 60), lugar: t(x?.lugar, 50), periodo: t(x?.periodo, 30), detalle: t(x?.detalle, 140) })));
      if (Array.isArray(d.stats)) setStats(d.stats.slice(0, 3).map((x: Stat) => ({ numero: t(x?.numero, 6), etiqueta: t(x?.etiqueta, 24) })));
      if (Array.isArray(d.proys)) setProys(d.proys.slice(0, 4).map((x: Proy) => ({ titulo: t(x?.titulo, 40), detalle: t(x?.detalle, 110), etiquetas: t(x?.etiquetas, 50), enlace: t(x?.enlace, 200), estado: estados.includes(x?.estado) ? x.estado : "" })));
      setAviso("Borrador recuperado.");
    } catch { setAviso("No se pudo recuperar el borrador."); }
  };
  const pendientes = [
    nombre.trim() === "Ana Torres" || nombre.trim() === "" ? "Cambia el nombre de ejemplo por el tuyo." : "",
    sobre.trim().length < 40 ? "Cuenta un poco más sobre ti (al menos una o dos frases)." : "",
    proyectos.length === 0 ? "Agrega al menos un proyecto." : "",
    proyectos.some((p) => !/^https?:\/\//.test(p.enlace)) && proyectos.length > 0 ? "Hay proyectos sin enlace: está bien, pero si tienen uno, súmalo." : "",
    !wa.replace(/\D/g, "") && !email && !github && !linkedin ? "Agrega al menos una forma de contacto, o nadie podrá escribirte." : "",
  ].filter(Boolean);

  async function descargar() {
    setErr(""); setBusy(true);
    try {
      const html = await (await fetch("/descargas/plantilla-portafolio-pixel.html")).text();
      const cfg = {
        nombre: nombre.trim() || "Tu Nombre", rol: rol.trim(), sobre: sobre.trim(), disponible: disponible.trim(), foto: fotoLocal || (/^https?:\/\//.test(foto.trim()) ? foto.trim() : ""), emoji, color, tema,
        stats: stats.filter((s) => s.numero.trim() && s.etiqueta.trim()).map((s) => ({ numero: s.numero.trim(), etiqueta: s.etiqueta.trim() })),
        habilidades: habil,
        experiencia: experiencia.map((x) => ({ cargo: x.cargo.trim(), lugar: x.lugar.trim(), periodo: x.periodo.trim(), detalle: x.detalle.trim() })),
        proyectos: proyectos.map((p) => ({ titulo: p.titulo.trim(), detalle: p.detalle.trim(), etiquetas: lista(p.etiquetas), estado: p.estado, enlace: p.enlace.trim() })),
        formacion: lista(formacion.replace(/\n/g, ",")),
        contacto: { email: email.trim(), whatsapp: wa.replace(/\D/g, ""), github: github.trim().replace(/^@/, ""), linkedin: linkedin.trim().replace(/^@/, "") },
      };
      const json = JSON.stringify(cfg, null, 2).replace(/</g, "\\u003c");
      const out = html.replace(/const CONFIG = \{[\s\S]*?\n\};/, () => `const CONFIG = ${json};`);
      if (out === html) throw new Error("plantilla");
      const url = URL.createObjectURL(new Blob([out], { type: "text/html" }));
      Object.assign(document.createElement("a"), { href: url, download: "mi-portafolio.html" }).click();
      URL.revokeObjectURL(url);
    } catch { setErr("No se pudo generar el archivo. Descarga la plantilla base e inténtalo de nuevo."); }
    setBusy(false);
  }

  const oscuro = tema === "oscuro" || tema === "auto";
  const fondo = oscuro ? "#12111f" : "#f6f4ff";
  const panel = oscuro ? "#1d1b33" : "#ffffff";
  const texto = oscuro ? "#f4f2ff" : "#1b1b24";
  const suave = oscuro ? "#b9b4dc" : "#55526e";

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
          <label className="block"><span className="hud text-lg text-subtle">Tu nombre</span><input className="field" value={nombre} maxLength={40} onChange={(e) => setNombre(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Qué haces, en pocas palabras</span><input className="field" value={rol} maxLength={80} onChange={(e) => setRol(e.target.value)} /></label>
        </div>
        <label className="block"><span className="hud text-lg text-subtle">Sobre ti</span><textarea className="field min-h-24" value={sobre} maxLength={280} onChange={(e) => setSobre(e.target.value)} /></label>

        <label className="block"><span className="hud text-lg text-subtle">Disponibilidad (opcional)</span><input className="field" value={disponible} maxLength={80} placeholder="Disponible para prácticas desde marzo" onChange={(e) => setDisponible(e.target.value)} /></label>
        <div className="px-card p-3 text-sm">
          <label className="block"><span className="font-bold">Sube tu foto (opcional)</span>
            <input type="file" accept="image/png,image/jpeg,image/webp" className="mt-1 block w-full text-xs" onChange={(e) => { setMsgFoto(""); const f = e.target.files?.[0]; if (f) fotoCuadrada(f, setFotoLocal, setMsgFoto); e.target.value = ""; }} /></label>
          {fotoLocal && <button type="button" onClick={() => setFotoLocal("")} className="mt-1 text-xs font-bold underline underline-offset-4">Quitar foto</button>}
          {msgFoto && <p role="alert" className="mt-1 text-xs text-red-500">{msgFoto}</p>}
          <p className="mt-1 text-xs text-subtle">Se recorta en cuadrado y se incluye en tu archivo; no se sube a ningún servidor. Si prefieres, usa un enlace abajo.</p>
        </div>
        <label className="block"><span className="hud text-lg text-subtle">…o enlace a tu foto (opcional)</span><input className="field" inputMode="url" value={foto} maxLength={200} placeholder="https://… (si no, se usa el avatar)" onChange={(e) => setFoto(e.target.value)} /></label>

        <div className="flex flex-wrap items-center gap-3">
          <span className="hud text-lg text-subtle">Avatar</span>
          {emojis.map((e) => <button key={e} type="button" onClick={() => setEmoji(e)} aria-pressed={emoji === e} aria-label={`Avatar ${e}`} className={`chip !px-2 ${emoji === e ? "on" : ""}`}>{e}</button>)}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="hud text-lg text-subtle">Color</span>
          {colores.map((c) => <button key={c} type="button" onClick={() => setColor(c)} aria-label={`Color ${c}`} aria-pressed={color === c} className="size-8 rounded-full border-2 border-fg" style={{ background: c, outline: color === c ? "3px solid var(--accent)" : "none", outlineOffset: 2 }} />)}
          <span className="hud ml-2 text-lg text-subtle">Tema</span>
          {(["oscuro", "claro", "auto"] as const).map((t) => <button key={t} type="button" onClick={() => setTema(t)} aria-pressed={tema === t} className={`chip ${tema === t ? "on" : ""}`}>{t === "oscuro" ? "Oscuro" : t === "claro" ? "Claro" : "Según el dispositivo"}</button>)}
        </div>

        <div className="space-y-2">
          <p className="hud text-lg text-subtle">Tus números (opcional)</p>
          {stats.map((s, i) => (
            <div key={i} className="grid grid-cols-[80px_1fr] gap-2">
              <input className="field" aria-label="Número" value={s.numero} maxLength={6} onChange={(e) => setS(i, { numero: e.target.value })} />
              <input className="field" aria-label="Qué cuenta" value={s.etiqueta} maxLength={24} onChange={(e) => setS(i, { etiqueta: e.target.value })} />
            </div>
          ))}
          <p className="text-xs text-subtle">Escribe solo números que sean verdad: proyectos hechos, años de práctica, cursos terminados.</p>
        </div>
        <label className="block"><span className="hud text-lg text-subtle">Habilidades (separadas por coma)</span><input className="field" value={skills} maxLength={160} onChange={(e) => setSkills(e.target.value)} /></label>

        <div className="space-y-3">
          <p className="hud text-lg text-subtle">Trayectoria (opcional)</p>
          {exps.map((x, i) => (
            <div key={i} className="px-card grid grid-cols-[1fr_auto] items-start gap-2 p-3">
              <div className="min-w-0 space-y-1">
                <input className="field" aria-label="Cargo o actividad" placeholder="Cargo, práctica o proyecto propio" value={x.cargo} maxLength={60} onChange={(e) => setE(i, { cargo: e.target.value })} />
                <div className="grid gap-1 sm:grid-cols-2">
                  <input className="field" aria-label="Lugar" placeholder="Dónde" value={x.lugar} maxLength={50} onChange={(e) => setE(i, { lugar: e.target.value })} />
                  <input className="field" aria-label="Periodo" placeholder="2024 – Actualidad" value={x.periodo} maxLength={30} onChange={(e) => setE(i, { periodo: e.target.value })} />
                </div>
                <input className="field" aria-label="Qué hiciste" placeholder="Qué hiciste y qué lograste" value={x.detalle} maxLength={140} onChange={(e) => setE(i, { detalle: e.target.value })} />
              </div>
              <button type="button" aria-label="Quitar experiencia" onClick={() => setExps((l) => l.filter((_, j) => j !== i))} className="px-btn !px-3 !py-2">✕</button>
            </div>
          ))}
          {exps.length < 3 && <button type="button" onClick={() => setExps((l) => [...l, { cargo: "", lugar: "", periodo: "", detalle: "" }])} className="px-btn !py-2 text-sm">+ Agregar experiencia</button>}
          <p className="text-xs text-subtle">Incluye solo lo que de verdad hiciste. Los proyectos propios también cuentan como experiencia.</p>
        </div>

        <div className="space-y-3">
          <p className="hud text-lg text-subtle">Proyectos</p>
          {proys.map((p, i) => (
            <div key={i} className="px-card grid grid-cols-[1fr_auto] items-start gap-2 p-3">
              <div className="min-w-0 space-y-1">
                <input className="field" aria-label="Título del proyecto" placeholder="Título" value={p.titulo} maxLength={40} onChange={(e) => setP(i, { titulo: e.target.value })} />
                <input className="field" aria-label="Qué hace" placeholder="Qué hace y qué resolvió" value={p.detalle} maxLength={110} onChange={(e) => setP(i, { detalle: e.target.value })} />
                <input className="field" aria-label="Etiquetas" placeholder="Etiquetas, separadas por coma" value={p.etiquetas} maxLength={50} onChange={(e) => setP(i, { etiquetas: e.target.value })} />
                <select className="field" aria-label="Estado del proyecto" value={p.estado} onChange={(e) => setP(i, { estado: e.target.value })}>
                  {estados.map((e) => <option key={e} value={e}>{e || "Estado (opcional)"}</option>)}
                </select>
                <input className="field" aria-label="Enlace" inputMode="url" placeholder="https://… (opcional)" value={p.enlace} maxLength={200} onChange={(e) => setP(i, { enlace: e.target.value })} />
              </div>
              <button type="button" aria-label="Quitar proyecto" onClick={() => setProys((l) => l.filter((_, j) => j !== i))} className="px-btn !px-3 !py-2">✕</button>
            </div>
          ))}
          {proys.length < 4 && <button type="button" onClick={() => setProys((l) => [...l, { titulo: "", detalle: "", etiquetas: "", enlace: "", estado: "" }])} className="px-btn !py-2 text-sm">+ Agregar proyecto</button>}
        </div>

        <label className="block"><span className="hud text-lg text-subtle">Formación (separada por coma)</span><input className="field" value={formacion} maxLength={200} placeholder="Diseño Gráfico, Instituto X 2025, Curso de Excel" onChange={(e) => setFormacion(e.target.value)} /></label>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block"><span className="hud text-lg text-subtle">WhatsApp (con país)</span><input className="field" inputMode="numeric" placeholder="51999999999" value={wa} maxLength={15} onChange={(e) => setWa(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Correo (se verá en tu página)</span><input className="field" type="email" value={email} maxLength={60} onChange={(e) => setEmail(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Usuario de GitHub</span><input className="field" value={github} maxLength={40} onChange={(e) => setGithub(e.target.value)} /></label>
          <label className="block"><span className="hud text-lg text-subtle">Usuario de LinkedIn</span><input className="field" value={linkedin} maxLength={60} onChange={(e) => setLinkedin(e.target.value)} /></label>
        </div>

        {pendientes.length > 0 && (
          <div className="px-card p-3 text-sm" role="status">
            <p className="font-bold">Antes de publicar</p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5 text-muted">{pendientes.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        )}
        <button type="button" onClick={descargar} disabled={busy} className="px-btn primary w-full">{busy ? "Generando…" : "Descargar mi portafolio ↓"}</button>
        {err && <p role="alert" className="text-sm text-red-500">{err}</p>}
        <p className="text-sm text-subtle">Se genera en tu navegador: tus datos no se envían a ningún servidor. Lo que escribas en contacto será público cuando publiques el archivo.</p>
      </div>

      <div className="mx-auto w-full max-w-md lg:sticky lg:top-24">
        <p className="hud mb-2 text-center text-lg text-subtle">Vista previa en vivo</p>
        <div className="overflow-hidden border-4 shadow-[6px_6px_0_var(--shadow)]" style={{ background: fondo, color: texto, borderColor: texto, fontFamily: '"Courier New", monospace' }}>
          <div className="flex items-center justify-between px-4 py-2 text-sm font-bold" style={{ background: panel, borderBottom: `3px solid ${texto}` }}><span className="truncate">&gt; {nombre || "Tu Nombre"}</span><span style={{ color: suave }}>Sobre · Proyectos</span></div>
          <div className="flex items-center gap-4 p-4">
            <div className="grid size-20 shrink-0 place-items-center overflow-hidden text-4xl" style={{ background: color, border: `4px solid ${texto}`, boxShadow: `4px 4px 0 ${texto}` }}>{fotoLocal ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={fotoLocal} alt="" className="size-full object-cover" />
                </>
              ) : emoji}</div>
            <div className="min-w-0">
              <span className="inline-block px-2 text-xs font-bold text-white" style={{ background: color, border: `2px solid ${texto}` }}>NIVEL 1 · LISTO PARA JUGAR</span>
              <p className="mt-1 text-2xl font-bold leading-tight">{nombre || "Tu Nombre"}</p>
              <p className="text-sm" style={{ color: suave }}>{rol}</p>
            </div>
          </div>
          {disponible.trim() && <p className="mx-4 mb-4 inline-block px-2 py-0.5 text-xs font-bold" style={{ background: panel, border: `2px solid ${texto}` }}><span style={{ color: "#3ddc84" }}>■</span> {disponible}</p>}
          <div className="px-4 pb-4 text-sm"><p className="font-bold"><span style={{ color }}>▸</span> Sobre mí</p><p className="mt-1" style={{ color: suave }}>{sobre}</p></div>
          {stats.some((s) => s.numero.trim() && s.etiqueta.trim()) && (
            <div className="grid grid-cols-2 gap-2 px-4 pb-4">
              {stats.filter((s) => s.numero.trim() && s.etiqueta.trim()).map((s, i) => <div key={i} className="p-2" style={{ background: panel, border: `3px solid ${texto}` }}><b className="block text-xl" style={{ color }}>{s.numero}</b><span className="text-xs" style={{ color: suave }}>{s.etiqueta}</span></div>)}
            </div>
          )}
          {habil.length > 0 && <ul className="flex flex-wrap gap-1.5 px-4 pb-4 text-xs font-bold">{habil.map((h, i) => <li key={i} className="px-2" style={{ background: panel, border: `2px solid ${texto}` }}>{h}</li>)}</ul>}
          {experiencia.length > 0 && (
            <div className="px-4 pb-4 text-sm">
              <p className="mb-2 font-bold"><span style={{ color }}>▸</span> Trayectoria</p>
              <div className="space-y-2">
                {experiencia.map((x, i) => (
                  <div key={i} className="p-2" style={{ background: panel, border: `3px solid ${texto}` }}>
                    <p className="font-bold">{x.cargo}</p>
                    <p className="text-xs font-bold" style={{ color }}>{[x.lugar, x.periodo].filter(Boolean).join(" · ")}</p>
                    {x.detalle && <p className="text-xs" style={{ color: suave }}>{x.detalle}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="grid gap-2 px-4 pb-4">
            {proyectos.map((p, i) => (
              <div key={i} className="p-3" style={{ background: panel, border: `3px solid ${texto}`, boxShadow: `4px 4px 0 ${texto}` }}>
                {p.estado && <span className="mb-1 inline-block px-1.5 text-xs font-bold text-white" style={{ background: color, border: `2px solid ${texto}` }}>{p.estado}</span>}
                <p className="font-bold">{p.titulo}</p>
                {lista(p.etiquetas).length > 0 && <p className="text-xs" style={{ color: suave }}>{lista(p.etiquetas).join(" · ")}</p>}
                <p className="mt-1 text-sm" style={{ color: suave }}>{p.detalle}</p>
                {/^https?:\/\//.test(p.enlace) && <p className="mt-1 text-sm font-bold" style={{ color }}>Ver proyecto →</p>}
              </div>
            ))}
          </div>
          {lista(formacion).length > 0 && <ul className="flex flex-wrap gap-1.5 px-4 pb-4 text-xs font-bold">{lista(formacion).map((f, i) => <li key={i} className="px-2" style={{ background: panel, border: `2px solid ${texto}` }}>{f}</li>)}</ul>}
          <div className="flex flex-wrap gap-2 px-4 pb-4 text-xs font-bold text-white">
            {[wa.replace(/\D/g, "") && "WhatsApp", email && "Correo", github && "GitHub", linkedin && "LinkedIn"].filter(Boolean).map((t) => <span key={String(t)} className="px-3 py-1" style={{ background: color, border: `3px solid ${texto}` }}>{t}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
