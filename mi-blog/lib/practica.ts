/** Qué herramienta o página sirve para practicar cada categoría del blog. */
export const practica: Record<string, { t: string; d: string; href: string }> = {
  prompts: { t: "Biblioteca de prompts", d: "Copia, completa y guarda tus favoritos.", href: "/recursos#prompts" },
  "afiches-y-diseno": { t: "Generador de afiches", d: "Titulares, diseños y descarga en PNG o JPG.", href: "/recursos#afiches" },
  herramientas: { t: "Empieza aquí", d: "Un recorrido paso a paso para usar la IA.", href: "/empieza-aqui" },
  "web-y-negocio": { t: "Página para tu negocio", d: "Arma y descarga tu página en minutos.", href: "/recursos#pagina-negocio" },
  casos: { t: "Proyectos", d: "Mira cada proyecto con su código y su demo.", href: "/proyectos" },
  bitacora: { t: "Newsletter", d: "Recibe lo nuevo en tu correo.", href: "/newsletter" },
};
