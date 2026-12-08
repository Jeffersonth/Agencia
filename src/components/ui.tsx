import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { site, whatsappLink } from "@/lib/site";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Posição do elemento na entrada em cascata (atraso em passos de 80 ms). */
export const ordem = (n: number) => ({ "--i": n }) as CSSProperties;

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("container-site", className)}>{children}</div>;
}

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cx("relative py-16 md:py-24", className)}>
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div data-reveal className={cx("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className={cx("titulo", eyebrow && "mt-5")}>{title}</Tag>
      {text && <p className="mt-4 text-[1.05rem] leading-relaxed text-mute md:text-[1.12rem]">{text}</p>}
    </div>
  );
}

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className ?? "size-5"} fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.07.89.9-2.99-.2-.31a8.2 8.2 0 1 1 6.85 3.73Zm4.5-6.14c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.7c1.56.67 2.17.73 2.95.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className ?? "size-5"} fill="none" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** O botão principal do site: sempre abre o WhatsApp com a mensagem já escrita. */
export function WhatsAppCTA({
  message,
  children = "Pedir orçamento gratuito",
  variant = "primary",
  size,
  className,
}: {
  message?: string;
  children?: ReactNode;
  variant?: "primary" | "ghost" | "wa";
  size?: "lg";
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cx("btn", variant === "primary" && "btn-primary", variant === "ghost" && "btn-ghost", variant === "wa" && "btn-wa", size === "lg" && "btn-lg", className)}
    >
      <WhatsAppGlyph className="relative z-10 size-5" />
      <span className="relative z-10">{children}</span>
    </a>
  );
}

/**
 * Símbolo da Soluna: lua crescente (luna) com o sol como nó de uma rede.
 * Violeta e azul da marca, com o sol em dourado.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" aria-hidden className={cx("size-9", className)}>
      <defs>
        <linearGradient id="lg-lua" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a48bff" />
          <stop offset="1" stopColor="#4d7cff" />
        </linearGradient>
        <linearGradient id="lg-sol" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#ff8a45" />
        </linearGradient>
        <mask id="lg-corte">
          <rect width="240" height="240" fill="#fff" />
          <circle cx="183" cy="94" r="91" fill="#000" />
        </mask>
      </defs>
      <circle cx="115" cy="120" r="95" fill="url(#lg-lua)" mask="url(#lg-corte)" />
      <g stroke="#a48bff" strokeWidth="8" strokeLinecap="round">
        <line x1="185" y1="87" x2="150" y2="44" />
        <line x1="185" y1="87" x2="214" y2="60" />
        <line x1="185" y1="87" x2="212" y2="128" />
      </g>
      <g fill="#c9b6ff">
        <circle cx="150" cy="44" r="11" />
        <circle cx="214" cy="60" r="11" />
        <circle cx="212" cy="128" r="11" />
      </g>
      <circle cx="185" cy="87" r="19" fill="url(#lg-sol)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cx("inline-flex shrink-0 items-center gap-2.5", className)} aria-label={`${site.name}, página inicial`}>
      <LogoMark />
      <span className="font-[family-name:var(--font-display)] text-[1.3rem] font-bold tracking-[-0.04em] text-ink">{site.name}</span>
    </Link>
  );
}
