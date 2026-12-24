import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Política de Privacidade",
  description: `Como a ${site.name} coleta, usa, guarda e protege os dados pessoais de quem fala com a gente pelo site e pelo WhatsApp, conforme a LGPD.`,
  path: "/privacidade/",
});

// TODO: revisar com o jurídico/DPO antes de publicar.
export default function PrivacidadePage() {
  return (
    <LegalPage title="Política de Privacidade" updatedAt="2026-12-08">
      <p>
        Esta política explica como a {site.name}, inscrita no CNPJ {site.cnpj}, trata dados pessoais coletados neste site, em conformidade com a
        Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD).
      </p>
      <h2>1. Dados que coletamos</h2>
      <ul>
        <li>Dados informados por você no formulário de contato: nome, WhatsApp, tipo de projeto e a sua mensagem.</li>
        <li>Dados de navegação coletados por ferramentas de mensuração, como páginas visitadas e origem do acesso.</li>
        <li>Conversas pelo WhatsApp.</li>
      </ul>
      <h2>2. Para que usamos</h2>
      <ul>
        <li>Responder ao seu contato e enviar o orçamento ou a proposta que você pediu.</li>
        <li>Prestar os serviços contratados.</li>
        <li>Melhorar o site e medir o desempenho das páginas.</li>
        <li>Cumprir obrigações legais.</li>
      </ul>
      <h2>3. Bases legais</h2>
      <p>
        Tratamos dados com base no consentimento, na execução de contrato ou de procedimentos preliminares a pedido do titular, no legítimo interesse
        (por exemplo, para medir e melhorar o site) e no cumprimento de obrigação legal, conforme o caso.
      </p>
      <h2>4. Compartilhamento</h2>
      <p>
        Compartilhamos dados apenas com fornecedores necessários à operação (hospedagem, e-mail, ferramentas de mensuração e WhatsApp), sempre com
        obrigações de confidencialidade e segurança. Não vendemos dados pessoais.
      </p>
      <h2>5. WhatsApp</h2>
      <p>As conversas pelo WhatsApp são usadas apenas para atender você e dar andamento ao que foi solicitado.</p>
      <h2>6. Cookies</h2>
      <p>
        Os cookies de mensuração só são usados depois do seu aceite no aviso exibido no site. Você pode recusar e continuar navegando normalmente.
      </p>
      <h2>7. Armazenamento e segurança</h2>
      <p>
        Mantemos os dados pelo tempo necessário às finalidades acima ou exigido por lei, com controle de acesso e medidas técnicas de segurança.
      </p>
      <h2>8. Seus direitos</h2>
      <p>
        Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação, informação sobre compartilhamento e
        revogação do consentimento, entre outros direitos previstos no art. 18 da LGPD.
      </p>
      <h2>9. Contato do encarregado</h2>
      <p>
        Para exercer seus direitos ou tirar dúvidas, escreva para <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  );
}
