import type { CSSProperties } from "react";
import { ArrowDown, CalendarCheck, Lock, MessageSquareText } from "lucide-react";
import { HeroChat } from "@/components/landing/ChatDemo";
import { ParticleNetwork } from "@/components/ParticleNetwork";
import { Container, WhatsAppCTA, ordem } from "@/components/ui";
import { brl, site } from "@/lib/site";

/** Composição do hero: o site (captura real rolando) e o agente atendendo no celular. */
function HeroVisual() {
  return (
    <div className="hero-in relative mx-auto w-full max-w-[34rem] lg:max-w-none" style={ordem(3)}>
      <div aria-hidden className="aurora -right-10 top-6 size-72 bg-violet/40" />
      <div aria-hidden className="aurora -left-8 bottom-0 size-60 bg-cyan/25" />

      {/* Navegador com um site entregue de verdade */}
      <div className="glass anim-flutua relative !bg-[#0d0c26]/90 shadow-[var(--shadow-float)]">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <p className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-[0.75rem] text-mute">
            <Lock aria-hidden className="size-3 shrink-0 text-mint" /> <span className="truncate">suaempresa.com.br</span>
          </p>
        </div>
        <div className="tela-rola h-[19rem] overflow-hidden rounded-b-[calc(var(--radius-card)-1px)] sm:h-[24rem]" style={{ "--janela": "24rem" } as CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/projetos/otimize-reparos.webp" alt="Site da Otimize Reparos, um dos projetos entregues pela Soluna" width={487} height={2550} className="block h-auto w-full" fetchPriority="high" />
        </div>
      </div>

      {/* Celular com o agente atendendo */}
      <div className="absolute -bottom-10 -left-2 w-[15.5rem] sm:-left-10 sm:w-[17rem]">
        <HeroChat />
      </div>

      {/* Avisos que flutuam em volta */}
      <p className="glass anim-flutua absolute -right-2 top-16 hidden items-center gap-2.5 !rounded-2xl !bg-[#121032]/95 px-4 py-3 text-[0.82rem] font-medium text-ink shadow-[var(--shadow-float)] [animation-delay:1.5s] sm:flex lg:-right-6">
        <span className="inline-flex size-8 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#7c4dff,#4d7cff)]">
          <MessageSquareText aria-hidden className="size-4 text-white" />
        </span>
        Novo contato pelo site
      </p>
      <p className="glass anim-flutua absolute -bottom-6 right-2 hidden items-center gap-2.5 !rounded-2xl !bg-[#121032]/95 px-4 py-3 text-[0.82rem] font-medium text-ink shadow-[var(--shadow-float)] [animation-delay:3s] sm:flex">
        <span className="inline-flex size-8 items-center justify-center rounded-xl bg-mint/20">
          <CalendarCheck aria-hidden className="size-4 text-mint" />
        </span>
        Agendado pela IA às 23:49
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40">
      <div aria-hidden className="grade" />
      <div aria-hidden className="aurora -top-40 left-1/2 h-[30rem] w-[62rem] -translate-x-1/2 bg-violet/35" />
      <div aria-hidden className="aurora -top-24 right-[-10rem] size-[26rem] bg-blue/25" />
      <ParticleNetwork className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />

      <Container className="relative grid items-center gap-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="eyebrow hero-in" style={ordem(0)}>
            Criação de sites e agentes de IA
          </p>
          <h1 className="hero-in mt-6 text-[1.9rem] leading-[1.08] sm:text-[2.5rem] lg:text-[3.1rem]" style={ordem(1)}>
            Sites que vendem e agentes de IA que atendem no WhatsApp <span className="text-gradient">24 horas por dia.</span>
          </h1>
          <p className="hero-in mt-6 max-w-xl text-[1.08rem] leading-relaxed md:text-[1.2rem]" style={ordem(2)}>
            A {site.name} cria o site que coloca sua empresa no Google e o agente de IA que responde, qualifica e agenda seus clientes pelo WhatsApp, a qualquer hora.
            Contrate um deles ou os dois juntos.
          </p>
          <div className="hero-in mt-9 flex flex-wrap gap-3" style={ordem(3)}>
            <WhatsAppCTA size="lg">Pedir orçamento gratuito</WhatsAppCTA>
            <a href="#precos" className="btn btn-ghost btn-lg">
              Ver preços <ArrowDown aria-hidden className="size-4" />
            </a>
          </div>
          <ul className="hero-in mt-9 flex flex-wrap gap-2.5 text-[0.9rem]" style={ordem(4)}>
            <li className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2">
              Sites a partir de <strong className="font-semibold text-ink">R$ {brl(site.prices.site)}</strong>
            </li>
            <li className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2">
              Agentes de IA a partir de <strong className="font-semibold text-ink">R$ {brl(site.prices.agentMonthly)} por mês</strong>
            </li>
          </ul>
          <p className="hero-in mt-6 text-[0.88rem] text-dim" style={ordem(5)}>
            +{site.stats.projects} sites entregues · {site.stats.years} anos de experiência · Resposta em até 24 horas · Todo o Brasil
          </p>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
