import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Termos de Uso",
  description: `Condições de uso do site da ${site.name}: conteúdo informativo, exemplos de projetos, propriedade intelectual, privacidade e foro.`,
  path: "/termos/",
});

// TODO: revisar com o jurídico antes de publicar.
export default function TermosPage() {
  return (
    <LegalPage title="Termos de Uso" updatedAt="2026-12-08">
      <p>Ao acessar este site, você concorda com estes Termos de Uso. Se não concordar, recomendamos não utilizar o site.</p>
      <h2>1. Conteúdo informativo</h2>
      <p>
        Os conteúdos deste site têm caráter informativo. Os preços exibidos são valores iniciais (“a partir de”) e os prazos são estimativas para
        projetos típicos. Preço, prazo e condições definitivos de cada projeto constam apenas na proposta comercial enviada por escrito.
      </p>
      <h2>2. Exemplos</h2>
      <p>
        A conversa do agente de IA mostrada no site é um exemplo, com uma empresa fictícia, e serve para ilustrar o funcionamento do serviço. Os
        sites listados em “Projetos reais” foram desenvolvidos para os respectivos clientes, a quem pertencem as marcas e os conteúdos exibidos.
      </p>
      <h2>3. Propriedade intelectual</h2>
      <p>
        Textos, marcas, layouts e demais elementos deste site pertencem à {site.name} ou a seus licenciantes e não podem ser reproduzidos sem
        autorização.
      </p>
      <h2>4. Privacidade</h2>
      <p>
        O tratamento de dados pessoais segue a nossa <Link href="/privacidade/">Política de Privacidade</Link>.
      </p>
      <h2>5. Foro</h2>
      <p>Fica eleito o foro do domicílio do cliente para dirimir questões relativas a estes Termos, salvo disposição legal em contrário.</p>
    </LegalPage>
  );
}
