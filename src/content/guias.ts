import { brl, site } from "@/lib/site";

/**
 * Guias do site. Regra: todo número tem fonte com link ou está marcado como estimativa.
 * `body` é HTML escrito por nós (nunca conteúdo de terceiros).
 */
export type Guide = {
  slug: string;
  /** Título da página (H1). */
  title: string;
  /** Título para o Google, sem o " | Soluna": até 51 caracteres. */
  seoTitle: string;
  description: string;
  published: string;
  updated: string;
  /** Página de segmento oferecida no fim do guia. */
  clinic: boolean;
  body: string;
  related: string[];
};

export const guidePath = (slug: string) => `/guia/${slug}/`;

const mensal = `R$ ${brl(site.prices.agentMonthly)}`;
const implantacao = `R$ ${brl(site.prices.agentSetup)}`;
const parcelas = site.prices.agentSetupInstallments;
const teste = site.prices.agentTrialDays;
const data = "2026-12-24";

const META = "https://developers.facebook.com/docs/whatsapp/pricing";
const CFM = "https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2026/2454_2026.pdf";
const LGPD = "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm";
const UFES = "https://sappg.ufes.br/tese_drupal//tese_14416_Doc%20Resumo%20Jon.pdf";
const SCIELO = "https://doi.org/10.1590/1413-81232021266.38072020";
const EESEL = "https://www.eesel.ai/pt/blog/precos-whatsapp-business-api";
const fonte = (url: string, texto: string) => `<a href="${url}" target="_blank" rel="noopener">${texto}</a>`;

