import type { Metadata, Viewport } from "next";
import "./globals.css";
import { inter, sora } from "./fonts";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { Efeitos } from "@/components/Efeitos";
import { graph, organizationSchema, websiteSchema } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Verificação de propriedade no Google Search Console e no Bing Webmaster
 * Tools: cole o código que cada ferramenta fornece (método "tag HTML") nas
 * variáveis de ambiente GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION.
 * O código do Google já vem como padrão (ele é público: aparece no HTML), para
 * a verificação não depender do .env da VPS. A variável, se preenchida, vence.
 */
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION || "YgFDHn2vxzNaXBOcX9pGPoiIXbEDaF3xPYjXAFZvegU";
const bingVerification = process.env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder.name, url: site.founder.url }],
  creator: site.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#06051a",
  width: "device-width",
  initialScale: 1,
};

/**
 * Liga as entradas animadas antes da primeira pintura. Se o componente de efeitos
 * não assumir em 3 s, a classe "js" sai e nenhum conteúdo fica escondido.
 */
const jsScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!window.__efeitos)d.classList.remove('js')},3000)})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsScript }} />
      </head>
      <body className="min-h-dvh">
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        {children}
        <Efeitos />
        <Analytics />
      </body>
    </html>
  );
}
