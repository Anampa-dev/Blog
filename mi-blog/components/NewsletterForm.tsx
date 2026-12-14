"use client";
import { useState } from "react";
import { site } from "@/config/site";

/**
 * Con NEXT_PUBLIC_BUTTONDOWN_USER: suscribe en Buttondown (se abre su confirmación en otra pestaña).
 * Sin usuario: arma un mensaje de WhatsApp para que te pida unirse (así el formulario nunca queda muerto).
 */
export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const user = site.newsletterUser;
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (user) { setSent(true); return; } // el navegador envía el formulario a Buttondown
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `Hola Gustavo, quiero unirme al newsletter. Soy ${d.get("name")} (${d.get("email")}).`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="px-card p-5" role="status">
        <p className="pixel-font text-2xl font-bold">¡Listo! 🎉</p>
        <p className="mt-1 text-muted">{user ? "Revisa tu correo para confirmar tu suscripción." : "Te respondo por WhatsApp para sumarte."}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      {...(user ? { action: `https://buttondown.com/api/emails/embed-subscribe/${user}`, method: "post", target: "_blank" } : {})}
      className={`px-card ${compact ? "p-4" : "p-5"} space-y-3`}
    >
      <div className={compact ? "grid gap-3 sm:grid-cols-[1fr_1fr_auto]" : "grid gap-3 sm:grid-cols-2"}>
        <label className="block">
          <span className="sr-only">Tu nombre</span>
          <input name="name" required autoComplete="given-name" placeholder="Tu nombre" maxLength={60} className="field" />
        </label>
        <label className="block">
          <span className="sr-only">Tu correo</span>
          <input name={user ? "email" : "email"} type="email" required autoComplete="email" placeholder="tu@correo.com" maxLength={120} className="field" />
        </label>
        {compact && <button type="submit" className="px-btn primary">Unirme gratis</button>}
      </div>
      {!compact && <button type="submit" className="px-btn primary w-full">Unirme gratis →</button>}
      <p className="text-sm text-subtle">Gratis y sin spam. Te das de baja cuando quieras.</p>
    </form>
  );
}