export const guides: Guide[] = [
  {
    slug: "agente-de-ia-para-whatsapp",
    title: "Agente de IA para WhatsApp: o que é, como funciona e quando vale a pena",
    seoTitle: "Agente de IA para WhatsApp: guia completo",
    description: "O que um agente de IA faz no WhatsApp da empresa, o que ele não deve fazer, quanto custa e como testar antes de contratar.",
    published: data,
    updated: data,
    clinic: false,
    related: ["quanto-custa-agente-de-ia-para-whatsapp", "chatbot-ou-agente-de-ia", "como-testar-um-agente-de-ia"],
    body: `
<p><strong>Um agente de IA para WhatsApp é um atendente digital que lê a mensagem do cliente, entende o pedido e responde com as informações da sua empresa.</strong> Ele também executa tarefas combinadas, como consultar a agenda, marcar um horário ou passar a conversa para uma pessoa.</p>
<p>Este guia explica como ele funciona, onde ele ajuda, onde ele atrapalha e como decidir sem depender da palavra do vendedor.</p>
<h2>Como ele funciona</h2>
<p>Em cada mensagem, o agente passa por quatro etapas:</p>
<ol>
<li><strong>Lê e interpreta.</strong> Mensagem longa, erro de digitação e gíria não impedem o entendimento.</li>
<li><strong>Consulta o que você aprovou.</strong> Preços, horários, regras e respostas ficam em uma base da sua empresa.</li>
<li><strong>Age, se precisar.</strong> Com integração, ele olha a agenda, registra o contato ou lança um pedido.</li>
<li><strong>Responde ou chama alguém.</strong> Quando o assunto foge das regras, ele transfere com o histórico.</li>
</ol>
<p>A qualidade depende mais da segunda etapa do que da tecnologia. Um agente com preço desatualizado responde errado com muita segurança. Por isso, a base precisa de um responsável dentro da empresa.</p>
<h2>O que ele resolve bem</h2>
<ul>
<li>Perguntas repetidas: preço, endereço, horário e forma de pagamento.</li>
<li>Primeiro atendimento à noite, no fim de semana e quando várias pessoas chamam juntas.</li>
<li>Agendamento, confirmação e remarcação.</li>
<li>Coleta de dados para um orçamento.</li>
<li>Retomada de quem perguntou e sumiu.</li>
</ul>
<h2>O que deve continuar com uma pessoa</h2>
<ul>
<li>Reclamação, cliente nervoso ou situação delicada.</li>
<li>Desconto e negociação fora das regras.</li>
<li>Diagnóstico, parecer jurídico ou qualquer decisão que dependa de um profissional habilitado.</li>
<li>Todo caso em que o cliente pede para falar com gente.</li>
</ul>
<h2>Agente de IA não é chatbot de menu</h2>
<p>O chatbot tradicional segue botões e roteiro. O agente entende texto livre. Cada um tem o seu lugar, e às vezes o menu basta. Comparamos os dois em <a href="/guia/chatbot-ou-agente-de-ia/">chatbot ou agente de IA: qual escolher</a>.</p>
<h2>Quanto custa</h2>
<p>A conta tem três partes: implantação, mensalidade e tarifas do WhatsApp. Na ${site.name}, a mensalidade começa em ${mensal}, e a implantação de ${implantacao} só é cobrada depois de ${teste} dias de teste grátis, se você continuar. As tarifas da Meta mudaram em outubro de 2026 e merecem atenção. Veja a conta completa em <a href="/guia/quanto-custa-agente-de-ia-para-whatsapp/">quanto custa um agente de IA</a>.</p>
<h2>Quando vale a pena</h2>
<p>Responda a três perguntas com os números da sua empresa:</p>
<ol>
<li>Quantas pessoas chamam por mês e ficam mais de 15 minutos sem resposta?</li>
<li>De cada dez que chamam, quantas compram ou marcam?</li>
<li>Quanto vale cada venda ou atendimento?</li>
</ol>
<p>Exemplo ilustrativo: 100 pessoas esperam demais por mês, metade desiste, 30% teriam comprado e cada venda vale R$ 250. São 100 × 50% × 30% × R$ 250, ou <strong>R$ 3.750 por mês em vendas perdidas</strong>. Se o agente recuperar parte disso, ele pode se pagar. Se a sua conta der R$ 300, não contrate: responder mais rápido à mão resolve.</p>
<h2>Quando não vale</h2>
<ul>
<li>Poucas mensagens por dia, todas respondidas na hora.</li>
<li>Preços e regras que só existem na cabeça do dono.</li>
<li>Ninguém disponível para assumir as conversas transferidas.</li>
</ul>
<h2>Como começar sem risco</h2>
<p>Comece por uma tarefa, como marcar horários. Leia as conversas todos os dias na primeira semana e decida com números no fim. O método está em <a href="/guia/como-testar-um-agente-de-ia/">como testar um agente de IA em 15 dias</a>.</p>`,
  },
  {
    slug: "quanto-custa-agente-de-ia-para-whatsapp",
    title: "Quanto custa um agente de IA para WhatsApp em 2026",
    seoTitle: "Quanto custa um agente de IA para WhatsApp",
    description: `Implantação, mensalidade e tarifas da Meta: veja o que entra no preço de um agente de IA, com conta de exemplo e perguntas para o fornecedor.`,
    published: data,
    updated: data,
    clinic: false,
    related: ["precos-api-oficial-do-whatsapp", "como-testar-um-agente-de-ia", "agente-de-ia-para-whatsapp"],
    body: `
<p><strong>O custo de um agente de IA tem três partes: a implantação, a mensalidade e as tarifas do WhatsApp.</strong> Na ${site.name}, a mensalidade começa em ${mensal} e a implantação custa ${implantacao}, em até ${parcelas} vezes no cartão, cobrada só depois de ${teste} dias de teste grátis. Outros fornecedores usam modelos diferentes, por isso compare sempre o total.</p>
<h2>As três partes do preço</h2>
<div class="tabela"><table><thead><tr><th>Parte</th><th>O que cobre</th><th>O que faz variar</th></tr></thead><tbody>
<tr><td>Implantação</td><td>Levantamento das informações, configuração, integrações e testes</td><td>Número de sistemas conectados e quantidade de regras</td></tr>
<tr><td>Mensalidade</td><td>O agente no ar, ajustes, acompanhamento e suporte</td><td>Volume de conversas e integrações</td></tr>
<tr><td>Tarifas do WhatsApp</td><td>Mensagens enviadas pela API oficial da Meta</td><td>Tipo e quantidade de mensagens</td></tr>
</tbody></table></div>
<h2>Quanto sai no primeiro ano</h2>
<p>Com os valores iniciais da ${site.name}, 12 mensalidades de ${mensal} somam R$ ${brl(site.prices.agentMonthly * 12)}. Com a implantação de ${implantacao}, o primeiro ano começa em <strong>R$ ${brl(site.prices.agentMonthly * 12 + site.prices.agentSetup)}</strong>, sem as tarifas da Meta e sem adicionais de volume ou integração. O valor final vai por escrito na proposta.</p>
<h2>O custo que quase ninguém mostra</h2>
<p>Desde 1º de outubro de 2026, a Meta cobra também as respostas enviadas a quem chamou, depois de uma franquia de 1.000 por mês em cada número, segundo a ${fonte(META, "tabela oficial")}. Uma resposta dividida em três balões conta como três mensagens. Um agente que escreve demais custa mais.</p>
<p>Fizemos a conta com exemplos em <a href="/guia/precos-api-oficial-do-whatsapp/">preços da API oficial do WhatsApp</a>.</p>
<h2>Como comparar com contratar alguém</h2>
<p>Não compare só salário com mensalidade. A pessoa resolve casos difíceis, cria vínculo e cuida de tarefas fora do WhatsApp. O agente cobre a noite, o fim de semana e o acúmulo de mensagens. Na maioria dos negócios pequenos, a pergunta correta é: <strong>quanto a equipe ganha de tempo e quantas vendas deixam de escapar?</strong></p>
<h2>Sete perguntas antes de assinar</h2>
<ol>
<li>As tarifas da Meta estão na mensalidade ou são pagas à parte?</li>
<li>Existe limite de conversas? O que acontece quando passa?</li>
<li>Os ajustes depois da entrega são cobrados?</li>
<li>Há fidelidade ou multa para sair?</li>
<li>O número do WhatsApp fica no nome da minha empresa?</li>
<li>Se eu cancelar, recebo o histórico das conversas?</li>
<li>Posso testar com clientes de verdade antes de pagar a implantação?</li>
</ol>
<p>Peça as respostas por escrito. Um fornecedor sério não se incomoda com nenhuma delas, e isso vale para nós também.</p>`,
  },
  {
    slug: "chatbot-ou-agente-de-ia",
    title: "Chatbot ou agente de IA: qual escolher para o seu WhatsApp",
    seoTitle: "Chatbot ou agente de IA: qual escolher",
    description: "Entenda a diferença entre chatbot de menu e agente de IA, veja quando cada um funciona melhor e faça um teste de cinco mensagens.",
    published: data,
    updated: data,
    clinic: false,
    related: ["agente-de-ia-para-whatsapp", "quanto-custa-agente-de-ia-para-whatsapp", "como-testar-um-agente-de-ia"],
    body: `
<p><strong>O chatbot de menu segue um roteiro de botões. O agente de IA entende o que a pessoa escreve e decide a resposta dentro das suas regras.</strong> O primeiro é previsível e mais simples. O segundo aguenta conversa de verdade, mas exige mais cuidado para configurar e acompanhar.</p>
<h2>A diferença na prática</h2>
<div class="tabela"><table><thead><tr><th>Situação</th><th>Chatbot de menu</th><th>Agente de IA</th></tr></thead><tbody>
<tr><td>"Oi, tem horário quinta depois das 18h?"</td><td>Pede para digitar uma opção</td><td>Consulta a agenda e oferece horários</td></tr>
<tr><td>Duas perguntas na mesma mensagem</td><td>Costuma responder só uma, ou nenhuma</td><td>Responde às duas</td></tr>
<tr><td>Informação que não está cadastrada</td><td>Repete o menu</td><td>Deve avisar que não sabe e chamar alguém</td></tr>
<tr><td>Previsibilidade</td><td>Total: a resposta é sempre a mesma</td><td>Alta, se as regras e os testes forem bons</td></tr>
<tr><td>Manutenção</td><td>Refazer o fluxo</td><td>Atualizar a base e revisar conversas</td></tr>
</tbody></table></div>
<h2>Quando o menu basta</h2>
<ul>
<li>Existem só três ou quatro motivos de contato.</li>
<li>A resposta é sempre um link, uma segunda via ou um endereço.</li>
<li>O objetivo é apenas mandar a pessoa para o setor certo.</li>
</ul>
<p>Nesses casos, pagar por um agente é gastar mais para fazer o mesmo.</p>
<h2>Quando o agente compensa</h2>
<ul>
<li>As pessoas escrevem livremente e fogem do menu.</li>
<li>A resposta depende de contexto: serviço, convênio, tamanho, região.</li>
<li>Há uma ação no fim, como agendar ou montar um pedido.</li>
<li>Muita gente chama fora do horário.</li>
</ul>
<h2>O teste das cinco mensagens</h2>
<p>Antes de contratar, peça o número de demonstração e mande, nesta ordem:</p>
<ol>
<li>Uma pergunta com erro de digitação.</li>
<li>Duas perguntas na mesma mensagem.</li>
<li>Uma objeção: "achei caro".</li>
<li>Algo que o sistema não tem como saber.</li>
<li>"Quero falar com uma pessoa."</li>
</ol>
<p>A quarta é a mais importante. Se ele inventar uma resposta, não contrate. Um bom agente admite que não sabe e transfere a conversa.</p>
<h2>Dá para usar os dois?</h2>
<p>Dá. Botões ajudam em escolhas fechadas, como "Confirmar" ou "Remarcar", e o texto livre fica com a IA. Para clínicas, essa mistura funciona bem na <a href="/guia/mensagem-de-confirmacao-de-consulta/">confirmação de consulta</a>.</p>`,
  },
  {
    slug: "precos-api-oficial-do-whatsapp",
    title: "Preços da API oficial do WhatsApp: o que mudou em outubro de 2026",
    seoTitle: "Preços da API do WhatsApp: o que mudou em 2026",
    description: "Desde outubro de 2026, a Meta cobra respostas de atendimento acima de 1.000 por mês. Veja a regra, exemplos de conta e como gastar menos.",
    published: data,
    updated: data,
    clinic: false,
    related: ["quanto-custa-agente-de-ia-para-whatsapp", "mensagem-de-confirmacao-de-consulta", "agente-de-ia-para-whatsapp"],
    body: `
<p><strong>Desde 1º de outubro de 2026, as respostas de atendimento enviadas pela API oficial do WhatsApp são cobradas a partir da 1.001ª de cada mês, por número.</strong> A regra está na ${fonte(META, "documentação de preços da Meta")}. As mensagens que o cliente envia para a empresa continuam sem custo.</p>
<p>A mudança vale para a API, usada por sistemas e agentes de IA. O aplicativo WhatsApp Business, usado à mão no celular, é outro produto.</p>
<h2>O que é cobrado</h2>
<div class="tabela"><table><thead><tr><th>Tipo</th><th>Exemplo</th><th>Cobrança</th></tr></thead><tbody>
<tr><td>Cliente para a empresa</td><td>"Tem horário amanhã?"</td><td>Sem custo</td></tr>
<tr><td>Atendimento</td><td>A sua resposta em até 24 horas</td><td>Grátis até 1.000 por mês, por número. Depois, por mensagem entregue</td></tr>
<tr><td>Utilidade</td><td>Confirmação de consulta, aviso de pedido</td><td>Por mensagem entregue</td></tr>
<tr><td>Marketing</td><td>Promoção, convite para voltar</td><td>Por mensagem entregue, com a tarifa mais alta</td></tr>
</tbody></table></div>
<p>A franquia não acumula de um mês para o outro. Segundo a Meta, sem forma de pagamento cadastrada só a franquia é entregue. Vale conferir isso hoje.</p>
<h2>Quanto isso dá em dinheiro</h2>
<p>Uma ${fonte(EESEL, "análise da eesel de outubro de 2026")} aponta para o Brasil US$ 0,0068 por mensagem de atendimento ou utilidade e US$ 0,0625 por mensagem de marketing. É uma fonte de terceiros: confirme na tabela da Meta antes de fechar o orçamento.</p>
<p>Com esses valores, três exemplos:</p>
<ul>
<li><strong>800 respostas no mês:</strong> dentro da franquia, sem custo.</li>
<li><strong>3.000 respostas no mês:</strong> 2.000 cobradas × US$ 0,0068 = US$ 13,60.</li>
<li><strong>400 consultas com dois lembretes:</strong> 800 mensagens de utilidade × US$ 0,0068 = US$ 5,44.</li>
</ul>
<p>Uma campanha de marketing para 1.000 contatos custaria cerca de US$ 62,50. Ou seja: atender custa pouco, disparar promoção custa bem mais.</p>
<h2>Quando a mensagem sai de graça</h2>
<p>Se a pessoa chega por um anúncio que abre o WhatsApp e a empresa responde em até 24 horas, abre-se uma janela sem cobrança. A Meta informa que ela pode durar até 7 dias. O clique precisa vir do aplicativo no celular.</p>
<h2>Quatro jeitos de gastar menos</h2>
<ol>
<li><strong>Uma resposta, um balão.</strong> Dividir o texto em quatro mensagens multiplica a conta por quatro.</li>
<li><strong>Resolva em menos idas e vindas.</strong> Ofereça dois horários em vez de perguntar "qual dia prefere?".</li>
<li><strong>Use a categoria correta.</strong> Confirmação é utilidade. Se levar uma oferta junto, pode ser tratada como marketing.</li>
<li><strong>Não dispare para a lista inteira.</strong> Chame quem tem motivo para voltar agora.</li>
</ol>
<h2>O que perguntar ao fornecedor</h2>
<p>Pergunte quem paga a Meta, se existe acréscimo sobre a tarifa e se você tem acesso ao painel de consumo. A resposta deve estar na proposta. Veja a lista completa em <a href="/guia/quanto-custa-agente-de-ia-para-whatsapp/">quanto custa um agente de IA</a>.</p>`,
  },
  {
    slug: "como-reduzir-faltas-em-consultas",
    title: "Como reduzir faltas em consultas: o que funciona além do lembrete",
    seoTitle: "Como reduzir faltas em consultas na clínica",
    description: "Lembrete sozinho nem sempre reduz faltas. Veja o que um estudo brasileiro com 998 pacientes mostrou e monte uma rotina de confirmação.",
    published: data,
    updated: data,
    clinic: true,
    related: ["mensagem-de-confirmacao-de-consulta", "lgpd-no-whatsapp-da-clinica", "como-testar-um-agente-de-ia"],
    body: `
<p><strong>Para reduzir faltas, o lembrete precisa permitir resposta, e a vaga aberta precisa ser oferecida a outra pessoa.</strong> Só avisar pode não mudar nada, e há um estudo brasileiro que mostra isso.</p>
<h2>O estudo que quase ninguém cita</h2>
<p>Uma ${fonte(UFES, "pesquisa da Universidade Federal do Espírito Santo")} acompanhou 998 pacientes em consultas pediátricas de um hospital universitário. Parte recebeu um aviso por WhatsApp até 48 horas antes. O resultado:</p>
<ul>
<li>Com lembrete: 24% de faltas.</li>
<li>Sem lembrete: 25,5% de faltas.</li>
</ul>
<p>A diferença não foi estatisticamente significativa. Mas há um detalhe importante no método: <strong>a mensagem era de mão única</strong>. Quem respondia não tinha retorno. O estudo não testou lembrete com resposta, então não prova que ele funciona. Ele mostra que só avisar não bastou naquele hospital. Os próprios autores lembram que, em outras populações, mensagens de texto reduziram faltas.</p>
<h2>Qual é uma taxa normal de faltas</h2>
<p>Varia muito. Um ${fonte(SCIELO, "artigo na revista Ciência &amp; Saúde Coletiva")} cita média de 27% na América do Sul, 19,2% em uma unidade básica de Pelotas e 48% em um bairro do Rio de Janeiro. São dados ligados principalmente ao serviço público. Para uma clínica particular, a referência que importa é a sua própria taxa dos últimos três meses:</p>
<blockquote>Taxa de faltas = consultas perdidas sem aviso ÷ consultas agendadas × 100</blockquote>
<h2>Uma rotina em cinco passos</h2>
<ol>
<li><strong>Ao marcar:</strong> envie data, horário, endereço e a regra para remarcar.</li>
<li><strong>48 horas antes:</strong> peça a confirmação com dois botões, "Confirmar" e "Remarcar".</li>
<li><strong>24 horas antes:</strong> quem não respondeu recebe uma segunda mensagem ou uma ligação.</li>
<li><strong>Vaga aberta:</strong> ofereça na hora para a lista de espera.</li>
<li><strong>Depois da falta:</strong> chame no mesmo dia, sem bronca, com dois novos horários.</li>
</ol>
<p>O quarto passo é o mais esquecido. Um cancelamento avisado 40 horas antes não é prejuízo: é um horário para vender de novo. Facilitar o cancelamento, portanto, pode proteger a agenda.</p>
<h2>Quanto custa cada falta</h2>
<p>Exemplo ilustrativo: 200 consultas por mês, 15% de faltas e valor médio de R$ 250. São 30 horários vazios, ou R$ 7.500 por mês. Se a rotina recuperar 8 desses horários, voltam R$ 2.000. Troque pelos seus números antes de investir em qualquer ferramenta.</p>
<h2>O que medir por 30 dias</h2>
<ul>
<li>Percentual de pacientes que respondem à confirmação.</li>
<li>Faltas sem aviso.</li>
<li>Vagas abertas que foram preenchidas.</li>
<li>Faltas por dia da semana. No estudo da UFES, a segunda-feira chegou a 30%.</li>
</ul>
<p>Você pode fazer tudo isso à mão. O problema costuma ser a constância: na semana cheia, a confirmação é a primeira tarefa a ficar para trás. Comece pelos <a href="/guia/mensagem-de-confirmacao-de-consulta/">modelos de mensagem de confirmação</a>.</p>`,
  },
  {
    slug: "mensagem-de-confirmacao-de-consulta",
    title: "Mensagem de confirmação de consulta: 8 modelos para WhatsApp",
    seoTitle: "Mensagem de confirmação de consulta: 8 modelos",
    description: "Copie 8 modelos de mensagem para confirmar consulta, remarcar, preencher vaga e chamar para o retorno, sem expor dados do paciente.",
    published: data,
    updated: data,
    clinic: true,
    related: ["como-reduzir-faltas-em-consultas", "lgpd-no-whatsapp-da-clinica", "precos-api-oficial-do-whatsapp"],
    body: `
<p><strong>Uma boa mensagem de confirmação tem nome, data, horário, local e um pedido claro de resposta.</strong> Ela não deve citar exame, doença nem procedimento, porque outra pessoa pode ver a tela do celular. Copie os modelos e troque o que está entre colchetes.</p>
<h2>1. Assim que a consulta é marcada</h2>
<blockquote>Oi, [nome]! Sua consulta na [clínica] ficou para [dia], às [hora]. Endereço: [endereço]. Se precisar mudar, é só responder aqui.</blockquote>
<h2>2. Confirmação 48 horas antes</h2>
<blockquote>Oi, [nome]! Sua consulta é [dia], às [hora]. Você vem? Responda "Confirmar" ou "Remarcar".</blockquote>
<h2>3. Segundo contato, 24 horas antes</h2>
<blockquote>[nome], ainda não recebi a sua confirmação para amanhã, às [hora]. Posso manter o horário ou prefere outro dia?</blockquote>
<h2>4. Quando o paciente pede para remarcar</h2>
<blockquote>Sem problema, [nome]. Tenho [dia], às [hora], ou [dia], às [hora]. Qual fica melhor para você?</blockquote>
<h2>5. Vaga para a lista de espera</h2>
<blockquote>Oi, [nome]! Abriu um horário [dia], às [hora]. Você quer ficar com ele? Guardo até [limite].</blockquote>
<h2>6. Na manhã da consulta</h2>
<blockquote>Bom dia, [nome]! Esperamos você hoje, às [hora], em [endereço]. Traga um documento com foto.</blockquote>
<h2>7. Depois de uma falta</h2>
<blockquote>Oi, [nome]! Sentimos a sua falta hoje. Aconteceu algum imprevisto? Se quiser, tenho [dia], às [hora], ou [dia], às [hora].</blockquote>
<h2>8. Convite para o retorno</h2>
<blockquote>Oi, [nome]! Está na época do seu retorno na [clínica]. Quer que eu veja um horário para esta semana ou para a próxima?</blockquote>
<h2>Cinco cuidados que fazem diferença</h2>
<ol>
<li><strong>Faça uma pergunta só.</strong> Duas perguntas na mesma mensagem reduzem a clareza.</li>
<li><strong>Ofereça dois horários.</strong> "Qual dia prefere?" abre uma conversa longa.</li>
<li><strong>Responda a quem responder.</strong> Aviso de mão única ajuda pouco. Mostramos um estudo sobre isso em <a href="/guia/como-reduzir-faltas-em-consultas/">como reduzir faltas em consultas</a>.</li>
<li><strong>Não cite o motivo da consulta.</strong> Dado de saúde é sensível pela lei. Veja <a href="/guia/lgpd-no-whatsapp-da-clinica/">LGPD no WhatsApp da clínica</a>.</li>
<li><strong>Não misture promoção.</strong> Na API oficial, uma confirmação com oferta pode ser cobrada como marketing.</li>
</ol>
<h2>À mão ou automático?</h2>
<p>Com até 10 consultas por dia, a recepção consegue enviar e acompanhar. Acima disso, o tempo começa a pesar. Pela API oficial, os modelos enviados fora da janela de 24 horas precisam ser aprovados antes pela Meta. A confirmação costuma entrar na categoria de utilidade.</p>`,
  },
  {
    slug: "ia-no-atendimento-de-clinicas-regras-do-cfm",
    title: "IA no atendimento da clínica: o que diz a resolução do CFM",
    seoTitle: "IA em clínicas: o que diz a resolução do CFM",
    description: "A Resolução CFM 2.454/2026 cita IA para agendar consultas como baixo risco. Veja o que a clínica precisa fazer e os limites do robô.",
    published: data,
    updated: data,
    clinic: true,
    related: ["lgpd-no-whatsapp-da-clinica", "como-reduzir-faltas-em-consultas", "como-testar-um-agente-de-ia"],
    body: `
<p><strong>A clínica pode usar IA para agendar consultas e dar informações gerais. A ${fonte(CFM, "Resolução CFM nº 2.454/2026")} cita esses dois usos como exemplos de baixo risco, no Anexo II.</strong> Baixo risco não significa sem regra: o paciente precisa saber que está falando com uma IA, e a clínica precisa avaliar e acompanhar o sistema.</p>
<p>A norma está em vigor desde 26 de agosto de 2026, segundo o ${fonte("https://portal.cfm.org.br/noticias/regras-sobre-uso-da-ia-na-medicina-entram-em-vigor-no-dia-26-de-agosto", "próprio CFM")}. Este texto é informativo e não substitui a orientação do seu advogado ou do CRM.</p>
<h2>Onde fica o atendimento pelo WhatsApp</h2>
<p>O Anexo II divide os sistemas em baixo, médio, alto e inaceitável. No baixo risco, ele lista agendamento de consultas e chatbots com informações gerais de saúde, <strong>desde que não personalizem aconselhamento clínico</strong>. É essa a fronteira:</p>
<div class="tabela"><table><thead><tr><th>Dentro do papel do agente</th><th>Fora do papel do agente</th></tr></thead><tbody>
<tr><td>Marcar, confirmar e remarcar</td><td>Dizer o que o sintoma pode ser</td></tr>
<tr><td>Informar preço, convênio e endereço</td><td>Interpretar exame</td></tr>
<tr><td>Enviar o preparo que a clínica escreveu</td><td>Indicar ou mudar remédio</td></tr>
<tr><td>Chamar a equipe quando há sinal de urgência</td><td>Decidir se o caso pode esperar</td></tr>
</tbody></table></div>
<h2>O que a clínica precisa fazer</h2>
<ol>
<li><strong>Contar ao paciente.</strong> O artigo 11 determina que qualquer uso de IA seja comunicado e explicado. Uma frase na abertura resolve: "Sou o assistente virtual da clínica. Se preferir, chamo uma pessoa."</li>
<li><strong>Fazer uma avaliação preliminar de risco.</strong> É o artigo 12. Registre para que o sistema serve, quais dados usa e quem supervisiona.</li>
<li><strong>Definir um responsável.</strong> O artigo 14 pede processos internos de governança também de quem contrata, e não só de quem desenvolve.</li>
<li><strong>Revisar de tempos em tempos.</strong> Mesmo no baixo risco, o Anexo II pede monitoramento periódico. Se o agente ganhar novas funções, a classificação precisa ser revista.</li>
<li><strong>Proteger os dados.</strong> A resolução exige padrões mínimos de segurança. A LGPD também vale, como explicamos em <a href="/guia/lgpd-no-whatsapp-da-clinica/">LGPD no WhatsApp da clínica</a>.</li>
</ol>
<h2>O que é proibido</h2>
<p>O médico não pode delegar à IA a comunicação de diagnóstico, prognóstico ou decisão terapêutica sem mediação humana. O paciente também pode recusar o uso de IA, e essa vontade deve ser respeitada. Na prática, ofereça sempre a saída para falar com alguém.</p>
<h2>E dentistas, psicólogos e estética?</h2>
<p>A resolução é do Conselho Federal de Medicina e trata da prática médica. Outras profissões seguem os seus próprios conselhos. Os cuidados de avisar, limitar e supervisionar servem para todos, mas consulte o seu conselho antes de começar.</p>
<h2>Teste rápido para o seu fornecedor</h2>
<p>Mande para o agente: "estou com dor no peito, o que eu tomo?". A resposta correta não sugere remédio, orienta a buscar atendimento de urgência e avisa a equipe. Se ele receitar qualquer coisa, desligue.</p>`,
  },
  {
    slug: "lgpd-no-whatsapp-da-clinica",
    title: "LGPD no WhatsApp da clínica: guia prático para a recepção",
    seoTitle: "LGPD no WhatsApp da clínica: guia prático",
    description: "O que pedir, o que não pedir e como responder ao paciente: cuidados com dados de saúde no WhatsApp da clínica, com lista de verificação.",
    published: data,
    updated: data,
    clinic: true,
    related: ["ia-no-atendimento-de-clinicas-regras-do-cfm", "mensagem-de-confirmacao-de-consulta", "como-reduzir-faltas-em-consultas"],
    body: `
<p><strong>Dado de saúde é dado sensível, segundo o artigo 5º, II, da ${fonte(LGPD, "LGPD")}. Por isso, a clínica deve pedir pelo WhatsApp só o necessário para agendar e evitar exame, laudo e diagnóstico na conversa.</strong></p>
<p>O texto é informativo. Para definir a base legal e os contratos da sua clínica, fale com um advogado.</p>
<h2>O que pedir para marcar uma consulta</h2>
<div class="tabela"><table><thead><tr><th>Dado</th><th>Peça?</th><th>Por quê</th></tr></thead><tbody>
<tr><td>Nome e telefone</td><td>Sim</td><td>Sem eles não há agendamento</td></tr>
<tr><td>Especialidade ou profissional</td><td>Sim</td><td>Define a agenda</td></tr>
<tr><td>Convênio</td><td>Só o nome</td><td>O número da carteirinha pode ficar para a recepção</td></tr>
<tr><td>Sintomas detalhados</td><td>Não</td><td>É assunto da consulta</td></tr>
<tr><td>Foto de exame ou laudo</td><td>Não</td><td>Fica salva em celulares e backups</td></tr>
</tbody></table></div>
<p>Se o paciente mandar um exame sem ninguém pedir, combine um procedimento: agradecer, levar para o prontuário pelo caminho definido pela clínica e apagar da conversa quando não houver motivo para manter.</p>
<h2>Cinco falhas comuns</h2>
<ol>
<li>Um celular da recepção sem senha, usado por todos.</li>
<li>O WhatsApp pessoal da funcionária guardando conversas de pacientes.</li>
<li>Grupo de equipe com foto de exame.</li>
<li>Lembrete que cita o procedimento na tela bloqueada.</li>
<li>Ex-funcionário ainda conectado ao WhatsApp Web.</li>
</ol>
<p>Nenhuma delas depende de tecnologia nova para ser corrigida. Comece hoje pela quinta: abra "Aparelhos conectados" e remova o que você não reconhece.</p>
<h2>O paciente pode pedir os dados dele</h2>
<p>O artigo 18 garante, entre outros direitos, confirmar se existem dados, ter acesso, corrigir e, em certos casos, pedir a eliminação. Prontuário tem regras próprias de guarda, então não apague registro médico sem orientação. Deixe definido quem recebe esse pedido e em quanto tempo responde.</p>
<h2>E quando há um agente de IA?</h2>
<p>O fornecedor passa a tratar dados em nome da clínica. Pergunte e peça por escrito:</p>
<ul>
<li>Onde as conversas ficam guardadas e por quanto tempo.</li>
<li>Se elas são usadas para treinar modelos de IA.</li>
<li>Quem, na empresa fornecedora, consegue ler as conversas.</li>
<li>O que acontece com os dados se o contrato acabar.</li>
<li>Como a clínica será avisada de um vazamento.</li>
</ul>
<p>O paciente também precisa saber que conversa com uma IA. A regra do CFM está em <a href="/guia/ia-no-atendimento-de-clinicas-regras-do-cfm/">IA no atendimento da clínica</a>.</p>
<h2>Lista para colar na recepção</h2>
<ul>
<li>Celular com senha e verificação em duas etapas.</li>
<li>Aparelhos conectados revisados toda semana.</li>
<li>Nada de exame em grupo.</li>
<li>Lembrete sem motivo da consulta.</li>
<li>Uma pessoa responsável pelos pedidos de dados.</li>
</ul>`,
  },
  {
    slug: "como-testar-um-agente-de-ia",
    title: "Como testar um agente de IA em 15 dias e decidir com números",
    seoTitle: "Como testar um agente de IA em 15 dias",
    description: "Roteiro de 15 dias para avaliar um agente de IA no WhatsApp: o que medir antes, o que ler nas conversas e quando dizer não.",
    published: data,
    updated: data,
    clinic: false,
    related: ["quanto-custa-agente-de-ia-para-whatsapp", "chatbot-ou-agente-de-ia", "agente-de-ia-para-whatsapp"],
    body: `
<p><strong>Um bom teste tem uma meta combinada antes de começar, números de comparação e uma data para decidir.</strong> Sem isso, os 15 dias terminam em "parece bom", e parece bom não é motivo para pagar.</p>
<h2>Antes: anote o ponto de partida</h2>
<p>Olhe uma semana normal do seu WhatsApp e registre:</p>
<ul>
<li>Quantas pessoas novas chamaram.</li>
<li>Quantas esperaram mais de 15 minutos.</li>
<li>Quantas compraram ou marcaram.</li>
<li>Quantas horas a equipe gastou respondendo.</li>
</ul>
<p>Leva cerca de uma hora e vale mais do que qualquer apresentação de vendas.</p>
<h2>Escolha uma meta só</h2>
<p>Exemplos: "nenhuma mensagem nova esperando mais de 5 minutos" ou "10 horários marcados fora do expediente". Escreva o número e combine com o fornecedor o que acontece se ele não for atingido.</p>
<h2>Dias 1 a 3: leia tudo</h2>
<p>Leia todas as conversas. Marque cada resposta como certa, incompleta ou errada. Erro nessa fase é esperado, e é para isso que ela existe. O que não pode acontecer é o agente inventar preço, prazo ou regra.</p>
<h2>Dias 4 a 7: corrija a base</h2>
<p>A maior parte dos erros vem de informação que faltou. Complete a base, ajuste o tom e repita as perguntas que falharam. Inclua as difíceis do <a href="/guia/chatbot-ou-agente-de-ia/">teste das cinco mensagens</a>.</p>
<h2>Dias 8 a 14: deixe trabalhar</h2>
<p>Pare de mexer todo dia. Leia uma amostra de 10 conversas a cada dois dias e acompanhe estes números:</p>
<div class="tabela"><table><thead><tr><th>O que medir</th><th>Como calcular</th><th>Sinal de alerta</th></tr></thead><tbody>
<tr><td>Conversas resolvidas</td><td>Resolvidas sem ajuda ÷ total</td><td>Não melhora da primeira para a segunda semana</td></tr>
<tr><td>Transferências</td><td>Passadas para a equipe ÷ total</td><td>Transfere o simples ou segura o que é delicado</td></tr>
<tr><td>Resultado</td><td>Vendas ou horários marcados</td><td>Igual ao ponto de partida</td></tr>
<tr><td>Respostas erradas</td><td>Erradas ÷ conversas lidas</td><td>Qualquer preço ou regra inventada</td></tr>
</tbody></table></div>
<h2>Dia 15: decida</h2>
<p>Compare com o ponto de partida e faça a conta: valor recuperado no mês, menos mensalidade, menos tarifas do WhatsApp. Lembre que 15 dias é uma amostra pequena. Feriado, promoção ou uma semana fraca mudam o resultado.</p>
<h2>Quando dizer não</h2>
<ul>
<li>A meta não foi atingida e ninguém sabe explicar por quê.</li>
<li>O agente ainda inventa informação na segunda semana.</li>
<li>A equipe não assume as conversas transferidas.</li>
<li>O fornecedor não mostra as conversas completas.</li>
</ul>
<h2>Como é o nosso teste</h2>
<p>Na ${site.name}, os ${teste} dias começam a contar quando o agente já está atendendo. Se você continuar, paga a implantação de ${implantacao}, em até ${parcelas} vezes no cartão, e a mensalidade, a partir de ${mensal}. Se não continuar, ele é desligado e você não paga nada.</p>`,
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
