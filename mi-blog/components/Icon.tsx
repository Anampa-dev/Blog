import type { ReactNode } from "react";

/** Iconos de línea propios (trazo uniforme), en vez de emojis del sistema. */
const paths: Record<string, ReactNode> = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  store: <><path d="M4 9l1.5-5h13L20 9z" /><path d="M5 9v11h14V9M10 20v-6h4v6" /></>,
  menu: <><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z" /><path d="M9 9h6M9 13h6" /></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="M21 16l-5-5-8 9" /></>,
  pen: <><path d="M4 20l1-4L16.5 4.5a2 2 0 013 3L8 19z" /><path d="M14 7l3 3" /></>,
  gamepad: <><rect x="2.5" y="7" width="19" height="11" rx="4" /><path d="M7 10.5v4M5 12.5h4" /><circle cx="15.5" cy="11.5" r=".9" fill="currentColor" /><circle cx="18" cy="13.5" r=".9" fill="currentColor" /></>,
  bulb: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" /></>,
  video: <><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M3 12h18M7 8L4 4M12 8L9 4M17 8l-3-4" /></>,
  cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.5 12h11L21 7H6" /></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  puzzle: <path d="M10 4a2 2 0 114 0v2h4v4h-2a2 2 0 100 4h2v6h-5v-2a2 2 0 10-4 0v2H4v-5h2a2 2 0 100-4H4V6h6z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  sliders: <><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>,
  chip: <><rect x="5" y="7" width="14" height="12" rx="3" /><path d="M12 3v4M9 12v1.5M15 12v1.5M9 16h6" /></>,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2" /></>,
  shuffle: <><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4" /><path d="M19 5l2 2-2 2M19 15l2 2-2 2" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  ok: <><circle cx="12" cy="12" r="9" /><path d="M8 12.5l3 3 5-6" /></>,
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  receipt: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>,
  spark: <path d="M12 3l2 6 6 3-6 3-2 6-2-6-6-3 6-3z" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
};

const emojiMap: Record<string, string> = {
  "🧁": "menu", "🍰": "menu", "📅": "calendar", "🤖": "chip", "🥥": "chat", "📊": "chart", "🎮": "gamepad", "✉": "mail",
  "🧩": "puzzle", "💬": "chat", "🌐": "globe", "⚙": "sliders", "🏪": "store", "🖼": "image", "🧾": "receipt", "✍": "pen",
  "💡": "bulb", "🎬": "video", "🛒": "cart", "⭐": "star", "📍": "pin", "🕒": "clock", "📷": "camera", "📋": "copy", "🔀": "shuffle", "🎲": "shuffle",
};

export default function Icon({ name, className = "size-5", strokeWidth = 2 }: { name: string; className?: string; strokeWidth?: number }) {
  const key = paths[name] ? name : emojiMap[name.replace(/\uFE0F/g, "")] ?? "spark";
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={`inline-block shrink-0 ${className}`} aria-hidden focusable="false">
      {paths[key]}
    </svg>
  );
}

/** Icono dentro de una ficha cuadrada con borde y sombra, como el resto de la web. */
export function IconTile({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const box = size === "lg" ? "size-20" : "size-14";
  const ico = size === "lg" ? "size-10" : "size-7";
  return (
    <span className={`grid ${box} shrink-0 place-items-center rounded-xl border-2 border-[#12130d] bg-white text-[#12130d] shadow-[3px_3px_0_rgba(0,0,0,0.35)]`} aria-hidden>
      <Icon name={name} className={ico} />
    </span>
  );
}
