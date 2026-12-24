/**
 * Conteúdo da landing page. Serviços, preços, prazos e projetos são os mesmos de
 * jeffersonthales.com. Regra do site: só entra aqui o que é real (projetos com
 * endereço público, números do negócio); nada de depoimento ou métrica inventada.
 */

/* ───────────────────────────── Números ───────────────────────────── */

export const stats = [
  { value: 300, prefix: "+", suffix: "", label: "sites entregues" },
  { value: 4, prefix: "", suffix: " anos", label: "criando sites para empresas" },
  { value: 24, prefix: "", suffix: "h", label: "de atendimento com agente de IA" },
  { value: 30, prefix: "", suffix: " dias", label: "de suporte depois da entrega" },
] as const;

export const techs = ["WordPress", "WooCommerce", "Elementor", "React", "Astro", "OpenAI", "Claude", "n8n", "WhatsApp", "Google Analytics", "Search Console"] as const;

/* ───────────────────────────── O problema ───────────────────────────── */

export const pains = [
  { title: "O site não aparece no Google", text: "Quem procura o que você vende encontra o concorrente primeiro." },
  { title: "O visual passa uma imagem antiga", text: "A empresa evoluiu, mas o site ficou parado e não transmite confiança." },
  { title: "Demora para abrir no celular", text: "Cada segundo de espera faz o visitante desistir antes de conhecer você." },
  { title: "Visitas que não viram contato", text: "As pessoas entram, olham e saem sem chamar no WhatsApp." },
  { title: "Mensagens sem resposta à noite", text: "O cliente chama fora do horário, não é atendido e fecha com outro." },
  { title: "Equipe repetindo as mesmas respostas", text: "Preço, horário, endereço e disponibilidade tomam o dia de quem deveria vender." },
] as const;

/* ───────────────────────────── Sites ───────────────────────────── */

export const siteTypes = [
  {
    key: "institucional",
    name: "Site institucional",
    tagline: "Credibilidade e presença no Google.",
    text: "A principal vitrine da sua empresa: apresenta quem você é, o que faz e leva o visitante direto para o seu WhatsApp.",
    deadline: "15 a 20 dias",
    ideal: "Prestadores de serviço, clínicas, escritórios e empresas locais",
    features: ["Páginas de serviço pensadas para a busca do Google", "Design exclusivo, com a identidade da sua marca", "Botões de WhatsApp e formulário de contato", "Avaliações do Google, mapa e redes sociais integrados"],
  },
  {
    key: "loja",
    name: "Loja virtual",
    tagline: "Venda online com Pix, cartão e frete automático.",
    text: "Uma loja pronta para vender todos os dias, pensada primeiro para quem compra pelo celular.",
    deadline: "25 a 40 dias",
    ideal: "Moda, acessórios, cosméticos, produtos próprios e revenda",
    features: ["Catálogo, carrinho e checkout", "Pagamento por Pix e cartão", "Cálculo de frete automático", "Vitrine de novidades, combos e promoções"],
  },
  {
    key: "dinamico",
    name: "Site dinâmico",
    tagline: "Cadastros, filtros e busca.",
    text: "Para quem tem muitos itens para mostrar: imóveis, veículos, pacotes, cursos ou profissionais, com busca e painel para atualizar.",
    deadline: "25 a 40 dias",
    ideal: "Imobiliárias, clínicas, concessionárias, turismo e cursos",
    features: ["Busca por filtros e vitrine de destaques", "Cadastro de itens pelo painel", "Área do aluno ou do cliente, quando o projeto pede", "Blog e páginas de conteúdo"],
  },
] as const;

