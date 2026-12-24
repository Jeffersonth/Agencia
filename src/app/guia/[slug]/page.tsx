import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Flutuante, Rodape, Topo } from "@/components/Moldura";
import { SegmentLinks } from "@/components/SegmentLinks";
import { Container, WhatsAppCTA } from "@/components/ui";
import { guideBySlug, guidePath, guides } from "@/content/guias";
import { articleSchema, breadcrumbSchema, founderSchema, graph, organizationSchema, pageMetadata } from "@/lib/seo";
import { site, whatsappMessages } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props) {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return pageMetadata({ title: g.seoTitle, description: g.description, path: guidePath(g.slug), type: "article" });
}

export default async function Guia({ params }: Props) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const path = guidePath(g.slug);
  const data = new Date(`${g.updated}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <JsonLd
        data={graph(
          articleSchema({ title: g.title, description: g.description, path, published: g.published, updated: g.updated }),
          breadcrumbSchema([
            { name: "Início", path: "/" },
            { name: "Guias", path: "/guia/" },
            { name: g.title, path },
          ]),
          organizationSchema(),
          founderSchema(),
        )}
      />
      <Topo />
      <main id="conteudo" className="relative overflow-x-clip pb-20 pt-32 md:pb-28 md:pt-40">
        <div aria-hidden className="aurora -top-40 left-1/2 h-[24rem] w-[52rem] -translate-x-1/2 bg-violet/25" />
        <Container className="relative max-w-3xl">
          <nav aria-label="Você está em" className="text-[0.92rem] text-dim">
            <Link href="/" className="hover:text-ink">Início</Link> / <Link href="/guia/" className="hover:text-ink">Guias</Link>
          </nav>
          <h1 className="titulo mt-5">{g.title}</h1>
          <p className="mt-4 text-[0.92rem] text-dim">
            Por{" "}
            <a href={site.founder.url} target="_blank" rel="noopener noreferrer" className="text-mute underline underline-offset-4 hover:text-ink">
              {site.founder.name}
            </a>
            , fundador da {site.name}. Atualizado em {data}.
          </p>
          <article className="prosa mt-10 text-[1.02rem]" dangerouslySetInnerHTML={{ __html: g.body }} />

          <div className="glass mt-14 p-7 md:p-9">
            <h2 className="text-[1.3rem] font-bold">{g.clinic ? "Teste na sua clínica por 15 dias" : "Teste no seu negócio por 15 dias"}</h2>
            <p className="mt-3">
              {g.clinic
                ? "O agente da Soluna marca, confirma e remarca consultas no seu WhatsApp. A implantação só é cobrada depois, se você continuar."
                : "O agente da Soluna atende no seu WhatsApp durante o teste. A implantação só é cobrada depois, se você continuar."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppCTA message={whatsappMessages.agent}>Quero testar grátis</WhatsAppCTA>
              {g.clinic && (
                <a href="https://clinicas.inovalabs.io/" className="btn btn-ghost">
                  Agente de IA para clínicas
                </a>
              )}
            </div>
          </div>

          {g.slug === "agente-de-ia-para-whatsapp" && (
            <div className="mt-14">
              <h2 className="text-[1.3rem] font-bold">Exemplos por tipo de negócio</h2>
              <SegmentLinks className="mt-4 lg:!grid-cols-2" />
            </div>
          )}

          <h2 className="mt-14 text-[1.3rem] font-bold">Continue lendo</h2>
          <ul className="mt-4 grid gap-1">
            {(g.slug === "agente-de-ia-para-whatsapp" ? guides.filter((x) => x !== g) : g.related.map((r) => guideBySlug(r)!)).map((r) => (
              <li key={r.slug}>
                <Link href={guidePath(r.slug)} className="block py-2 font-medium text-lilac underline underline-offset-4 hover:text-ink">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <Rodape />
      <Flutuante />
    </>
  );
}
