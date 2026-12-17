import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Gustavo Anampa · Blog y proyectos";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0d0b24", color: "#f4f1ff", padding: 64, border: "14px solid #5a3ae6" }}>
        <div style={{ display: "flex", fontSize: 34, color: "#c8f031", letterSpacing: 2 }}>{">"} NIVEL 01 · LIMA, PERU</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 110, fontWeight: 800, lineHeight: 1 }}>Hola, soy Gustavo.</div>
          <div style={{ display: "flex", fontSize: 38, color: "#b0abd6", marginTop: 24 }}>IA y tecnología, en simple: guías, herramientas gratis y proyectos reales.</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#b0abd6" }}>Blog · Recursos gratis · Servicios · Proyectos</div>
      </div>
    ),
    { ...size }
  );
}
