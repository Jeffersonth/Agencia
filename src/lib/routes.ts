export type RouteInfo = {
  path: string;
  title: string;
  description?: string;
  group: "paginas" | "legal";
  priority: number;
};

/** Registro único de rotas públicas: alimenta sitemap.xml e llms.txt. */
export function allRoutes(): RouteInfo[] {
  return [
    { path: "/", title: "Início", description: "Sites e agentes de IA para WhatsApp: serviços, projetos, prazos, preços e dúvidas.", group: "paginas", priority: 1 },
    { path: "/contato/", title: "Contato", description: "WhatsApp, e-mail e formulário para pedir orçamento gratuito.", group: "paginas", priority: 0.8 },
    { path: "/privacidade/", title: "Política de Privacidade", group: "legal", priority: 0.2 },
    { path: "/termos/", title: "Termos de Uso", group: "legal", priority: 0.2 },
  ];
}
