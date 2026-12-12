import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Pixelify_Sans, VT323 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/config/site";
import { profile } from "@/lib/profile";

const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-familjen", display: "swap" });
const pixelify = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixelify", display: "swap" });
const vt323 = VT323({ subsets: ["latin"], weight: "400", variable: "--font-vt323", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: `${site.shortName} · Blog y proyectos`, template: `%s · ${site.shortName}` },
  description: site.description,
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: `${site.shortName} · Blog`,
    title: `${site.shortName} · Blog y proyectos`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0b24" },
    { media: "(prefers-color-scheme: light)", color: "#f6f4ff" },
  ],
};

/** Aplica el tema guardado antes del primer pintado (oscuro por defecto). */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=document.documentElement;if(t==='light'){d.classList.remove('dark')}else{d.classList.add('dark')}}catch(e){}})();`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: site.siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
  description: profile.summary,
  knowsAbout: profile.skills,
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.youtube, profile.links.portfolio].filter(Boolean),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={`dark ${familjen.variable} ${pixelify.variable} ${vt323.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-bold focus:text-on-accent">
          Saltar al contenido
        </a>
        <div className="flex min-h-dvh flex-col">
          <Header />
          <main id="contenido" className="flex-1">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
