/**
 * Primitivas de pixel art en SVG.
 * Cada carácter de una fila es un pixel; "." es transparente.
 * Los tramos del mismo color se unen en un solo <rect> para aligerar el DOM.
 */

export type Palette = Record<string, string>;

export function Pixels({
  rows,
  palette,
  x = 0,
  y = 0,
  className,
}: {
  rows: string[];
  palette: Palette;
  x?: number;
  y?: number;
  className?: string;
}) {
  const rects: React.ReactNode[] = [];
  rows.forEach((row, j) => {
    let i = 0;
    while (i < row.length) {
      const ch = row[i];
      if (ch === "." || !palette[ch]) {
        i++;
        continue;
      }
      let k = i;
      while (k < row.length && row[k] === ch) k++;
      rects.push(<rect key={`${j}-${i}`} x={x + i} y={y + j} width={k - i} height={1} fill={palette[ch]} />);
      i = k;
    }
  });
  return <g className={className}>{rects}</g>;
}

/** Rectángulo en coordenadas de pixel. */
export function R({
  x,
  y,
  w,
  h,
  f,
  className,
  style,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  f: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return <rect x={x} y={y} width={w} height={h} fill={f} className={className} style={style} />;
}

/** Generador pseudoaleatorio determinista: misma escena en servidor y cliente. */
export function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Paleta del mundo ── */
export const C = {
  ink: "#0e0b2a",
  night: "#1b1650",
  violet: "#5a3ae6",
  violetLight: "#7b61ff",
  violetDark: "#3a24b0",
  lime: "#c8f031",
  yellow: "#ffd23f",
  warm: "#ffe9a8",
  orange: "#ff8a3d",
  red: "#ff4f6d",
  pink: "#ff8fb1",
  cyan: "#4cc9f0",
  white: "#f4f1ff",
  gray: "#8a86b3",
  steel: "#2d2a5a",
  shelf: "#3a2f8f",
  wood: "#7b4a2a",
  woodLight: "#c98b5b",
  skin: "#e8b893",
  skinShade: "#d49c78",
  hair: "#3a2418",
  hairLight: "#5c3a26",
  sky: "var(--px-sky)",
  sky2: "var(--px-sky-2)",
  bldg: "var(--px-bldg)",
  street: "var(--px-street)",
  wall: "var(--px-wall)",
  floor: "var(--px-floor)",
};

/* ── Avatar de Gustavo (12 × 19) ── */
const avatarRows = [
  "...hh.hhh...",
  "..hhhhhhhhh.",
  ".hhHhhhHhhh.",
  ".hhsssssshh.",
  ".hskssssksh.",
  "..ssssssss..",
  "..sssccsss..",
  "...dssssd...",
  "....dddd....",
  "..vvvllvvv..",
  ".vvvvllvvvv.",
  "svvvvllvvvvs",
  "svvvvllvvvvs",
  "svvvvwwvvvvs",
  ".vvvvvvvvvv.",
  ".eeeeeeeeee.",
  ".eeee..eeee.",
  ".eeee..eeee.",
  ".kkkk..kkkk.",
];

const avatarPalette: Palette = {
  g: C.yellow, // marco de los lentes
  h: C.hair,
  H: C.hairLight,
  s: C.skin,
  d: C.skinShade,
  k: C.ink,
  c: "#b0675a",
  v: C.violet,
  l: C.lime,
  w: C.white,
  e: C.steel,
};

/** Lentes redondos (filas 3 a 5 de la cara); los ojos quedan dentro. */
const glassesRows: Record<number, string> = {
  3: ".hgggssgggh.",
  4: ".hgkggggkgh.",
  5: "..gggssggg..",
};

const legsA = [".eeee..eeee.", ".eeee..eeee.", ".kkkk..kkkk."];
const legsB = ["..eeeeeeee..", "..eee..eee..", ".kkk....kkk."];

/* ── Atuendos: el avatar cambia de ropa en cada etapa de la historia ── */

export type OutfitId = "casual" | "tienda" | "egresado" | "pastelero" | "taller" | "equipo" | "final";

interface Outfit {
  /** Colores que reemplazan a la paleta base (v = prenda, l = detalle, w = insignia, e = pantalón, k = zapatos). */
  pal: Partial<Palette>;
  /** Sombrero o accesorio de cabeza, dibujado encima del pelo. dy puede ser negativo. */
  hat?: { rows: string[]; dy: number; pal: Palette };
  /** Filas de la cara que cambian (por ejemplo, lentes). */
  face?: Record<number, string>;
  /** Objeto en la mano derecha. */
  prop?: (x: number, y: number) => React.ReactNode;
}

const OUTFITS: Record<OutfitId, Outfit> = {
  casual: { pal: {} },
  tienda: {
    pal: { v: "#e63946", l: C.yellow, w: C.white },
    hat: { dy: -1, rows: ["...rrrrrr...", "..rrrrrrrr..", "..rrrrrrrryy"], pal: { r: "#e63946", y: C.yellow } },
    prop: (x, y) => (
      <g>
        <R x={x + 11} y={y + 10} w={3} h={2} f={C.steel} />
        <R x={x + 12} y={y + 12} w={1} h={2} f={C.steel} />
        <R x={x + 14} y={y + 10} w={2} h={1} f={C.red} className="px-blink" />
      </g>
    ),
  },
  egresado: {
    pal: { v: "#1a1830", l: C.yellow, w: C.yellow, e: "#1a1830" },
    hat: { dy: -2, rows: [".kkkkkkkkkk.", "...kkkkkk.y.", "...kkkkkk.y."], pal: { k: "#0b0a18", y: C.yellow } },
    prop: (x, y) => (
      <g>
        <R x={x + 11} y={y + 11} w={4} h={2} f={C.white} />
        <R x={x + 12} y={y + 11} w={1} h={2} f={C.red} />
      </g>
    ),
  },
  pastelero: {
    pal: { v: C.white, l: C.pink, w: C.pink },
    hat: {
      dy: -4,
      rows: ["...wwwwww...", "..wwwwwwww..", "..wwwwwwww..", "...wwwwww...", "..gggggggg.."],
      pal: { w: C.white, g: "#d9d4f0" },
    },
    prop: (x, y) => (
      <g>
        <R x={x + 11} y={y + 9} w={2} h={4} f={C.ink} />
        <R x={x + 11} y={y + 10} w={2} h={2} f={C.lime} />
      </g>
    ),
  },
  taller: {
    pal: { v: C.orange, l: C.yellow, w: "#c9d1d9", e: "#3a5a8c", k: "#5b3a1e" },
    hat: { dy: -1, rows: ["...yyyyyy...", "..yyyyyyyy..", ".yyyyyyyyyy."], pal: { y: C.yellow } },
    prop: (x, y) => (
      <g>
        <R x={x + 12} y={y + 8} w={1} h={5} f={C.gray} />
        <R x={x + 11} y={y + 6} w={3} h={2} f={C.gray} />
        <R x={x + 12} y={y + 6} w={1} h={1} f="#1d1950" />
      </g>
    ),
  },
  equipo: {
    pal: { v: "#0f766e", l: "#2dd4bf", w: C.white },
    hat: {
      dy: 0,
      rows: ["...gggggg...", "..g......g..", ".g........g.", ".g........g.", ".gg......gg.", ".g..........", "..gg........"],
      pal: { g: C.gray },
    },
    prop: (x, y) => (
      <g>
        <R x={x + 10} y={y + 12} w={5} h={1} f={C.gray} />
        <R x={x + 11} y={y + 9} w={4} h={3} f={C.ink} />
        <R x={x + 12} y={y + 10} w={2} h={1} f={C.cyan} />
      </g>
    ),
  },
  final: {
    pal: { w: C.yellow },
    face: { 4: ".hkkkkkkkkh." },
    prop: (x, y) => <R x={x + 11} y={y + 9} w={2} h={2} f={C.yellow} className="px-blink-slow" />,
  },
};

/** Caja que ocupa el avatar con sombreros y objetos (para el viewBox). */
export const AVATAR_BOX = { x: -2, y: -4, w: 18, h: 23 };

export function Avatar({
  x,
  y,
  bob = true,
  outfit = "casual",
}: {
  x: number;
  y: number;
  bob?: boolean;
  outfit?: OutfitId;
}) {
  const o = OUTFITS[outfit];
  const pal = { ...avatarPalette, ...o.pal } as Palette;
  // Lentes siempre, salvo en el atuendo que ya trae sus propias gafas de sol.
  const face = o.face ?? glassesRows;
  const rows = avatarRows.slice(0, 16).map((r, i) => face[i] ?? r);
  return (
    <g className={bob ? "px-bob" : undefined}>
      <Pixels rows={rows} palette={pal} x={x} y={y} />
      {o.hat && <Pixels rows={o.hat.rows} palette={o.hat.pal} x={x} y={y + o.hat.dy} />}
      <Pixels rows={legsA} palette={pal} x={x} y={y + 16} className="leg-a" />
      <Pixels rows={legsB} palette={pal} x={x} y={y + 16} className="leg-b" />
      {o.prop?.(x, y)}
    </g>
  );
}

/** Solo la cabeza, para el logo. */
export function AvatarHead({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 9" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <Pixels rows={avatarRows.slice(0, 9).map((r, i) => glassesRows[i] ?? r)} palette={avatarPalette} />
    </svg>
  );
}
