import type { Metadata } from "next";
import Link from "next/link";
import { Rodape, Topo } from "@/components/Moldura";
import { Container, WhatsAppCTA } from "@/components/ui";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "O endereço mudou ou nunca existiu. Veja os sites e agentes de IA da Soluna na página inicial.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Topo />
      <main id="conteudo" className="relative flex min-h-[80vh] items-center overflow-hidden pb-20 pt-36">
        <div aria-hidden className="grade" />
        <div aria-hidden className="aurora left-1/2 top-[-8rem] h-[26rem] w-[52rem] -translate-x-1/2 bg-violet/35" />
        <Container className="relative text-center">
          <p className="text-gradient font-[family-name:var(--font-display)] text-[5.5rem] font-extrabold leading-none tracking-[-0.05em] md:text-[8rem]">404</p>
          <h1 className="titulo mt-4">Esta página não existe.</h1>
          <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed">O endereço mudou ou nunca existiu. Tudo o que a Soluna oferece está na página inicial.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-ghost">
              Ir para o início
            </Link>
            <WhatsAppCTA>Chamar no WhatsApp</WhatsAppCTA>
          </div>
        </Container>
      </main>
      <Rodape />
    </>
  );
}
