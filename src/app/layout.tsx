import type { Metadata, Viewport } from "next";
import "./globals.css";
import { hanken } from "./fonts";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { Movimento } from "@/components/Movimento";
import { graph, organizationSchema, websiteSchema } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Verificação de propriedade no Google Search Console e no Bing Webmaster
 * Tools: cole o código que cada ferramenta fornece (método "tag HTML") nas
 * variáveis de ambiente GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION.
 * Sem elas, nenhuma das duas meta tags é renderizada.
 */
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.BING_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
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
  themeColor: "#0b0f1c",
  width: "device-width",
  initialScale: 1,
};

/**
 * Roda antes da primeira pintura: escolhe a fase da página (dia das 6h às 18h, noite
 * no resto) pelo relógio do visitante e liga as entradas animadas. Se o componente
 * de movimento não assumir em 3 s, a classe "js" sai e nada fica escondido.
 */
const faseScript = `(function(){var d=document.documentElement;try{var h=new Date().getHours();d.dataset.fase=h>=6&&h<18?'dia':'noite'}catch(e){}d.classList.add('js');setTimeout(function(){if(!window.__movimento)d.classList.remove('js')},3000)})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-fase="noite" className={hanken.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: faseScript }} />
      </head>
      <body>
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
        {children}
        <Movimento />
        <Analytics />
      </body>
    </html>
  );
}
