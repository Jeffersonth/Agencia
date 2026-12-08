import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // As URLs do site seguem o padrão com barra final (/contato/, /privacidade/…).
  trailingSlash: true,
  // Build autocontido para a imagem Docker (deploy na VPS).
  output: "standalone",
  poweredByHeader: false,
  async redirects() {
    // O site virou uma landing page + contato: todo endereço antigo leva a uma das duas.
    const paraInicio = [
      "/solucoes/:path*",
      "/servicos/:path*",
      "/setores/:path*",
      "/cases/:path*",
      "/conteudo/:path*",
      "/ferramentas/:path*",
      "/metodo/",
      "/sobre/",
      "/seguranca-e-lgpd/",
      "/investimento/",
      "/obrigado/",
    ];
    return [
      ...paraInicio.map((source) => ({ source, destination: "/", permanent: true })),
      { source: "/diagnostico/", destination: "/contato/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
