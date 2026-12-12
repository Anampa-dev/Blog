"use client";
import { useState } from "react";

export default function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const q = encodeURIComponent;
  async function copy() {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="hud text-xl text-subtle">COMPARTIR</span>
      <button type="button" onClick={copy} className="chip !text-sm cursor-pointer">{copied ? "¡Copiado!" : "Copiar enlace"}</button>
      <a className="chip !text-sm" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${q(url)}`}>LinkedIn</a>
      <a className="chip !text-sm" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${q(`${title} ${url}`)}`}>WhatsApp</a>
    </div>
  );
}
