import { ImageResponse } from "next/og";
import { brl, site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark =
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>" +
  "<mask id='m'><rect width='240' height='240' fill='#fff'/><circle cx='183' cy='94' r='91' fill='#000'/></mask>" +
  "<circle cx='115' cy='120' r='95' fill='#f3f1ea' mask='url(#m)'/>" +
  "<g stroke='#f3f1ea' stroke-width='8' stroke-linecap='round'><line x1='185' y1='87' x2='150' y2='44'/><line x1='185' y1='87' x2='214' y2='60'/><line x1='185' y1='87' x2='212' y2='128'/></g>" +
  "<g fill='#f3f1ea'><circle cx='150' cy='44' r='11'/><circle cx='214' cy='60' r='11'/><circle cx='212' cy='128' r='11'/></g>" +
  "<circle cx='185' cy='87' r='19' fill='#ffb224'/></svg>";
const markSrc = `data:image/svg+xml;utf8,${encodeURIComponent(mark)}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0f1c",
          color: "#f3f1ea",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={64} height={64} alt="" />
          <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: -1 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 168, fontWeight: 600, lineHeight: 0.9, letterSpacing: -9 }}>
          <div style={{ display: "flex" }}>Clientes</div>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>dia e noite</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", fontSize: 32, maxWidth: 700, lineHeight: 1.2 }}>
            {`Sites e agentes de IA para WhatsApp. A partir de R$ ${brl(site.prices.site)}.`}
          </div>
          <div style={{ display: "flex", background: "#ffb224", color: "#0b0f1c", fontSize: 30, fontWeight: 600, padding: "20px 28px" }}>
            Chamar no WhatsApp
          </div>
        </div>
      </div>
    ),
    size,
  );
}
