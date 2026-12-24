import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Flutuante, Rodape, Topo } from "@/components/Moldura";
import { Container } from "@/components/ui";
import { guidePath, guides } from "@/content/guias";
import { breadcrumbSchema, graph, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Guias de agente de IA e WhatsApp para empresas",
  description: "Guias práticos sobre agentes de IA no WhatsApp: preços, testes, regras do CFM, LGPD e confirmação de consultas, com fontes e exemplos.",
  path: "/guia/",
});

const grupos = [
  { titulo: "Para qualquer empresa", itens: guides.filter((g) => !g.clinic) },
  { titulo: "Para clínicas", itens: guides.filter((g) => g.clinic) },
];

export default function Guias() {
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema([{ name: "Início", path: "/" }, { name: "Guias", path: "/guia/" }]))} />
      <Topo />
      <main id="conteudo" className="relative overflow-x-clip pb-20 pt-32 md:pb-28 md:pt-40">
        <div aria-hidden className="aurora -top-40 left-1/2 h-[24rem] w-[52rem] -translate-x-1/2 bg-violet/25" />
        <Container className="relative">
          <h1 className="titulo">Guias de agente de IA e WhatsApp</h1>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed">O que você precisa saber antes de contratar, com contas abertas, fontes e a parte que os vendedores costumam pular.</p>
          {grupos.map((grupo) => (
            <section key={grupo.titulo} className="mt-14">
              <h2 className="text-[1.4rem] font-bold">{grupo.titulo}</h2>
              <ul className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
                {grupo.itens.map((g) => (
                  <li key={g.slug}>
                    <h3 className="text-[1.12rem] font-semibold leading-snug">
                      <Link href={guidePath(g.slug)} className="text-sky underline-offset-4 hover:underline">
                        {g.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[0.96rem] leading-relaxed">{g.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Container>
      </main>
      <Rodape />
      <Flutuante />
    </>
  );
}
