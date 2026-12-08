/**
 * Conteúdo da landing page. Preços, prazos e projetos são os mesmos praticados em
 * jeffersonthales.com. Regra do site: só entra aqui o que é real (projetos com
 * endereço público, números do negócio); nada de depoimento ou métrica inventada.
 */

export const capabilities = [
  {
    name: "Sites institucionais",
    text: "Credibilidade e presença no Google, com design exclusivo para a sua marca. No ar em 15 a 20 dias.",
  },
  {
    name: "Lojas virtuais",
    text: "Venda online com Pix, cartão e frete automático, pensada para quem compra pelo celular.",
  },
  {
    name: "Sites dinâmicos",
    text: "Cadastros, filtros e busca para imobiliárias, clínicas e concessionárias.",
  },
  {
    name: "Agentes de IA",
    text: "Atendimento 24 horas no WhatsApp e no site, treinado com os dados da sua empresa. Funcionando em 7 a 15 dias.",
  },
  {
    name: "SEO para o Google",
    text: "Estrutura, velocidade e conteúdo prontos para a sua empresa aparecer nas buscas.",
  },
  {
    name: "Suporte depois",
    text: "Treinamento para você atualizar tudo sem depender de ninguém e 30 dias de suporte após a entrega.",
  },
] as const;

export type Project = {
  slug: string;
  name: string;
  kind: string;
  sector: string;
  alt: string;
  url?: string;
};

/** Sites reais entregues. Com `url`, o nome leva ao site no ar. */
export const projects: Project[] = [
  { slug: "agrofight", name: "Agrofight", kind: "Plataforma de cursos", sector: "Agronegócio", alt: "Página inicial da plataforma de cursos Academia Agrofight", url: "https://agrofight.com.br/" },
  { slug: "otimize-reparos", name: "Otimize Reparos", kind: "Site institucional", sector: "Reparos e reformas", alt: "Página inicial da Otimize Reparos e Manutenções", url: "https://otimizereparos.com.br/" },
  { slug: "smartimobi", name: "SmartImobi", kind: "Site dinâmico", sector: "Imobiliária", alt: "Página inicial da imobiliária SmartImobi", url: "https://smartimobi.com.br/" },
  { slug: "clinica-floreser", name: "Clínica Floreser", kind: "Site institucional", sector: "Saúde e bem-estar", alt: "Página inicial da Clínica Floreser" },
  { slug: "brighton-pro", name: "BrightOn & Co", kind: "Site institucional", sector: "Limpeza comercial, EUA", alt: "Página inicial da BrightOn & Co, empresa de limpeza comercial", url: "https://brightonpro.com/" },
  { slug: "xdn-travel", name: "XDN Travel", kind: "Site dinâmico", sector: "Turismo", alt: "Página inicial da agência de viagens XDN Travel" },
  { slug: "kalango", name: "Kalango", kind: "Site institucional", sector: "Audiovisual", alt: "Página inicial da Kalango, equipamentos para audiovisual" },
  { slug: "pink-lounge", name: "Pink Lounge", kind: "Loja virtual", sector: "Moda íntima", alt: "Página inicial da loja virtual Pink Lounge Lingerie", url: "https://pinkloungelingerie.com.br/" },
];

export const timeline = [
  { when: "Hoje", step: "Orçamento gratuito", what: "Você conta o que precisa pelo WhatsApp e recebe uma estimativa sem compromisso.", note: "Grátis" },
  { when: "Em até 24 horas", step: "Proposta", what: "Escopo, prazo e investimento definidos por escrito.", note: "Por escrito" },
  { when: "7 a 15 dias", step: "Agente de IA", what: "Treinado com os dados da sua empresa e testado em conversas antes de atender seus clientes.", note: "Você aprova" },
  { when: "15 a 20 dias", step: "Site institucional", what: "Design exclusivo, testado no celular, no tablet e no computador.", note: "Você aprova" },
  { when: "25 a 40 dias", step: "Loja virtual ou site dinâmico", what: "Catálogo, pagamentos, cadastros e filtros configurados e testados.", note: "Você aprova" },
  { when: "Na entrega", step: "Treinamento", what: "Você aprende a atualizar o site e a acompanhar o agente sem depender de ninguém.", note: "Incluso" },
  { when: "30 dias depois", step: "Suporte", what: "Acompanhamento e ajustes com o projeto já no ar.", note: "Incluso" },
] as const;

export const faq = [
  {
    q: "Vocês fazem sites e agentes de IA?",
    a: "Sim, os dois. Você pode contratar só o site, só o agente de IA para o WhatsApp ou os dois juntos. O agente também pode ser instalado em um site que você já tem.",
  },
  {
    q: "Quanto custa um site?",
    a: "A partir de R$ 1.000. O valor final depende do número de páginas e das funcionalidades. O orçamento é gratuito, pelo WhatsApp.",
  },
  {
    q: "Quanto custa um agente de IA?",
    a: "A partir de R$ 1.500 de implantação, mais a mensalidade. O valor final depende dos canais, das integrações e do volume de atendimentos.",
  },
  {
    q: "Quanto tempo leva para ficar pronto?",
    a: "Sites institucionais ficam prontos em 15 a 20 dias. Lojas virtuais e sites dinâmicos, em 25 a 40 dias. Agentes de IA, em 7 a 15 dias.",
  },
  {
    q: "Hospedagem e domínio estão inclusos?",
    a: "Nós configuramos domínio, hospedagem e e-mail para você. Os custos anuais de cada serviço aparecem no orçamento, sem surpresa.",
  },
  {
    q: "Vou conseguir atualizar o site sozinho?",
    a: "Sim. Você recebe um painel simples e um treinamento.",
  },
  {
    q: "O agente de IA substitui meu atendente?",
    a: "Ele cuida das perguntas repetitivas e do primeiro atendimento. Quando precisa de uma pessoa, transfere a conversa com todo o histórico.",
  },
  {
    q: "Vocês atendem em todo o Brasil?",
    a: "Sim. O atendimento é online, para empresas de qualquer cidade.",
  },
  {
    q: "Como eu começo?",
    a: "Chame no WhatsApp e conte o que precisa. Você recebe uma estimativa sem compromisso e a proposta por escrito em até 24 horas.",
  },
] as const;
