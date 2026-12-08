import Link from "next/link";
import { BotaoWhatsApp, Marca } from "@/components/Marca";
import { site, whatsappLink } from "@/lib/site";

/** Topo: a marca num canto, três links no outro. Não é uma barra e não acompanha a rolagem. */
export function Topo() {
  return (
    <header className="topo">
      <Marca />
      <nav aria-label="Principal">
        <ul>
          <li>
            <Link href="/#projetos">Projetos</Link>
          </li>
          <li>
            <Link href="/#precos">Preços</Link>
          </li>
          <li>
            <Link href="/contato/">Contato</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

/** Fecho da página: a faixa inteira é o botão e a palavra é o que ele faz. */
export function Chamar({ texto, mensagem }: { texto: string; mensagem?: string }) {
  return (
    <a
      className="chamar"
      href={whatsappLink(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chamar no WhatsApp"
      data-sem-flutuante
    >
      <span className="cima">
        <span className="frase">{texto}</span>
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden>
          <path d="M10 38 38 10M14 10h24v24" />
        </svg>
      </span>
      <span className="palavra" aria-hidden>
        Chamar
      </span>
    </a>
  );
}

/** Rodapé: o contato é a headline. */
export function Rodape() {
  return (
    <footer className="rodape" data-sem-flutuante>
      <div className="notas">
        <p>Sites que vendem e agentes de IA que atendem no WhatsApp.</p>
        <p>{site.contact.coverage}.</p>
        <p>{site.contact.hours}. O agente de IA atende 24 horas.</p>
        <Link href="/" className="topo-link link">
          Voltar ao início
        </Link>
      </div>

      <a className="fone" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        <span className="fone-rotulo">Orçamento gratuito pelo WhatsApp</span>
        {site.contact.whatsappDisplay}
      </a>

      <div className="meta">
        <p>
          {site.name} · CNPJ {site.cnpj}
        </p>
        <ul>
          <li>
            <Link href="/contato/" className="link">
              Contato
            </Link>
          </li>
          <li>
            <a href={`mailto:${site.contact.email}`} className="link">
              {site.contact.email}
            </a>
          </li>
          <li>
            <Link href="/privacidade/" className="link">
              Privacidade
            </Link>
          </li>
          <li>
            <Link href="/termos/" className="link">
              Termos
            </Link>
          </li>
        </ul>
        <p>Brasil, {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

/** WhatsApp sempre à mão: aparece depois da primeira dobra e some no fecho da página. */
export function Flutuante({ mensagem }: { mensagem?: string }) {
  return (
    <BotaoWhatsApp href={whatsappLink(mensagem)} className="flutua">
      <span className="rotulo">Chamar no WhatsApp</span>
    </BotaoWhatsApp>
  );
}
