import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

export default function NewsletterCard({ title = "Recibe un correo a la semana" }: { title?: string }) {
  return (
    <div className="mt-14 grid items-start gap-6 md:grid-cols-2">
      <div>
        <h2 className="pixel-font text-2xl font-bold md:text-3xl">{title}</h2>
        <p className="mt-2 text-muted">Una idea, un prompt para copiar y una herramienta explicada simple. Gratis y sin spam.</p>
        <p className="mt-3 text-sm text-subtle">Mira cómo es en la página de <Link href="/newsletter" className="font-bold underline underline-offset-4">Newsletter</Link>.</p>
      </div>
      <NewsletterForm />
    </div>
  );
}
