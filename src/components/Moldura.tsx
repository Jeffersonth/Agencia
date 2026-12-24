import Link from "next/link";
import { Building2, Clock, Mail, MapPin } from "lucide-react";
import { MenuCelular } from "@/components/MenuCelular";
import { InstagramGlyph, Logo, WhatsAppCTA, WhatsAppGlyph } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";

const nav = [
  { href: "/#servicos", label: "Sites" },
  { href: "/#agentes", label: "Agentes de IA" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#processo", label: "Processo" },
  { href: "/#precos", label: "Preços" },
  { href: "/#duvidas", label: "Dúvidas" },
  { href: "/contato/", label: "Contato" },
];

const navRodape = [...nav, { href: "/guia/", label: "Guias" }];

/** Cabeçalho fixo: transparente sobre o hero, fundo sólido depois de rolar. */
export function Topo() {
  return (
    <header className="topo fixed inset-x-0 top-0 z-50">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-night">
        Pular para o conteúdo
      </a>
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block whitespace-nowrap rounded-full px-3.5 py-2 text-[0.9rem] font-medium text-mute transition-colors hover:bg-white/10 hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <WhatsAppCTA className="!px-4 !py-2.5 !text-[0.9rem] sm:!px-5">Orçamento grátis</WhatsAppCTA>
          <MenuCelular itens={nav} />
        </div>
      </div>
    </header>
  );
}

export function Rodape() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-night-2">
      <div aria-hidden className="aurora -bottom-40 left-1/2 h-72 w-[60rem] -translate-x-1/2 bg-violet/25" />
      <div className="container-site relative grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:py-16">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed">
            Sites que vendem e agentes de IA que atendem no WhatsApp 24 horas. Orçamento gratuito, com proposta por escrito em até 24 horas.
          </p>
          <WhatsAppCTA variant="wa" className="mt-6">
            Chamar no WhatsApp
          </WhatsAppCTA>
        </div>
        <nav aria-label="Rodapé">
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.14em] text-ink">Navegue</p>
          <ul className="mt-5 grid gap-2.5 text-[0.98rem]">
            {navRodape.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.14em] text-ink">Contato</p>
          <ul className="mt-5 grid gap-3.5 text-[0.98rem]">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 transition-colors hover:text-ink">
                <WhatsAppGlyph className="size-4 text-wa" /> {site.contact.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-ink">
                <Mail aria-hidden className="size-4 text-lilac" /> {site.contact.email}
              </a>
            </li>
            <li>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 transition-colors hover:text-ink">
                <InstagramGlyph className="size-4 text-lilac" /> Instagram
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock aria-hidden className="mt-1 size-4 shrink-0 text-lilac" /> {site.contact.hours}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-lilac" /> {site.contact.coverage}
            </li>
            <li className="flex items-start gap-2.5">
              <Building2 aria-hidden className="mt-1 size-4 shrink-0 text-lilac" /> CNPJ {site.cnpj}
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/[0.08]">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-mute md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · CNPJ {site.cnpj}
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacidade/" className="hover:text-ink">
                Privacidade
              </Link>
            </li>
            <li>
              <Link href="/termos/" className="hover:text-ink">
                Termos
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

/** WhatsApp sempre à mão: aparece depois da primeira dobra. */
export function Flutuante() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      className="flutuante fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-wa px-4 py-3.5 font-[family-name:var(--font-display)] text-[0.95rem] font-semibold text-[#04210f] shadow-[0_18px_50px_-12px_rgba(37,211,102,0.75)] transition-[background-color] hover:bg-[#3be07a] sm:px-5"
    >
      <WhatsAppGlyph className="relative size-6" />
      <span className="relative hidden sm:inline">Fale no WhatsApp</span>
    </a>
  );
}
