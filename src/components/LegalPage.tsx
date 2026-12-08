import type { ReactNode } from "react";
import { Rodape, Topo } from "@/components/Moldura";

/** Página de texto corrido (privacidade, termos). */
export function LegalPage({ title, updatedAt, children }: { title: string; updatedAt: string; children: ReactNode }) {
  const date = new Date(`${updatedAt}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  return (
    <>
      <Topo />
      <main id="conteudo" className="pagina">
        <h1>{title}</h1>
        <p className="data">Última atualização: {date}</p>
        <div className="prosa">{children}</div>
      </main>
      <Rodape />
    </>
  );
}
