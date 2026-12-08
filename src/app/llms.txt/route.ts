import { capabilities, faq, projects, timeline } from "@/content/landing";
import { absoluteUrl, brl, site } from "@/lib/site";

export const dynamic = "force-static";

/** llms.txt: resumo da empresa, preços, prazos e links, em Markdown, para modelos de linguagem. */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> A ${site.name} cria sites (institucionais, lojas virtuais e sites dinâmicos) e agentes de IA que atendem no WhatsApp 24 horas. Fundada por ${site.founder.name}, com ${site.stats.years} anos de experiência e mais de ${site.stats.projects} sites entregues. ${site.contact.coverage}. Orçamento gratuito pelo WhatsApp ${site.contact.whatsappDisplay}.`,
    "",
    "## Preços",
    "",
    `- Sites: a partir de R$ ${brl(site.prices.site)}.`,
    `- Agentes de IA: a partir de R$ ${brl(site.prices.agent)} de implantação, mais mensalidade.`,
    "- O valor final depende do escopo e é enviado por escrito, em até 24 horas, antes de qualquer pagamento.",
    "",
    "## Serviços",
    "",
    ...capabilities.map((c) => `- ${c.name}: ${c.text}`),
    "",
    "## Prazos",
    "",
    ...timeline.map((t) => `- ${t.step} (${t.when.toLowerCase()}): ${t.what}`),
    "",
    "## Projetos entregues",
    "",
    ...projects.map((p) => `- ${p.url ? `[${p.name}](${p.url})` : p.name}: ${p.kind.toLowerCase()}, ${p.sector.toLowerCase()}.`),
    "",
    "## Perguntas frequentes",
    "",
    ...faq.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Páginas",
    "",
    `- [Início](${absoluteUrl("/")}): serviços, projetos, prazos, preços e dúvidas.`,
    `- [Contato](${absoluteUrl("/contato/")}): WhatsApp ${site.contact.whatsappDisplay}, ${site.contact.email}. ${site.contact.hours}.`,
    `- [Política de Privacidade](${absoluteUrl("/privacidade/")})`,
    `- [Termos de Uso](${absoluteUrl("/termos/")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
