import { guides, guidePath } from "@/content/guias";

export type RouteInfo = {
  path: string;
  title: string;
  description?: string;
  group: "paginas" | "guias" | "legal";
  priority: number;
  /** Data da última mudança de conteúdo (AAAA-MM-DD). */
  updated?: string;
};

/** Registro único de rotas públicas: alimenta sitemap.xml e llms.txt. */
export function allRoutes(): RouteInfo[] {
  return [
    { path: "/", title: "Início", description: "Sites e agentes de IA para WhatsApp: serviços, projetos, prazos, preços e dúvidas.", group: "paginas", priority: 1, updated: "2026-12-24" },
    { path: "/contato/", title: "Contato", description: "WhatsApp, e-mail e formulário para pedir orçamento gratuito.", group: "paginas", priority: 0.8 },
    { path: "/guia/", title: "Guias", description: "Guias sobre agentes de IA e atendimento no WhatsApp.", group: "guias", priority: 0.7, updated: "2026-12-24" },
    ...guides.map((g) => ({ path: guidePath(g.slug), title: g.title, description: g.description, group: "guias" as const, priority: 0.7, updated: g.updated })),
    { path: "/privacidade/", title: "Política de Privacidade", group: "legal", priority: 0.2 },
    { path: "/termos/", title: "Termos de Uso", group: "legal", priority: 0.2 },
  ];
}
