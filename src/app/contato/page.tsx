import Link from "next/link";
import { FaixaProjetos } from "@/components/FaixaProjetos";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { BotaoWhatsApp } from "@/components/Marca";
import { Flutuante, Rodape, Topo } from "@/components/Moldura";
import { founderSchema, graph, organizationSchema, pageMetadata } from "@/lib/seo";
import { absoluteUrl, site, whatsappLink } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contato: orçamento gratuito pelo WhatsApp",
  description: `Fale com a ${site.name} pelo WhatsApp ${site.contact.whatsappDisplay} ou pelo formulário. Orçamento gratuito de sites e agentes de IA, com proposta por escrito em até 24 horas.`,
  path: "/contato/",
});

export default function Contato() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "ContactPage",
            "@id": `${absoluteUrl("/contato/")}#pagina`,
            url: absoluteUrl("/contato/"),
            name: `Contato | ${site.name}`,
            inLanguage: "pt-BR",
            about: { "@id": `${site.url}/#organization` },
          },
          organizationSchema(true),
          founderSchema(),
        )}
      />
      <Topo />

      <main id="conteudo">
        <div className="contato-cabeca" data-dobra>
          <h1>
            <span className="linha">
              <span>Fale com</span>
            </span>{" "}
            <span className="linha">
              <span>a Soluna</span>
            </span>
          </h1>
        </div>

        <div className="contato-corpo">
          <div className="texto">
            <p className="lead">
              Conte o que você precisa. O orçamento é gratuito e a proposta chega por escrito em até 24 horas.
            </p>
            <BotaoWhatsApp href={whatsappLink()} />
            <dl className="dados">
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a className="link" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    {site.contact.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a className="link" href={`mailto:${site.contact.email}`}>
                    {site.contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Horário</dt>
                <dd>{site.contact.hours}</dd>
              </div>
              <div>
                <dt>Onde</dt>
                <dd>{site.contact.coverage}</dd>
              </div>
            </dl>
          </div>

          <figure className="retrato" data-in>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="abre" src="/jefferson-thales.webp" alt="Jefferson Thales, fundador da Soluna" width={800} height={764} />
            <figcaption>{site.founder.name}, fundador. É com ele que você fala.</figcaption>
          </figure>
        </div>

        <section className="feitos" data-in>
          <h2 className="lead wrap in">
            Mais de {site.stats.projects} sites entregues em {site.stats.years} anos. <Link href="/#projetos" className="link">Ver os projetos</Link>
          </h2>
          <FaixaProjetos />
        </section>

        <section className="escreva" data-in>
          <div className="intro in">
            <h2 className="poster">Prefere escrever?</h2>
            <p>Preencha os campos e receba a resposta no seu WhatsApp, em até 24 horas.</p>
          </div>
          <LeadForm origin="contato" />
        </section>
      </main>

      <Rodape />
      <Flutuante />
    </>
  );
}
