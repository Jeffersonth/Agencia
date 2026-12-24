# Soluna — landing page

Site da Soluna (domínio `solunaia.com.br`): **uma landing page** que leva o visitante ao WhatsApp
e **uma página de contato**. Vende criação de sites e agentes de IA para WhatsApp, com os mesmos
preços e a mesma finalidade do portfólio [jeffersonthales.com](https://www.jeffersonthales.com/).
Next.js com geração estática: tudo sai em HTML completo no servidor.

## Rodando localmente

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm start          # serve o build
npm run typecheck
npm run check      # com o site rodando: links, títulos, canonicals, H1, JSON-LD, sitemap, 404
```

Variáveis de ambiente (veja `.env.example`):

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domínio público. Usado em canonicals, sitemap, Schema.org, robots.txt e llms.txt. |
| `SMTP_USER` / `SMTP_PASS` | Mensagens do formulário por e-mail (Gmail: seu endereço + senha de app). Destino: `LEAD_EMAIL_TO` ou o e-mail de contato do site. Opcionais: `SMTP_HOST`, `SMTP_PORT`, `SMTP_FROM`. |
| `LEAD_WEBHOOK_URL` | Opcional. Também envia as mensagens para um webhook (n8n, Make, CRM). Sem e-mail nem webhook, elas vão só para o log do servidor. |
| `NEXT_PUBLIC_GA_ID` | Opcional. GA4 com aviso de consentimento (Consent Mode). Sem ele, nada é carregado. |
| `INDEXNOW_KEY` | Opcional. Publica `/indexnow-key.txt`; depois do deploy, rode `npm run indexnow`. |
| `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` | Opcionais. Verificação no Google Search Console e no Bing Webmaster Tools (meta tag). Entram no HTML no build: exigem reconstruir a imagem para mudar. |

## Páginas

| URL | O que é |
| --- | --- |
| `/` | Landing page: hero, números, problema, criação de sites (formatos, inclusos, extras, entrega), agentes de IA (demonstração, recursos, segmentos, implantação), site + agente, projetos reais, processo e prazos, preços, setores, quem faz, dúvidas e chamada final. |
| `/contato/` | WhatsApp, e-mail, horário, formulário e os passos até a proposta. |
| `/guia/`, `/guia/<slug>/` | Guias (SEO). Todo o texto fica em `src/content/guias.ts`; número só com fonte ou marcado como exemplo. |
| `/privacidade/`, `/termos/` | Textos legais (o formulário e o aviso de cookies apontam para eles). |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Gerados a partir de `src/lib/routes.ts` e `src/content/landing.ts`. |

Todos os endereços do site antigo (`/solucoes/…`, `/servicos/…`, `/setores/…`, `/cases/…`,
`/conteudo/…`, `/ferramentas/…`, `/metodo/`, `/sobre/`, `/diagnostico/` etc.) redirecionam
com 308 para `/` ou `/contato/` (`next.config.ts`).

## Estrutura

```
src/
  app/
    page.tsx               a landing page (todas as seções)
    contato/page.tsx       a página de contato
    privacidade/ termos/   textos legais
    api/lead/              recebe o formulário → e-mail (SMTP) e/ou LEAD_WEBHOOK_URL
    globals.css            o design system (cores, vidro, botões, luzes, movimento)
    robots.ts sitemap.ts llms.txt/ opengraph-image.tsx icon.svg
  content/guias.ts         textos dos guias
  content/segmentos.ts     links das páginas por segmento (subdomínios)
  content/landing.ts       TODO o conteúdo: serviços, inclusos, agente, projetos, prazos, dúvidas
  components/
    landing/Hero.tsx           primeira dobra (site real rolando + agente no celular)
    landing/ChatDemo.tsx       conversa de demonstração do agente, com digitação
    landing/ProjectGallery.tsx galeria de projetos com filtro
    Moldura.tsx            cabeçalho, rodapé e WhatsApp flutuante
    Efeitos.tsx            entradas ao rolar, contadores, luz que segue o cursor
    ParticleNetwork.tsx    rede de partículas do hero
    ui.tsx                 Container, títulos, botão de WhatsApp, logo
    LeadForm.tsx           formulário de contato
  lib/site.ts              nome, domínio, WhatsApp, e-mail, CNPJ, preços e mensagens do WhatsApp
  lib/seo.ts               metadata e Schema.org (Organization, Person, FAQPage, Service + Offer)
public/projetos/           capturas dos sites entregues
```

### Editando

- **Preços, WhatsApp, e-mail, CNPJ:** `src/lib/site.ts`. Os preços aparecem na página, no título,
  no Schema.org e no llms.txt a partir dali.
- **Textos das seções:** `src/content/landing.ts`. Para um projeto novo, adicione o item em
  `projects` e a captura da página em `public/projetos/<slug>.webp`.
- **Mensagens que chegam prontas no WhatsApp:** `whatsappMessages` em `src/lib/site.ts`.

## Design

Escuro premium: fundo azul-noite, luz em violeta e azul, cards de vidro e destaques luminosos.

- **Sora** (títulos) e **Inter** (texto), auto-hospedadas via `@fontsource-variable`; ícones `lucide-react`.
- Tokens e componentes visuais em `src/app/globals.css` (`.glass`, `.spot`, `.aro`, `.btn`, `.aurora`, `.grade`).
- Movimento: entrada do hero, rede de partículas, captura do site rolando na moldura, conversa do
  agente sendo digitada, contadores, borda de luz girando, luz que segue o cursor nos cards e
  entradas ao rolar. Tudo respeita `prefers-reduced-motion`, e o conteúdo aparece mesmo sem JavaScript.

## Regra de conteúdo

Só entra no site o que é real: projetos com endereço público, números do negócio e preços praticados.
Nada de depoimento ou métrica inventada. A conversa do agente de IA é um exemplo e está rotulada
como exemplo na página.

## Pendências do dono do site

- [ ] Confirmar razão social e CNPJ em `src/lib/site.ts`.
- [ ] Revisar Política de Privacidade e Termos com o jurídico.
- [ ] Depoimentos e resultados de clientes: adicionar quando houver material real e autorizado.
- [ ] Definir `NEXT_PUBLIC_GA_ID`; verificar o domínio no Google Search Console e no Bing Webmaster
      Tools (`GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`) e enviar `/sitemap.xml`.
- [ ] Configurar `SMTP_USER`/`SMTP_PASS` ou `LEAD_WEBHOOK_URL` para receber o formulário.

## Deploy

Produção: **https://solunaia.com.br**, em contêiner Docker na VPS da Hostinger, atrás do Traefik.
Passo a passo em [`DEPLOY.md`](DEPLOY.md).
