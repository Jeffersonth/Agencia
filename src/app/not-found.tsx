import Link from "next/link";
import { BotaoWhatsApp } from "@/components/Marca";
import { Rodape, Topo } from "@/components/Moldura";
import { whatsappLink } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <Topo />
      <main id="conteudo" className="pagina">
        <h1>Esta página não existe</h1>
        <div className="prosa">
          <p>O endereço mudou ou nunca existiu. O site da Soluna agora cabe em uma página só: comece por ela ou chame direto no WhatsApp.</p>
        </div>
        <div className="acoes">
          <BotaoWhatsApp href={whatsappLink()} />
          <Link href="/" className="link">
            Ir para o início
          </Link>
        </div>
      </main>
      <Rodape />
    </>
  );
}
