import Link from "next/link";
import type { SVGProps } from "react";
import { site } from "@/lib/site";

/**
 * Símbolo da Soluna: a lua crescente (luna) com o sol como nó de uma rede.
 * Chapado: a lua na cor do texto, o sol na cor de destaque.
 */
export function Simbolo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 240" aria-hidden {...props}>
      <mask id="lua-corte">
        <rect width="240" height="240" fill="#fff" />
        <circle cx="183" cy="94" r="91" fill="#000" />
      </mask>
      <circle cx="115" cy="120" r="95" fill="currentColor" mask="url(#lua-corte)" />
      <g stroke="currentColor" strokeWidth="8" strokeLinecap="round">
        <line x1="185" y1="87" x2="150" y2="44" />
        <line x1="185" y1="87" x2="214" y2="60" />
        <line x1="185" y1="87" x2="212" y2="128" />
      </g>
      <g fill="currentColor">
        <circle cx="150" cy="44" r="11" />
        <circle cx="214" cy="60" r="11" />
        <circle cx="212" cy="128" r="11" />
      </g>
      <circle cx="185" cy="87" r="19" fill="var(--accent)" />
    </svg>
  );
}

export function Marca() {
  return (
    <Link href="/" className="marca" aria-label={`${site.name}, página inicial`}>
      <Simbolo />
      {site.name}
    </Link>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" {...props}>
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.07.89.9-2.99-.2-.31a8.2 8.2 0 1 1 6.85 3.73Zm4.5-6.14c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.85 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.18 3.7c1.56.67 2.17.73 2.95.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

/** O botão do site: sempre leva ao WhatsApp, com a mensagem já escrita. */
export function BotaoWhatsApp({ href, className, children = "Chamar no WhatsApp" }: { href: string; className?: string; children?: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className ? `btn ${className}` : "btn"}>
      <WhatsAppIcon />
      {children}
    </a>
  );
}