/** Vem em todo site, sem custo extra. */
export const siteIncluded = [
  { title: "Design exclusivo", text: "Criado para a sua marca, sem template pronto." },
  { title: "100% responsivo", text: "Testado em celular, tablet e computador." },
  { title: "Carregamento rápido", text: "Imagens, fontes e código otimizados para abrir sem espera." },
  { title: "SEO para o Google", text: "Estrutura, títulos e conteúdo prontos para a sua empresa ser encontrada." },
  { title: "WhatsApp e redes integrados", text: "O visitante chama você com um toque, de qualquer página." },
  { title: "Domínio, hospedagem e e-mail", text: "Tudo configurado para você, com os custos anuais claros no orçamento." },
  { title: "Certificado SSL", text: "Cadeado de segurança e endereço com https." },
  { title: "Painel e treinamento", text: "Você atualiza textos, fotos e produtos sem depender de ninguém." },
  { title: "Métricas do Google", text: "Analytics e Search Console instalados para acompanhar visitas e contatos." },
  { title: "Suporte após a entrega", text: "30 dias de acompanhamento e ajustes com o site no ar." },
] as const;

/** Entra no projeto quando faz sentido para o seu caso (definido na proposta). */
export const siteExtras = [
  "Textos e copy das páginas",
  "Blog com categorias e mapa de assuntos",
  "Integração com CRM, agenda e e-mail marketing",
  "Eventos de conversão (WhatsApp, formulários, compras)",
  "Aviso de cookies e páginas de privacidade (LGPD)",
  "Agente de IA atendendo dentro do site",
] as const;

/** O que fica com você ao final do projeto. */
export const siteHandover = [
  "Acesso ao painel e às credenciais",
  "Domínio e hospedagem no nome da sua empresa",
  "Contas do Google Analytics e do Search Console",
  "Treinamento para usar e atualizar",
  "Orientações de uso por escrito",
  "Backup inicial do site",
] as const;

/* ───────────────────────────── Agentes de IA ───────────────────────────── */

export const agentFeatures = [
  { title: "Atende na hora", text: "Responde sobre produtos, preços e horários a qualquer momento, inclusive de madrugada e no fim de semana." },
  { title: "Qualifica o contato", text: "Faz as perguntas certas e identifica quem está pronto para comprar." },
  { title: "Agenda sozinho", text: "Marca consultas, visitas e reuniões direto na sua agenda." },
  { title: "Passa para você", text: "Quando precisa de uma pessoa, transfere a conversa com todo o histórico." },
] as const;

export const agentCan = [
  "Responder dúvidas com as informações da sua empresa",
  "Informar preços, horários, endereço e formas de pagamento",
  "Entender o que o cliente precisa, mesmo em mensagens longas",
  "Fazer perguntas para qualificar o contato",
  "Consultar a agenda e marcar horários",
  "Enviar confirmação e lembrete",
  "Coletar dados para um orçamento inicial",
  "Registrar o resumo de cada conversa",
  "Transferir para uma pessoa quando o caso pede",
] as const;

export const agentSegments = [
  { name: "Clínicas", text: "Confirma consultas, responde sobre procedimentos e reduz faltas." },
  { name: "Imobiliárias", text: "Filtra imóveis pelo perfil do cliente e agenda visitas." },
  { name: "Lojas virtuais", text: "Tira dúvidas de tamanho, frete e pedido antes da compra." },
  { name: "Prestadores de serviço", text: "Envia o orçamento inicial e coleta os dados do serviço." },
] as const;

export const agentSetup = [
  { title: "Reunimos as informações", text: "Produtos, serviços, preços, horários, regras e as dúvidas que seus clientes mais mandam." },
  { title: "Treinamos o agente", text: "Ele aprende o jeito da sua empresa falar e o que pode ou não responder." },
  { title: "Você testa e aprova", text: "O agente é testado em conversas reais de teste antes de falar com qualquer cliente." },
  { title: "Entra no ar", text: "Conectado ao seu WhatsApp e, se quiser, também ao seu site." },
  { title: "Acompanhamos todo mês", text: "Relatórios de atendimento e ajustes mensais para ele ficar cada vez melhor." },
] as const;

export const agentIncluded = [
  "Atendimento 24h no WhatsApp e no site",
  "Treinado com os dados da sua empresa",
  "Agendamento e qualificação de contatos",
  "Transferência para uma pessoa, com o histórico",
  "Relatórios e ajustes mensais",
] as const;

