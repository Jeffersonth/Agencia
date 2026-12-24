/**
 * Configuração central da marca.
 *
 * A marca é "Soluna" (o "IA" fica só no domínio). Troque aqui e o site inteiro
 * (páginas, Schema.org, sitemap, robots.txt e llms.txt) é atualizado.
 */
export const site = {
  name: "Soluna",
  legalName: "Soluna",
  cnpj: "49.954.895/0001-92",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://solunaia.com.br").replace(/\/$/, ""),
  tagline: "Criação de sites e agentes de IA para WhatsApp",
  description:
    "A Soluna cria sites que vendem e agentes de IA que atendem no WhatsApp 24 horas. Sites a partir de R$ 1.000 e agentes de IA a partir de R$ 799 por mês, com 15 dias grátis.",
  locale: "pt_BR",
  foundingYear: 2022,
  stats: {
    years: "4",
    projects: "300",
  },
  prices: {
    site: 1000,
    /** Agente de IA: mensalidade inicial e implantação (cobrada só depois do teste grátis). */
    agentMonthly: 799,
    agentSetup: 1000,
    agentSetupInstallments: 15,
    agentTrialDays: 15,
  },
  founder: {
    name: "Jefferson Thales",
    jobTitle: "Fundador",
    url: "https://www.jeffersonthales.com/",
    knowsAbout: ["Criação de sites", "Agentes de IA para WhatsApp", "SEO", "Lojas virtuais"],
  },
  contact: {
    // Somente dígitos, com DDI e DDD (ex.: 5511999999999)
    whatsapp: "5511924574553",
    whatsappDisplay: "(11) 92457-4553",
    email: "jefferson@solunaia.com.br",
    coverage: "Atendimento online para todo o Brasil",
    hours: "Segunda a sexta, das 9h às 18h",
  },
  social: {
    instagram: "https://www.instagram.com/jeffersonth.dev/",
  },
} as const;

/** Mensagens que já chegam escritas no WhatsApp, uma por intenção. */
export const whatsappMessages = {
  default: "Olá! Vim pelo site da Soluna e quero um orçamento gratuito.",
  site: "Olá! Vim pelo site da Soluna e quero um orçamento de site.",
  agent: "Olá! Vim pelo site da Soluna e quero um agente de IA para o meu WhatsApp.",
  both: "Olá! Vim pelo site da Soluna e quero o orçamento do pacote site + agente de IA.",
} as const;

export function whatsappLink(message: string = whatsappMessages.default) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const brl = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
