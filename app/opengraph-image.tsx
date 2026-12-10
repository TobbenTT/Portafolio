import { ImageResponse } from "next/og";

// Imagen que muestran WhatsApp, LinkedIn, etc. al compartir el enlace. Se genera al compilar.
export const alt = "David Cabezas · Agentes que proponen. Personas que deciden.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#05070F",
          color: "#EEF0FA",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
          David Cabezas<span style={{ color: "#7CF2D6" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
          <span>Agentes que proponen.</span>
          <span style={{ color: "#9AA6FF" }}>Personas que deciden.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#B9C0DA" }}>
          <span>Full-stack · agentes de IA · Santiago de Chile</span>
          <span style={{ color: "#7CF2D6" }}>tobben.site</span>
        </div>
      </div>
    ),
    size,
  );
}
