import type { CSSProperties } from "react";
import { Agora } from "@/components/Agora";
import { FaixaProjetos, tela } from "@/components/FaixaProjetos";
import { JsonLd } from "@/components/JsonLd";
import { BotaoWhatsApp } from "@/components/Marca";
import { Chamar, Flutuante, Rodape, Topo } from "@/components/Moldura";
import { capabilities, faq, projects, timeline, type Project } from "@/content/landing";
import { faqSchema, founderSchema, graph, organizationSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { brl, site, whatsappLink, whatsappMessages } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${site.name} — Sites e agentes de IA para WhatsApp, a partir de R$ ${brl(site.prices.site)}`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

/** Posição de cada parte na entrada em cascata da seção. */
const i = (n: number) => ({ "--i": n }) as CSSProperties;

function Quadro({ p, fica }: { p: Project; fica: boolean }) {
  return (
    <span className={fica ? "quadro fica" : "quadro"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/projetos/${p.slug}.webp`} alt="" loading="lazy" decoding="async" {...tela} />
    </span>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema(true),
          founderSchema(),
          faqSchema(faq),
          serviceSchema({
            name: "Criação de sites",
            description: "Sites institucionais, lojas virtuais e sites dinâmicos com design exclusivo, SEO e integração com WhatsApp.",
            path: "/#precos",
            price: site.prices.site,
          }),
          serviceSchema({
            name: "Agentes de IA para WhatsApp",
            description: "Agente de IA que atende, qualifica e agenda 24 horas no WhatsApp e no site, treinado com os dados da empresa.",
            path: "/#precos",
            price: site.prices.agent,
          }),
        )}
      />
      <Topo />

      <main id="conteudo">
        <section className="hero" data-dobra>
          <h1>
            <span className="linha">
              <span>Clientes</span>
            </span>{" "}
            <span className="linha">
              <span>dia e noite</span>
            </span>
          </h1>
          <div className="hero-base">
            <p>
              Sites que vendem e agentes de IA que atendem no WhatsApp 24 horas. A partir de R$ {brl(site.prices.site)}.
            </p>
            <BotaoWhatsApp href={whatsappLink()} />
          </div>
        </section>

        <Agora />

        <section id="servicos" className="fazemos wrap secao" data-in>
          <h2 className="poster muted in">A Soluna faz</h2>
          <ul>
            {capabilities.map((c, n) => (
              <li key={c.name} className="in" style={i(n + 1)}>
                <h3 className="poster">{c.name}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="agente" className="atende wrap secao">
          <h2 className="lead">Como o agente de IA atende</h2>
          <ol className="trocas">
            <li data-in>
              <p className="passo in">Primeiro, o cliente chama. São 23:47 e a clínica fechou às 18h.</p>
              <p className="chamada in" style={i(1)}>
                Oi! Vocês atendem sábado? Queria marcar uma avaliação.
              </p>
              <div className="resposta in" style={i(3)} data-ui>
                <p className="balao">
                  Oi! Atendemos, sim: sábado, das 8h às 13h. Quer que eu veja os horários livres?
                  <span className="hora">23:47</span>
                </p>
              </div>
            </li>
            <li data-in>
              <p className="passo in">Depois, o agente entende o que ele precisa.</p>
              <p className="chamada in" style={i(1)}>
                Quero. De manhã, se tiver.
              </p>
              <div className="resposta in" style={i(3)} data-ui>
                <p className="balao">
                  Tenho sábado às 9h ou às 10h. A avaliação dura 40 minutos. Qual horário fica melhor?
                  <span className="hora">23:48</span>
                </p>
              </div>
            </li>
            <li data-in>
              <p className="passo in">Por fim, a venda fica encaminhada. De manhã, você encontra tudo pronto.</p>
              <p className="chamada in" style={i(1)}>
                Às 10h. Pode marcar.
              </p>
              <div className="resposta resultado" data-ui>
                <p className="balao in" style={i(3)}>
                  Agendado: sábado, às 10h. Mando um lembrete na sexta. Até lá!
                  <span className="hora">23:49</span>
                </p>
                <div className="aviso in" style={i(5)}>
                  <strong>Novo agendamento</strong>
                  <dl>
                    <dt>Cliente</dt>
                    <dd>Carla, pelo WhatsApp</dd>
                    <dt>Horário</dt>
                    <dd>Sábado, 10h</dd>
                    <dt>Atendido por</dt>
                    <dd>Agente de IA, às 23:49</dd>
                  </dl>
                </div>
              </div>
              <p className="exemplo small muted in" style={i(6)}>
                Conversa de exemplo, com uma clínica fictícia. O seu agente é treinado com os dados da sua empresa.
              </p>
            </li>
          </ol>
        </section>

        <section id="projetos" className="projetos secao">
          <div className="nomes wrap" data-in>
            <div className="in">
              <h2>Projetos reais:</h2>{" "}
              <p>
                {projects.map((p, n) => (
                  <span key={p.slug}>
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer">
                        {p.name}
                        <Quadro p={p} fica={n < 3} />
                      </a>
                    ) : (
                      <span className="sem-link">
                        {p.name}
                        <Quadro p={p} fica={n < 3} />
                      </span>
                    )}
                    {n < projects.length - 2 ? ", " : n === projects.length - 2 ? " e " : "."}
                  </span>
                ))}
              </p>
            </div>
            <p className="conta lead in" style={i(1)}>
              Mais de {site.stats.projects} sites entregues em {site.stats.years} anos.
            </p>
          </div>

          <FaixaProjetos />
        </section>

        <section id="prazos" className="prazos wrap secao" data-in>
          <h2 className="poster in">
            Do orçamento <span className="recuo">ao ar</span>
          </h2>
          <table className="in" style={i(1)}>
            <caption className="sr">Etapas e prazos de um projeto com a Soluna</caption>
            <thead className="sr">
              <tr>
                <th scope="col">Quando</th>
                <th scope="col">Etapa</th>
                <th scope="col">O que acontece</th>
                <th scope="col">Condição</th>
              </tr>
            </thead>
            <tbody>
              {timeline.map((t) => (
                <tr key={t.step}>
                  <th scope="row">{t.when}</th>
                  <td className="etapa">{t.step}</td>
                  <td className="oque">{t.what}</td>
                  <td className="selo">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="precos" className="precos" data-sem-flutuante>
          <div className="plano plano-sol" data-in>
            <h2 className="poster in">Sites</h2>
            <p className="para in" style={i(1)}>
              Para a empresa aparecer no Google e receber contatos.
            </p>
            <p className="incluso in" style={i(2)}>
              Site institucional, loja virtual ou site dinâmico. Design exclusivo, SEO, integração com WhatsApp, domínio,
              hospedagem e e-mail configurados, certificado de segurança e treinamento para você atualizar tudo.
            </p>
            <div className="base in" style={i(3)}>
              <p className="preco">
                <span className="valor">
                  <span className="rs">R$</span>
                  <span data-conta={site.prices.site}>{brl(site.prices.site)}</span>
                </span>
                <span className="mais">é o valor inicial de um site</span>
              </p>
              <BotaoWhatsApp href={whatsappLink(whatsappMessages.site)} />
            </div>
          </div>

          <div className="plano plano-lua" data-in>
            <h2 className="poster in">Agentes de IA</h2>
            <p className="para in" style={i(1)}>
              Para o WhatsApp responder sozinho, 24 horas.
            </p>
            <p className="incluso in" style={i(2)}>
              Atendimento no WhatsApp e no site, treinado com os dados da sua empresa. Tira dúvidas, qualifica, agenda e
              transfere para uma pessoa quando precisa. Com relatórios e ajustes todo mês.
            </p>
            <div className="base in" style={i(3)}>
              <p className="preco">
                <span className="valor">
                  <span className="rs">R$</span>
                  <span data-conta={site.prices.agent}>{brl(site.prices.agent)}</span>
                </span>
                <span className="mais">é o valor inicial da implantação, mais a mensalidade</span>
              </p>
              <BotaoWhatsApp href={whatsappLink(whatsappMessages.agent)} />
            </div>
          </div>

          <p className="precos-nota wrap">
            O valor final depende do escopo e chega por escrito, antes de qualquer pagamento.{" "}
            <a className="link" href={whatsappLink(whatsappMessages.both)} target="_blank" rel="noopener noreferrer">
              Quer o site e o agente juntos? Peça o orçamento do pacote.
            </a>
          </p>
        </section>

        <section id="sobre" className="sobre wrap secao" data-in data-sem-flutuante>
          <div className="texto in">
            <h2>Jefferson Thales</h2>{" "}
            <p>
              é quem está por trás da Soluna. Há <mark>{site.stats.years} anos</mark> ele desenha, programa e publica sites
              para empresas do Brasil e dos <mark>Estados Unidos</mark>: são mais de{" "}
              <mark className="sol">{site.stats.projects} sites entregues</mark>, de clínicas e imobiliárias a lojas
              virtuais e plataformas de cursos. Hoje ele também treina agentes de IA que atendem no{" "}
              <mark className="campo">WhatsApp</mark> enquanto a empresa dorme. Você fala direto com quem faz o projeto,
              do primeiro orçamento ao suporte depois da entrega, sem intermediário e sem termo técnico. Cada site é feito
              para aparecer no <mark>Google</mark>, carregar rápido no celular e levar o visitante até a sua conversa.
              Cada agente aprende com os dados da sua empresa e só entra no ar depois que você aprova as conversas de
              teste.{" "}
              <a className="fecho" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                Chame no WhatsApp e conte o que você precisa.
              </a>
            </p>
          </div>
        </section>

        <section id="duvidas" className="duvidas wrap secao" data-in>
          <h2 className="poster in">Dúvidas</h2>
          <div className="respostas in" style={i(1)}>
            {faq.map((f) => (
              <p key={f.q}>
                <strong>{f.q}</strong> <span>{f.a}</span>
              </p>
            ))}
          </div>
        </section>

        <Chamar texto="Conte se você precisa de um site, de um agente de IA ou dos dois. A resposta chega em até 24 horas, sem compromisso." />
      </main>

      <Rodape />
      <Flutuante />
    </>
  );
}
