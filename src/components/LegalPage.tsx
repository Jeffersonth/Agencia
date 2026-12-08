import type { ReactNode } from "react";
import { Flutuante, Rodape, Topo } from "@/components/Moldura";
import { Container } from "@/components/ui";

/** Página de texto corrido (privacidade, termos). */
export function LegalPage({ title, updatedAt, children }: { title: string; updatedAt: string; children: ReactNode }) {
  const date = new Date(`${updatedAt}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <Topo />
      <main id="conteudo" className="relative overflow-x-clip pb-20 pt-32 md:pb-28 md:pt-40">
        <div aria-hidden className="aurora -top-40 left-1/2 h-[24rem] w-[52rem] -translate-x-1/2 bg-violet/25" />
        <Container className="relative max-w-3xl">
          <h1 className="titulo">{title}</h1>
          <p className="mt-3 text-[0.92rem] text-dim">Última atualização: {date}</p>
          <div className="prosa mt-10 text-[1rem]">{children}</div>
        </Container>
      </main>
      <Rodape />
      <Flutuante />
    </>
  );
}
