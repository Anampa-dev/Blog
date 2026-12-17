"use client";
import { useEffect } from "react";

/** Agrega un botón "Copiar" a cada bloque de código del artículo (útil para los prompts). */
export default function CodeCopy() {
  useEffect(() => {
    const botones: HTMLButtonElement[] = [];
    document.querySelectorAll<HTMLPreElement>(".prose pre").forEach((pre) => {
      if (pre.dataset.copiable) return;
      pre.dataset.copiable = "1";
      pre.style.position = "relative";
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = "Copiar";
      b.className = "chip !text-xs";
      b.style.cssText = "position:absolute;top:6px;right:6px;cursor:pointer";
      b.setAttribute("aria-label", "Copiar el bloque de código");
      b.onclick = async () => {
        try { await navigator.clipboard.writeText(pre.innerText.replace(/\s*Copiar\s*$|\s*¡Copiado!\s*$/, "")); b.textContent = "¡Copiado!"; setTimeout(() => (b.textContent = "Copiar"), 1800); } catch { /* sin permiso */ }
      };
      pre.appendChild(b);
      botones.push(b);
    });
    return () => botones.forEach((b) => { const pre = b.parentElement; if (pre) delete pre.dataset.copiable; b.remove(); });
  }, []);
  return null;
}
