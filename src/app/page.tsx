import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  CalendarCheck,
  Car,
  ChartLine,
  Check,
  Clapperboard,
  Clock,
  Gauge,
  Globe,
  GraduationCap,
  Handshake,
  Headset,
  House,
  KeyRound,
  LayoutTemplate,
  ListFilter,
  Lock,
  MessageSquareText,
  MoonStar,
  MousePointerClick,
  Palette,
  Plane,
  Repeat,
  Search,
  Server,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  SprayCan,
  Stethoscope,
  Store,
  Tractor,
  UserCheck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ChatDemo } from "@/components/landing/ChatDemo";
import { Hero } from "@/components/landing/Hero";
import { ProjectGallery } from "@/components/landing/ProjectGallery";
import { SegmentLinks } from "@/components/SegmentLinks";
import { Flutuante, Rodape, Topo } from "@/components/Moldura";
import { Container, Section, SectionHeading, WhatsAppCTA, WhatsAppGlyph, cx, ordem } from "@/components/ui";
import {
  agentCan,
  agentFeatures,
  agentIncluded,
  agentSegments,
  agentSetup,
  deadlines,
  faq,
  funnel,
  pains,
  processSteps,
  reasons,
  sectors,
  siteExtras,
  siteHandover,
  siteIncluded,
  siteTypes,
  stats,
  techs,
} from "@/content/landing";
import { faqSchema, founderSchema, graph, organizationSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { brl, site, whatsappLink, whatsappMessages } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${site.name} | Criação de sites e agentes de IA para WhatsApp`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

/* Ícones de cada lista de conteúdo, na mesma ordem dos arquivos de conteúdo. */
const painIcons: LucideIcon[] = [Search, Palette, Gauge, MousePointerClick, MoonStar, Repeat];
const siteTypeIcons: LucideIcon[] = [Globe, ShoppingBag, ListFilter];
const includedIcons: LucideIcon[] = [Palette, Smartphone, Gauge, Search, MessageSquareText, Server, Lock, GraduationCap, ChartLine, Headset];
const agentIcons: LucideIcon[] = [Zap, UserCheck, CalendarCheck, Handshake];
const segmentIcons: LucideIcon[] = [Stethoscope, House, ShoppingBag, Wrench];
const funnelIcons: LucideIcon[] = [Search, LayoutTemplate, MessageSquareText, Bot, BadgeCheck];
const sectorIcons: LucideIcon[] = [Stethoscope, House, ShoppingBag, Wrench, GraduationCap, Plane, Car, Tractor, Wrench, SprayCan, Clapperboard, Shirt];
const reasonIcons: LucideIcon[] = [MessageSquareText, Sparkles, BadgeCheck, Check, KeyRound, Headset];

/** Ícone dentro de um quadrado luminoso. */
function Tile({ icon: I, tone = "violet", className }: { icon: LucideIcon; tone?: "violet" | "mint" | "sky"; className?: string }) {
  const tones = {
    violet: "bg-[linear-gradient(135deg,rgba(124,77,255,0.35),rgba(77,124,255,0.2))] text-lilac ring-violet-300/30",
    mint: "bg-mint/10 text-mint ring-mint/25",
    sky: "bg-blue/15 text-sky ring-sky/25",
  } as const;
  return (
    <span className={cx("inline-flex size-12 shrink-0 items-center justify-center rounded-2xl ring-1", tones[tone], className)}>
      <I aria-hidden className="size-[1.35rem]" strokeWidth={1.75} />
    </span>
  );
}

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-mint/15">
        <Check aria-hidden className="size-3 text-mint" strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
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
            path: "/#servicos",
            price: site.prices.site,
          }),
          serviceSchema({
            name: "Agentes de IA para WhatsApp",
            description: "Agente de IA que atende, qualifica e agenda 24 horas no WhatsApp e no site, treinado com os dados da empresa.",
            path: "/#agentes",
            price: site.prices.agentMonthly,
            monthly: true,
          }),
        )}
      />
      <Topo />

      <main id="conteudo" className="overflow-x-clip">
        <Hero />

        {/* Tecnologias */}
        <div className="relative border-y border-white/[0.07] bg-white/[0.02] py-6">
          <p className="sr-only">Tecnologias usadas nos projetos</p>
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="anim-esteira flex w-max">
              {[0, 1].map((copia) => (
                <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0 items-center">
                  {techs.map((t) => (
                    <li key={t} className="mx-7 flex items-center gap-3 whitespace-nowrap font-[family-name:var(--font-display)] text-[1.05rem] font-semibold text-dim">
                      <Sparkles aria-hidden className="size-4 text-violet-300" /> {t}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        {/* Números */}
        <Section className="!py-14 md:!py-20">
          <Container>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {stats.map((s, n) => (
                <li key={s.label} data-reveal style={ordem(n)} className="glass spot p-6 md:p-8">
                  <p className="text-gradient font-[family-name:var(--font-display)] text-[2.4rem] font-bold leading-none tracking-[-0.04em] md:text-[3.4rem]">
                    {s.prefix}
                    <span data-conta={s.value}>{s.value}</span>
                    {s.suffix}
                  </p>
                  <p className="mt-3 text-[0.95rem] leading-snug">{s.label}</p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        {/* O problema */}
        <Section id="problema">
          <Container>
            <SectionHeading
              eyebrow="Onde os clientes se perdem"
              title="Sua empresa perde clientes em dois lugares: no Google e no WhatsApp."
              text="Quem não encontra você na busca vai para o concorrente. Quem chama e fica sem resposta, também. São dois problemas diferentes, e a Soluna resolve os dois."
            />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pains.map((p, n) => (
                <li key={p.title} data-reveal style={ordem(n % 3)} className="glass spot flex gap-4 p-6">
                  <Tile icon={painIcons[n]} tone={n < 4 ? "violet" : "sky"} />
                  <div>
                    <h3 className="text-[1.08rem] font-semibold leading-snug">{p.title}</h3>
                    <p className="mt-1.5 text-[0.94rem] leading-relaxed">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-8 grid gap-4 md:grid-cols-2">
              <a href="#servicos" className="glass spot group flex items-center justify-between gap-5 p-6 hover:-translate-y-0.5">
                <div className="flex items-center gap-4">
                  <Tile icon={Globe} />
                  <p className="font-[family-name:var(--font-display)] text-[1.05rem] font-semibold text-ink">O site resolve o Google e o primeiro contato.</p>
                </div>
                <ArrowRight aria-hidden className="size-5 shrink-0 text-lilac transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#agentes" className="glass spot group flex items-center justify-between gap-5 p-6 hover:-translate-y-0.5">
                <div className="flex items-center gap-4">
                  <Tile icon={Bot} tone="mint" />
                  <p className="font-[family-name:var(--font-display)] text-[1.05rem] font-semibold text-ink">O agente de IA resolve o atendimento, 24 horas.</p>
                </div>
                <ArrowRight aria-hidden className="size-5 shrink-0 text-mint transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Container>
        </Section>

        <div aria-hidden className="fio" />

        {/* Criação de sites */}
        <Section id="servicos">
          <div aria-hidden className="aurora left-[-12rem] top-40 size-[30rem] bg-violet/20" />
          <Container className="relative">
            <SectionHeading
              eyebrow="Criação de sites"
              title="O site certo para o que a sua empresa precisa vender."
              text={
                <>
                  Três formatos, todos com design exclusivo, pensados para aparecer no Google e levar o visitante até o seu WhatsApp. A partir de{" "}
                  <strong className="font-semibold text-ink">R$ {brl(site.prices.site)}</strong>.
                </>
              }
            />

            <ul className="mt-12 grid gap-5 lg:grid-cols-3">
              {siteTypes.map((t, n) => (
                <li key={t.key} data-reveal style={ordem(n)} className="glass spot flex flex-col p-7 md:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <Tile icon={siteTypeIcons[n]} />
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-[0.78rem] font-semibold text-mint">
                      <Clock aria-hidden className="size-3.5" /> {t.deadline}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.4rem] font-bold">{t.name}</h3>
                  <p className="mt-1.5 font-medium text-lilac">{t.tagline}</p>
                  <p className="mt-3 text-[0.96rem] leading-relaxed">{t.text}</p>
                  <ul className="mt-5 grid gap-2.5 text-[0.94rem]">
                    {t.features.map((f) => (
                      <CheckItem key={f}>{f}</CheckItem>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-white/10 pt-4 text-[0.86rem] text-dim">
                    <span className="font-semibold text-mute">Ideal para:</span> {t.ideal}
                  </p>
                  <a
                    href={whatsappLink(`Olá! Vim pelo site da ${site.name} e quero um orçamento de ${t.name.toLowerCase()}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-auto inline-flex items-center gap-1.5 pt-6 font-[family-name:var(--font-display)] font-semibold text-sky"
                  >
                    Quero um orçamento <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Incluso em todo site */}
            <div className="mt-20">
              <SectionHeading eyebrow="Incluso em todo site" title="Tudo isto já vem no seu projeto, sem custo extra." />
              <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
                {siteIncluded.map((item, n) => (
                  <li key={item.title} data-reveal style={ordem(n % 5)} className="glass spot p-4 sm:p-5">
                    <Tile icon={includedIcons[n]} className="!size-10 !rounded-xl" />
                    <h3 className="mt-4 text-[1rem] font-semibold leading-snug">{item.title}</h3>
                    <p className="mt-1.5 text-[0.88rem] leading-relaxed">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Extras e entrega */}
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <div data-reveal className="glass p-7 md:p-8">
                <h3 className="text-[1.2rem] font-bold">Também pode entrar no seu projeto</h3>
                <p className="mt-2 text-[0.94rem]">Definimos juntos na proposta, conforme o que a sua empresa precisa.</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {siteExtras.map((e) => (
                    <li key={e} className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[0.86rem] text-ink">
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal style={ordem(1)} className="glass p-7 md:p-8">
                <h3 className="text-[1.2rem] font-bold">O site é seu. Isto fica com você:</h3>
                <ul className="mt-5 grid gap-2.5 text-[0.94rem] sm:grid-cols-2">
                  {siteHandover.map((h) => (
                    <CheckItem key={h}>{h}</CheckItem>
                  ))}
                </ul>
              </div>
            </div>

            <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
              <WhatsAppCTA message={whatsappMessages.site}>Pedir orçamento de site</WhatsAppCTA>
              <a href="#projetos" className="btn btn-ghost">
                Ver sites entregues
              </a>
            </div>
          </Container>
        </Section>

        {/* Agentes de IA */}
        <Section id="agentes" className="bg-night-2">
          <div aria-hidden className="grade opacity-70" />
          <div aria-hidden className="aurora right-[-10rem] top-10 size-[32rem] bg-blue/20" />
          <div aria-hidden className="aurora bottom-0 left-[-8rem] size-[26rem] bg-violet/20" />
          <Container className="relative">
            <SectionHeading
              eyebrow="Agentes de IA para WhatsApp"
              title="Um atendente que responde em segundos, 24 horas por dia."
              text={
                <>
                  Treinado com os dados da sua empresa, o agente conversa como uma pessoa, tira dúvidas, qualifica o contato e agenda. Você testa {site.prices.agentTrialDays} dias grátis. Depois, a partir de{" "}
                  <strong className="font-semibold text-ink">R$ {brl(site.prices.agentMonthly)} por mês</strong>.
                </>
              }
            />

            <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <div data-reveal>
                <ChatDemo />
                <p className="mt-4 text-[0.82rem] text-dim">Conversa de exemplo, com uma clínica fictícia. O seu agente é treinado com as informações da sua empresa.</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {agentFeatures.map((f, n) => (
                  <li key={f.title} data-reveal style={ordem(n)} className="glass spot flex gap-4 p-6">
                    <Tile icon={agentIcons[n]} tone="mint" />
                    <div>
                      <h3 className="text-[1.12rem] font-semibold">{f.title}</h3>
                      <p className="mt-1.5 text-[0.94rem] leading-relaxed">{f.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* O que ele faz */}
            <div data-reveal className="glass mt-6 p-7 md:p-9">
              <h3 className="text-[1.2rem] font-bold">Na prática, o agente de IA pode:</h3>
              <ul className="mt-6 grid gap-x-8 gap-y-3 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-3">
                {agentCan.map((c) => (
                  <CheckItem key={c}>{c}</CheckItem>
                ))}
              </ul>
              <p className="mt-7 border-t border-white/10 pt-5 font-[family-name:var(--font-display)] text-[1.05rem] font-semibold text-ink">
                Ele não substitui a sua equipe: cuida do repetitivo e <span className="text-gradient">entrega o cliente pronto para você fechar.</span>
              </p>
            </div>

            {/* Por segmento */}
            <h3 data-reveal className="mt-16 text-[1.3rem] font-bold">
              Como ele trabalha em cada tipo de negócio
            </h3>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {agentSegments.map((s, n) => (
                <li key={s.name} data-reveal style={ordem(n)} className="glass spot p-4 sm:p-6">
                  <Tile icon={segmentIcons[n]} tone="sky" />
                  <h4 className="mt-5 text-[1.08rem] font-semibold">{s.name}</h4>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ul>

            <div data-reveal className="glass mt-6 p-6 md:p-8">
              <h3 className="text-[1.2rem] font-bold">Veja o agente de IA do seu segmento</h3>
              <p className="mt-2 text-[0.94rem]">Cada página tem uma conversa de exemplo, a calculadora de perdas e as dúvidas daquele tipo de negócio.</p>
              <SegmentLinks className="mt-6" />
              <p className="mt-6 text-[0.94rem]">
                Quer entender antes de decidir? Leia o{" "}
                <Link href="/guia/agente-de-ia-para-whatsapp/" className="font-semibold text-sky underline underline-offset-4">
                  guia sobre agente de IA para WhatsApp
                </Link>
                .
              </p>
            </div>

            {/* Implantação */}
            <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div data-reveal>
                <h3 className="text-[1.3rem] font-bold">Do zero ao agente atendendo em 7 a 15 dias</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed">Você não precisa entender de tecnologia. Nós cuidamos do treinamento, dos testes e da conexão com o seu WhatsApp.</p>
                <div className="glass mt-7 p-6">
                  <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-lilac">Incluso no agente</p>
                  <ul className="mt-4 grid gap-2.5 text-[0.94rem]">
                    {agentIncluded.map((i) => (
                      <CheckItem key={i}>{i}</CheckItem>
                    ))}
                  </ul>
                </div>
                <WhatsAppCTA message={whatsappMessages.agent} className="mt-7">
                  Quero um agente de IA
                </WhatsAppCTA>
              </div>
              <ol className="relative grid gap-4">
                <span aria-hidden className="absolute bottom-6 left-[1.45rem] top-6 w-px bg-[linear-gradient(180deg,#7c4dff,#3fc6f5,transparent)]" />
                {agentSetup.map((s, n) => (
                  <li key={s.title} data-reveal style={ordem(n)} className="relative flex gap-5">
                    <span className="relative z-10 inline-flex size-[2.9rem] shrink-0 items-center justify-center rounded-full border border-violet-300/40 bg-panel font-[family-name:var(--font-display)] font-bold text-ink shadow-[0_0_24px_-4px_rgba(124,77,255,0.8)]">
                      {n + 1}
                    </span>
                    <div className="glass flex-1 p-5">
                      <h4 className="text-[1.05rem] font-semibold">{s.title}</h4>
                      <p className="mt-1 text-[0.92rem] leading-relaxed">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </Section>

        {/* Site + agente */}
        <Section id="juntos">
          <Container>
            <SectionHeading
              align="center"
              eyebrow="Site + agente de IA"
              title="Juntos, eles viram uma máquina de atender e vender."
              text="O site traz o cliente, o agente atende na hora e você entra só para fechar. Quem contrata os dois recebe o orçamento do pacote."
            />
            <ol className="relative mt-14 grid gap-4 md:grid-cols-5">
              <svg aria-hidden className="pointer-events-none absolute left-[10%] right-[10%] top-9 hidden h-2 w-[80%] md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
                <line x1="0" y1="1" x2="100" y2="1" stroke="#a48bff" strokeWidth="2" className="anim-corre" vectorEffect="non-scaling-stroke" />
              </svg>
              {funnel.map((f, n) => {
                const I = funnelIcons[n];
                return (
                  <li key={f.step} data-reveal style={ordem(n)} className="relative text-center">
                    <span className="relative z-10 mx-auto inline-flex size-[4.5rem] items-center justify-center rounded-3xl border border-white/15 bg-panel shadow-[0_0_40px_-8px_rgba(124,77,255,0.9)]">
                      <I aria-hidden className={cx("size-7", n === 3 ? "text-mint" : "text-lilac")} strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-5 text-[1.12rem] font-semibold">{f.step}</h3>
                    <p className="mx-auto mt-1.5 max-w-[15rem] text-[0.92rem] leading-relaxed">{f.text}</p>
                  </li>
                );
              })}
            </ol>
            <div data-reveal className="mt-12 flex justify-center">
              <WhatsAppCTA message={whatsappMessages.both} size="lg">
                Quero o site e o agente
              </WhatsAppCTA>
            </div>
          </Container>
        </Section>

        <div aria-hidden className="fio" />

        {/* Projetos */}
        <Section id="projetos">
          <div aria-hidden className="aurora right-[-10rem] top-20 size-[28rem] bg-violet/15" />
          <Container className="relative">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="Projetos reais"
                title={`Mais de ${site.stats.projects} sites entregues em ${site.stats.years} anos.`}
                text="Alguns deles, de setores bem diferentes. Passe o mouse para ver a página rolar e clique para abrir o site no ar."
              />
            </div>
            <div data-reveal className="mt-10">
              <ProjectGallery />
            </div>
          </Container>
        </Section>

        {/* Processo e prazos */}
        <Section id="processo" className="bg-night-2">
          <div aria-hidden className="aurora left-1/2 top-0 h-72 w-[50rem] -translate-x-1/2 bg-blue/15" />
          <Container className="relative">
            <SectionHeading
              eyebrow="Como funciona"
              title="Do primeiro contato ao projeto no ar, em 5 passos."
              text="Você acompanha cada etapa e aprova antes de seguir. Nada vai ao ar sem você ver."
            />
            <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((s, n) => (
                <li key={s.title} data-reveal style={ordem(n)} className="glass spot relative p-6">
                  <span className="font-[family-name:var(--font-display)] text-[2.6rem] font-extrabold leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(164,139,255,0.7)]">{n + 1}</span>
                  <h3 className="mt-5 text-[1.05rem] font-semibold leading-snug">{s.title}</h3>
                  <p className="mt-2 text-[0.9rem] leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>

            <h3 data-reveal className="mt-16 text-[1.3rem] font-bold">
              Prazos de entrega
            </h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {deadlines.map((d, n) => (
                <li key={d.what} data-reveal style={ordem(n)} className="glass spot flex items-center gap-5 p-6">
                  <p className="text-gradient shrink-0 font-[family-name:var(--font-display)] text-[2.3rem] font-bold leading-none tracking-[-0.04em]">{d.days}</p>
                  <div>
                    <p className="font-[family-name:var(--font-display)] font-semibold text-ink">{d.what}</p>
                    <p className="text-[0.9rem]">{d.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </Section>

        {/* Preços */}
        <Section id="precos">
          <div aria-hidden className="grade" />
          <div aria-hidden className="aurora left-1/2 top-24 h-[26rem] w-[56rem] -translate-x-1/2 bg-violet/25" />
          <Container className="relative">
            <SectionHeading
              align="center"
              eyebrow="Preços"
              title="Investimento claro, com proposta por escrito."
              text="Contrate só o site, só o agente de IA ou os dois juntos. O valor final depende do tamanho e das funcionalidades do projeto, e o orçamento é gratuito."
            />

            <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
              {/* Sites */}
              <div data-reveal className="aro">
                <div className="relative flex h-full flex-col rounded-[var(--radius-card)] bg-[#100e2c] p-8">
                  <span className="absolute right-6 top-6 rounded-full bg-[linear-gradient(120deg,#7c4dff,#4d7cff)] px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-white">Mais procurado</span>
                  <Tile icon={Globe} />
                  <h3 className="mt-6 text-[1.4rem] font-bold">Sites</h3>
                  <p className="mt-1 text-[0.94rem]">Para a empresa aparecer no Google e receber contatos.</p>
                  <p className="mt-7 text-[0.9rem]">a partir de</p>
                  <p className="font-[family-name:var(--font-display)] text-[3.2rem] font-bold leading-none tracking-[-0.04em] text-ink">
                    <span className="mr-1.5 text-[1.4rem] font-semibold text-mute">R$</span>
                    <span data-conta={site.prices.site}>{brl(site.prices.site)}</span>
                  </p>
                  <ul className="mt-8 grid gap-3 text-[0.94rem]">
                    {["Institucional, loja virtual ou site dinâmico", "Design exclusivo", "SEO para o Google", "Integração com WhatsApp", "Domínio, hospedagem e e-mail configurados", "Treinamento e 30 dias de suporte"].map((i) => (
                      <CheckItem key={i}>{i}</CheckItem>
                    ))}
                  </ul>
                  <div className="mt-auto pt-9">
                    <WhatsAppCTA message={whatsappMessages.site} className="w-full">
                      Pedir orçamento de site
                    </WhatsAppCTA>
                  </div>
                </div>
              </div>

              {/* Agentes */}
              <div data-reveal style={ordem(1)} className="glass spot flex flex-col p-8">
                <span className="absolute right-6 top-6 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-mint">24 horas</span>
                <Tile icon={Bot} tone="mint" />
                <h3 className="mt-6 text-[1.4rem] font-bold">Agentes de IA</h3>
                <p className="mt-1 text-[0.94rem]">Para o WhatsApp responder sozinho, a qualquer hora.</p>
                <p className="mt-7 text-[0.9rem]">a partir de</p>
                <p className="font-[family-name:var(--font-display)] text-[3.2rem] font-bold leading-none tracking-[-0.04em] text-ink">
                  <span className="mr-1.5 text-[1.4rem] font-semibold text-mute">R$</span>
                  <span data-conta={site.prices.agentMonthly}>{brl(site.prices.agentMonthly)}</span>
                  <span className="ml-1.5 text-[1.1rem] font-semibold tracking-normal text-mute">por mês</span>
                </p>
                <p className="mt-2 text-[0.9rem] text-lilac">
                  {site.prices.agentTrialDays} dias grátis. Implantação de R$ {brl(site.prices.agentSetup)}, em até {site.prices.agentSetupInstallments}x, só se você continuar.
                </p>
                <ul className="mt-6 grid gap-3 text-[0.94rem]">
                  {agentIncluded.map((i) => (
                    <CheckItem key={i}>{i}</CheckItem>
                  ))}
                </ul>
                <div className="mt-auto pt-9">
                  <WhatsAppCTA message={whatsappMessages.agent} variant="ghost" className="w-full">
                    Pedir orçamento de agente
                  </WhatsAppCTA>
                </div>
              </div>

              {/* Pacote */}
              <div data-reveal style={ordem(2)} className="glass spot flex flex-col p-8">
                <Tile icon={Sparkles} tone="sky" />
                <h3 className="mt-6 text-[1.4rem] font-bold">Site + agente de IA</h3>
                <p className="mt-1 text-[0.94rem]">Para atrair e atender com um só parceiro.</p>
                <p className="mt-7 text-[0.9rem]">orçamento</p>
                <p className="font-[family-name:var(--font-display)] text-[2.3rem] font-bold leading-[1.05] tracking-[-0.03em] text-ink">Pacote sob medida</p>
                <p className="mt-2 text-[0.9rem] text-lilac">valor conforme o projeto</p>
                <ul className="mt-6 grid gap-3 text-[0.94rem]">
                  {["Tudo o que vem no site", "Tudo o que vem no agente de IA", "Agente atendendo dentro do site", "Site e agente pensados juntos", "Um só contato para tudo"].map((i) => (
                    <CheckItem key={i}>{i}</CheckItem>
                  ))}
                </ul>
                <div className="mt-auto pt-9">
                  <WhatsAppCTA message={whatsappMessages.both} variant="ghost" className="w-full">
                    Pedir orçamento do pacote
                  </WhatsAppCTA>
                </div>
              </div>
            </div>

            <p data-reveal className="mx-auto mt-8 max-w-2xl text-center text-[0.9rem] text-dim">
              Os valores são iniciais. O preço final, o prazo e o que está incluso chegam por escrito na proposta, em até 24 horas, antes de qualquer pagamento.
            </p>
          </Container>
        </Section>

        {/* Setores */}
        <Section id="setores" className="!pt-0">
          <Container>
            <div data-reveal className="glass p-7 md:p-10">
              <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                <div>
                  <p className="eyebrow">Setores atendidos</p>
                  <h2 className="titulo mt-5">Para negócios de setores bem diferentes.</h2>
                  <p className="mt-3 text-[0.98rem] leading-relaxed">Cada setor tem a sua linguagem e o seu jeito de vender. O site e o agente são pensados para a realidade do seu.</p>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {sectors.map((s, n) => {
                    const I = sectorIcons[n];
                    return (
                      <li key={s} className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-[0.92rem] font-medium text-ink transition-colors hover:border-violet-300/50 hover:bg-violet/15">
                        <I aria-hidden className="size-4 text-lilac" /> {s}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </Container>
        </Section>

        {/* Quem faz */}
        <Section id="sobre" className="bg-night-2">
          <div aria-hidden className="aurora left-[-10rem] top-20 size-[28rem] bg-violet/20" />
          <Container className="relative">
            <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div data-reveal className="relative mx-auto w-full max-w-sm lg:max-w-none">
                <div className="aro">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/jefferson-thales.webp" alt="Jefferson Thales, fundador da Soluna" width={800} height={764} loading="lazy" className="relative block aspect-[4/5] w-full rounded-[var(--radius-card)] object-cover object-[50%_20%]" />
                </div>
                <p className="glass absolute -bottom-5 left-5 right-5 !rounded-2xl !bg-[#121032]/95 px-5 py-4 shadow-[var(--shadow-float)]">
                  <span className="block font-[family-name:var(--font-display)] font-semibold text-ink">{site.founder.name}</span>
                  <span className="text-[0.88rem]">Fundador da {site.name}. É com ele que você fala.</span>
                </p>
              </div>
              <div>
                <SectionHeading
                  eyebrow="Quem faz"
                  title="Você fala direto com quem cria o seu projeto."
                  text={
                    <>
                      Há {site.stats.years} anos, o Jefferson desenha, programa e publica sites para empresas do Brasil e dos Estados Unidos: são mais de {site.stats.projects} sites
                      entregues, de clínicas e imobiliárias a lojas virtuais e plataformas de cursos. Hoje, a {site.name} une design, tecnologia e inteligência artificial para a sua
                      empresa ser encontrada e atender bem, com comunicação clara e um projeto que você entende e consegue gerenciar sem depender de ninguém.
                    </>
                  }
                />
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {reasons.map((r, n) => (
                    <li key={r.title} data-reveal style={ordem(n % 2)} className="flex gap-4">
                      <Tile icon={reasonIcons[n]} className="!size-10 !rounded-xl" />
                      <div>
                        <h3 className="text-[1rem] font-semibold">{r.title}</h3>
                        <p className="mt-1 text-[0.9rem] leading-relaxed">{r.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </Section>

        {/* Dúvidas */}
        <Section id="duvidas">
          <Container>
            <SectionHeading align="center" eyebrow="Dúvidas" title="O que todo mundo pergunta antes de começar." text="Não achou a sua? Chame no WhatsApp e a resposta chega na hora." />
            <div data-reveal className="mt-12 grid gap-3 lg:grid-cols-2 lg:gap-x-5">
              {[faq.slice(0, Math.ceil(faq.length / 2)), faq.slice(Math.ceil(faq.length / 2))].map((coluna, c) => (
                <div key={c} className="grid content-start gap-3">
                  {coluna.map((f) => (
                    <details key={f.q} className="duvida glass group px-6 py-5 transition-colors">
                      <summary className="flex items-center justify-between gap-5 font-[family-name:var(--font-display)] text-[1.02rem] font-semibold text-ink">
                        {f.q}
                        <span className="mais inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-xl leading-none text-lilac" aria-hidden>
                          +
                        </span>
                      </summary>
                      <p className="mt-3 pr-10 text-[0.96rem] leading-relaxed">{f.a}</p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Chamada final */}
        <Section className="!pt-4">
          <Container>
            <div data-reveal className="aro">
              <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-[#0f0d2b] px-6 py-14 text-center md:px-14 md:py-20">
                <div aria-hidden className="grade" />
                <div aria-hidden className="aurora left-1/2 top-[-10rem] h-80 w-[46rem] -translate-x-1/2 bg-violet/45" />
                <div aria-hidden className="aurora bottom-[-10rem] right-[-6rem] size-80 bg-cyan/25" />
                <div className="relative">
                  <p className="eyebrow">Orçamento gratuito</p>
                  <h2 className="mx-auto mt-6 max-w-3xl text-[1.8rem] leading-[1.1] md:text-[2.8rem]">
                    Conte o que você precisa e receba a proposta <span className="text-gradient">em até 24 horas.</span>
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl text-[1.05rem] leading-relaxed">Um site, um agente de IA ou os dois. Sem compromisso, direto com quem vai fazer o seu projeto.</p>
                  <div className="mt-9 flex flex-wrap justify-center gap-3">
                    <WhatsAppCTA variant="wa" size="lg">
                      Chamar no WhatsApp
                    </WhatsAppCTA>
                    <a href="/contato/" className="btn btn-ghost btn-lg">
                      Enviar uma mensagem
                    </a>
                  </div>
                  <p className="mt-7 inline-flex items-center gap-2 text-[0.95rem] text-mute">
                    <WhatsAppGlyph className="size-4 text-wa" /> {site.contact.whatsappDisplay} · {site.contact.hours}
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <Rodape />
      <Flutuante />
    </>
  );
}