/* ───────────────────────────── Site + agente ───────────────────────────── */

export const funnel = [
  { step: "Google", text: "O cliente pesquisa o que você vende e encontra o seu site." },
  { step: "Site", text: "Ele entende a oferta, confia na sua empresa e toca no botão." },
  { step: "WhatsApp", text: "A conversa começa na hora, sem formulário longo." },
  { step: "Agente de IA", text: "Responde, qualifica e agenda, a qualquer hora do dia." },
  { step: "Você", text: "Recebe o contato pronto para fechar, com o histórico." },
] as const;

/* ───────────────────────────── Projetos ───────────────────────────── */

export type ProjectKind = "institucional" | "loja" | "dinamico";

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  kindLabel: string;
  sector: string;
  text: string;
  alt: string;
  url?: string;
};

/** Sites reais entregues. Com `url`, o card leva ao site no ar. */
export const projects: Project[] = [
  { slug: "agrofight", name: "Agrofight", kind: "dinamico", kindLabel: "Plataforma de cursos", sector: "Educação para o agronegócio", text: "Plataforma de cursos sobre crédito rural, com área do aluno e inscrição online.", alt: "Página inicial da plataforma de cursos Academia Agrofight", url: "https://agrofight.com.br/" },
  { slug: "otimize-reparos", name: "Otimize Reparos", kind: "institucional", kindLabel: "Site institucional", sector: "Reparos e reformas", text: "Site institucional com páginas de serviço para a busca local no Rio de Janeiro.", alt: "Página inicial da Otimize Reparos e Manutenções", url: "https://otimizereparos.com.br/" },
  { slug: "smartimobi", name: "SmartImobi", kind: "dinamico", kindLabel: "Site dinâmico", sector: "Imobiliária", text: "Busca de imóveis por filtros e vitrine de destaques.", alt: "Página inicial da imobiliária SmartImobi", url: "https://smartimobi.com.br/" },
  { slug: "clinica-floreser", name: "Clínica Floreser", kind: "institucional", kindLabel: "Site institucional", sector: "Saúde e bem-estar", text: "Site institucional com serviços, spa e avaliações do Google.", alt: "Página inicial da Clínica Floreser" },
  { slug: "brighton-pro", name: "BrightOn & Co", kind: "institucional", kindLabel: "Site institucional", sector: "Limpeza comercial, EUA", text: "Site em inglês com serviços, segmentos atendidos e pedido de orçamento.", alt: "Página inicial da BrightOn & Co, empresa de limpeza comercial", url: "https://brightonpro.com/" },
  { slug: "xdn-travel", name: "XDN Travel", kind: "dinamico", kindLabel: "Site dinâmico", sector: "Turismo", text: "Pacotes, destinos e blog de viagens.", alt: "Página inicial da agência de viagens XDN Travel" },
  { slug: "kalango", name: "Kalango", kind: "institucional", kindLabel: "Site institucional", sector: "Audiovisual", text: "Catálogo de equipamentos para audiovisual e case de sucesso.", alt: "Página inicial da Kalango, equipamentos para audiovisual" },
  { slug: "pink-lounge", name: "Pink Lounge", kind: "loja", kindLabel: "Loja virtual", sector: "Moda íntima", text: "Loja virtual com vitrine de combos e novidades, pensada para a compra pelo celular.", alt: "Página inicial da loja virtual Pink Lounge Lingerie", url: "https://pinkloungelingerie.com.br/" },
];

export const projectFilters: { key: ProjectKind | "todos"; label: string }[] = [
  { key: "todos", label: "Todos" },
  { key: "institucional", label: "Sites institucionais" },
  { key: "loja", label: "Lojas virtuais" },
  { key: "dinamico", label: "Sites dinâmicos" },
];

/* ───────────────────────────── Processo e prazos ───────────────────────────── */

