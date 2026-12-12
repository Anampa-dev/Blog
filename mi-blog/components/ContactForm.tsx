"use client";
import { useState } from "react";

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    if (d.get("botcheck")) return; // trampa anti-spam: los bots rellenan este campo
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: KEY,
          subject: `[Blog] Mensaje de ${d.get("name")}`,
          from_name: "Blog de Gustavo",
          name: d.get("name"),
          email: d.get("email"),
          message: d.get("message"),
        }),
      });
      const json = await res.json();
      if (json.success) { setState("ok"); form.reset(); } else setState("error");
    } catch {
      setState("error");
    }
  }

  if (state === "ok") {
    return (
      <div className="px-card p-8 text-center" role="status">
        <p className="pixel-font text-3xl font-bold">¡Mensaje enviado! 🎉</p>
        <p className="mt-2 text-muted">Gracias por escribir. Te respondo personalmente lo antes posible.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="px-card space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-bold">Tu nombre</span>
          <input name="name" required autoComplete="name" maxLength={80} className="field" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold">Tu correo</span>
          <input name="email" type="email" required autoComplete="email" maxLength={120} className="field" />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Mensaje</span>
        <textarea name="message" required rows={6} minLength={10} maxLength={3000} placeholder="Cuéntame el contexto, el problema o el proyecto." className="field resize-y" />
      </label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button type="submit" disabled={state === "sending"} className="px-btn primary w-full">
        {state === "sending" ? "Enviando…" : "Enviar mensaje →"}
      </button>
      {state === "error" && (
        <p role="alert" className="text-sm font-semibold text-red-600 dark:text-red-400">
          No se pudo enviar. Inténtalo de nuevo o escríbeme por LinkedIn.
        </p>
      )}
    </form>
  );
}
