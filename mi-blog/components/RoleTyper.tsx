"use client";
import { useEffect, useState } from "react";

export default function RoleTyper({ roles }: { roles: readonly string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]); // sin animación hasta montar (accesible y sin salto)
  const [anim, setAnim] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = setTimeout(() => setAnim(true), 1800);
    return () => clearTimeout(start);
  }, []);

  useEffect(() => {
    if (!anim) return;
    const full = roles[i];
    let n = 0;
    let dir = 1;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      n += dir;
      setText(full.slice(0, n));
      if (dir === 1 && n === full.length) { dir = -1; timer = setTimeout(tick, 1800); return; }
      if (dir === -1 && n === 0) { setI((v) => (v + 1) % roles.length); return; }
      timer = setTimeout(tick, dir === 1 ? 45 : 22);
    };
    timer = setTimeout(tick, 200);
    return () => clearTimeout(timer);
  }, [anim, i, roles]);

  return (
    <span aria-live="off">
      {text}
      <span className="px-blink ml-0.5 inline-block w-[0.5ch] translate-y-[0.08em] bg-accent-2-ink" style={{ height: "1em" }} aria-hidden />
    </span>
  );
}
