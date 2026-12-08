import localFont from "next/font/local";

/** Fonte única do site, auto-hospedada, com preload e fallback ajustado (evita deslocamento de layout). */
export const hanken = localFont({
  src: "../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-hanken",
  display: "swap",
});
