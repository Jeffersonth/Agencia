import { Building2, Clock, Mail, MapPin } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { Flutuante, Rodape, Topo } from "@/components/Moldura";
import { Container, WhatsAppCTA, WhatsAppGlyph, ordem } from "@/components/ui";
import { founderSchema, graph, organizationSchema, pageMetadata } from "@/lib/seo";
import { absoluteUrl, site, whatsappLink } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contato: orçamento gratuito pelo WhatsApp",
  description: `Fale com a ${site.name} pelo WhatsApp ${site.contact.whatsappDisplay} ou pelo formulário. Orçamento gratuito de sites e agentes de IA, com proposta por escrito em até 24 horas.`,
  path: "/contato/",
});

const depois = [
  { title: "Você conta o que precisa", text: "Pelo WhatsApp ou pelo formulário, em poucas linhas." },
  { title: "Recebe uma estimativa", text: "Sem compromisso, com as primeiras orientações." },
  { title: "Proposta por escrito", text: "Escopo, prazo e investimento em até 24 horas." },
];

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

      <main id="conteudo" className="overflow-x-clip">
        <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
          <div aria-hidden className="grade" />
          <div aria-hidden className="aurora -top-40 left-1/2 h-[28rem] w-[58rem] -translate-x-1/2 bg-violet/35" />
          <div aria-hidden className="aurora right-[-10rem] top-40 size-[24rem] bg-blue/20" />

          <Container className="relative">
            <div className="max-w-3xl">
              <p className="eyebrow hero-in" style={ordem(0)}>
                Contato
              </p>
              <h1 className="hero-in mt-6 text-[1.9rem] leading-[1.08] sm:text-[2.5rem] lg:text-[3.1rem]" style={ordem(1)}>
                Fale com a {site.name} e receba seu orçamento <span className="text-gradient">em até 24 horas.</span>
              </h1>
              <p className="hero-in mt-6 max-w-2xl text-[1.08rem] leading-relaxed md:text-[1.2rem]" style={ordem(2)}>
                Conte o que você precisa: um site, um agente de IA ou os dois. O orçamento é gratuito, sem compromisso, e você fala direto com quem vai fazer o seu projeto.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Canais */}
              <div className="grid content-start gap-4">
                <div className="aro hero-in" style={ordem(3)}>
                  <div className="relative rounded-[var(--radius-card)] bg-[#100e2c] p-7 md:p-8">
                    <p className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-mint">
                      <span className="size-1.5 rounded-full bg-mint shadow-[0_0_8px_#8affd6]" /> O jeito mais rápido
                    </p>
                    <h2 className="mt-4 text-[1.5rem] font-bold">Chame no WhatsApp</h2>
                    <p className="mt-2 text-[0.98rem] leading-relaxed">A mensagem já vai escrita. É só enviar e contar o que você precisa.</p>
                    <p className="mt-5 font-[family-name:var(--font-display)] text-[1.9rem] font-bold tracking-[-0.03em] text-ink">{site.contact.whatsappDisplay}</p>
                    <WhatsAppCTA variant="wa" size="lg" className="mt-6 w-full sm:w-auto">
                      Chamar no WhatsApp
                    </WhatsAppCTA>
                  </div>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  <li data-reveal className="glass spot flex items-start gap-4 p-6">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet/25 text-lilac">
                      <Mail aria-hidden className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-[1.02rem] font-semibold">E-mail</h2>
                      <a href={`mailto:${site.contact.email}`} className="break-all text-[0.96rem] text-sky hover:underline">
                        {site.contact.email}
                      </a>
                    </div>
                  </li>
                  <li data-reveal style={ordem(1)} className="glass spot flex items-start gap-4 p-6">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet/25 text-lilac">
                      <Clock aria-hidden className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-[1.02rem] font-semibold">Horário</h2>
                      <p className="text-[0.96rem]">{site.contact.hours}</p>
                    </div>
                  </li>
                  <li data-reveal style={ordem(2)} className="glass spot flex items-start gap-4 p-6">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet/25 text-lilac">
                      <MapPin aria-hidden className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-[1.02rem] font-semibold">Onde atendemos</h2>
                      <p className="text-[0.96rem]">{site.contact.coverage}</p>
                    </div>
                  </li>
                  <li data-reveal style={ordem(3)} className="glass spot flex items-start gap-4 p-6">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet/25 text-lilac">
                      <Building2 aria-hidden className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-[1.02rem] font-semibold">Empresa</h2>
                      <p className="text-[0.96rem]">
                        {site.name} · CNPJ {site.cnpj}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Formulário */}
              <div className="glass hero-in p-7 md:p-9" style={ordem(4)}>
                <h2 className="text-[1.5rem] font-bold">Prefere escrever por aqui?</h2>
                <p className="mt-2 text-[0.98rem] leading-relaxed">Preencha os campos e receba a resposta no seu WhatsApp, em até 24 horas.</p>
                <div className="mt-7">
                  <LeadForm origin="contato" />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* O que acontece depois + quem atende */}
        <section className="relative bg-night-2 py-16 md:py-24">
          <Container className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <p className="eyebrow" data-reveal>
                Depois que você chama
              </p>
              <h2 className="titulo mt-5" data-reveal>
                Três passos até a proposta na sua mão.
              </h2>
              <ol className="mt-9 grid gap-4">
                {depois.map((d, n) => (
                  <li key={d.title} data-reveal style={ordem(n)} className="glass spot flex items-center gap-5 p-6">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-violet-300/40 bg-panel font-[family-name:var(--font-display)] text-lg font-bold text-ink shadow-[0_0_24px_-4px_rgba(124,77,255,0.8)]">
                      {n + 1}
                    </span>
                    <div>
                      <h3 className="text-[1.08rem] font-semibold">{d.title}</h3>
                      <p className="text-[0.94rem]">{d.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <a href="/#precos" data-reveal className="btn btn-ghost mt-8">
                Ver preços e o que está incluso
              </a>
            </div>
            <div data-reveal className="relative mx-auto w-full max-w-sm">
              <div className="aro">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/jefferson-thales.webp" alt="Jefferson Thales, fundador da Soluna" width={800} height={764} className="relative block aspect-[4/5] w-full rounded-[var(--radius-card)] object-cover object-[50%_20%]" />
              </div>
              <p className="glass absolute -bottom-5 left-5 right-5 !rounded-2xl !bg-[#121032]/95 px-5 py-4 shadow-[var(--shadow-float)]">
                <span className="block font-[family-name:var(--font-display)] font-semibold text-ink">{site.founder.name}</span>
                <span className="inline-flex items-center gap-2 text-[0.88rem]">
                  <WhatsAppGlyph className="size-3.5 text-wa" />
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
                    É com ele que você fala.
                  </a>
                </span>
              </p>
            </div>
          </Container>
        </section>
      </main>

      <Rodape />
      <Flutuante />
    </>
  );
}