export const processSteps = [
  { title: "Orçamento gratuito pelo WhatsApp", text: "Você conta o que precisa e recebe uma estimativa sem compromisso." },
  { title: "Proposta e planejamento", text: "Escopo, prazo e investimento definidos por escrito, em até 24 horas." },
  { title: "Criação sob medida", text: "Design exclusivo do site e treinamento do agente com os dados da sua empresa. Você aprova cada etapa." },
  { title: "Testes e ajustes", text: "Site testado no celular, no tablet e no computador. Agente testado em conversas antes de atender clientes." },
  { title: "Entrega, treinamento e suporte", text: "Projeto no ar, treinamento para você usar e 30 dias de suporte." },
] as const;

export const deadlines = [
  { what: "Agente de IA", days: "7 a 15", note: "dias para estar atendendo" },
  { what: "Site institucional", days: "15 a 20", note: "dias para estar no ar" },
  { what: "Loja virtual ou site dinâmico", days: "25 a 40", note: "dias para estar no ar" },
] as const;

/* ───────────────────────────── Setores ───────────────────────────── */

export const sectors = [
  "Clínicas e saúde",
  "Imobiliárias",
  "Lojas virtuais",
  "Prestadores de serviço",
  "Educação e cursos",
  "Turismo",
  "Concessionárias",
  "Agronegócio",
  "Reparos e reformas",
  "Limpeza comercial",
  "Audiovisual",
  "Moda",
] as const;

/* ───────────────────────────── Por que a Soluna ───────────────────────────── */

export const reasons = [
  { title: "Você fala com quem faz", text: "Do primeiro orçamento ao suporte, o contato é direto com o Jefferson. Sem intermediário e sem termo técnico." },
  { title: "Site e IA do mesmo parceiro", text: "O site que traz o cliente e o agente que atende são pensados juntos, para um levar ao outro." },
  { title: "Prazo combinado por escrito", text: "Escopo, prazo e investimento ficam na proposta antes de qualquer pagamento." },
  { title: "Você aprova cada etapa", text: "Nada vai ao ar sem você ver: o design, as páginas e as conversas de teste do agente." },
  { title: "O projeto é seu", text: "Domínio, hospedagem e contas ficam no nome da sua empresa, com painel e treinamento para você gerenciar." },
  { title: "Suporte depois da entrega", text: "30 dias de acompanhamento no site e ajustes mensais no agente de IA." },
] as const;

/* ───────────────────────────── Dúvidas ───────────────────────────── */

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
    a: "A mensalidade começa em R$ 799. A implantação custa R$ 1.000, em até 15 vezes no cartão, e só é cobrada depois de 15 dias de teste grátis, se você decidir continuar. O valor final depende das integrações e do volume de atendimentos.",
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
    a: "Sim. Você recebe um painel simples e um treinamento para trocar textos, fotos e produtos sem depender de ninguém.",
  },
  {
    q: "O site fica no meu nome?",
    a: "Sim. Domínio, hospedagem e contas ficam sob o controle da sua empresa, e você recebe os acessos ao final do projeto.",
  },
  {
    q: "O que é um agente de IA?",
    a: "É um atendente virtual treinado com as informações da sua empresa. Ele conversa em linguagem natural, tira dúvidas, qualifica o contato, agenda e transfere para uma pessoa quando precisa.",
  },
  {
    q: "Qual a diferença entre um chatbot e um agente de IA?",
    a: "O chatbot segue um roteiro de botões e respostas prontas. O agente de IA entende o que o cliente escreve, mantém o contexto da conversa e resolve o que foi pedido, dentro das regras que você define.",
  },
  {
    q: "O agente de IA substitui meu atendente?",
    a: "Não. Ele cuida das perguntas repetitivas e do primeiro atendimento. Quando precisa de uma pessoa, transfere a conversa com todo o histórico.",
  },
  {
    q: "O agente funciona no meu WhatsApp?",
    a: "Sim. Ele atende no WhatsApp da sua empresa e também pode atender dentro do seu site.",
  },
  {
    q: "Já tenho um site. Posso contratar só o agente?",
    a: "Pode. O agente de IA funciona no seu WhatsApp e pode ser instalado no site que você já tem.",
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
