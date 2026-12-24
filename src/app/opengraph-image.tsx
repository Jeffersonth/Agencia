import { ImageResponse } from "next/og";
import { brl, site } from "@/lib/site";

export const alt = `${site.name} | ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark =
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 240'>" +
  "<defs><linearGradient id='v' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#a48bff'/><stop offset='1' stop-color='#4d7cff'/></linearGradient>" +
  "<linearGradient id='s' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#ffd27a'/><stop offset='1' stop-color='#ff8a45'/></linearGradient>" +
  "<mask id='m'><rect width='240' height='240' fill='#fff'/><circle cx='183' cy='94' r='91' fill='#000'/></mask></defs>" +
  "<circle cx='115' cy='120' r='95' fill='url(#v)' mask='url(#m)'/>" +
  "<g stroke='#a48bff' stroke-width='8' stroke-linecap='round'><line x1='185' y1='87' x2='150' y2='44'/><line x1='185' y1='87' x2='214' y2='60'/><line x1='185' y1='87' x2='212' y2='128'/></g>" +
  "<g fill='#c9b6ff'><circle cx='150' cy='44' r='11'/><circle cx='214' cy='60' r='11'/><circle cx='212' cy='128' r='11'/></g>" +
  "<circle cx='185' cy='87' r='19' fill='url(#s)'/></svg>";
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
          background: "radial-gradient(900px 500px at 80% -10%, #4a2fb8 0%, transparent 60%), radial-gradient(700px 420px at 0% 110%, #1d3f9e 0%, transparent 60%), #06051a",
          color: "#f5f4ff",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={markSrc} width={76} height={76} alt="" />
          <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: -1.5 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 66, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2.5, maxWidth: 1000 }}>
            Sites que vendem e agentes de IA que atendem no WhatsApp 24 horas.
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 30, color: "#c9b6ff" }}>
            {`+${site.stats.projects} sites entregues · ${site.stats.years} anos · Todo o Brasil`}
          </div>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {[`Sites a partir de R$ ${brl(site.prices.site)}`, `Agentes de IA a partir de R$ ${brl(site.prices.agentMonthly)} por mês`].map((t) => (
            <div key={t} style={{ display: "flex", fontSize: 26, padding: "12px 26px", borderRadius: 999, border: "2px solid rgba(255,255,255,0.22)", background: "rgba(255,255,255,0.06)" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
