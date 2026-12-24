import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";

const ogImage = { url: "/opengraph-image/", width: 1200, height: 630, alt: `${site.name} | ${site.tagline}` };

/** Metadata padrão de página: title, description, canonical e Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  /** Quando true, não aplica o sufixo " | [Nome]". */
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.url] },
  };
}

/* ───────────────────────────── Schema.org ───────────────────────────── */

const ORG_ID = `${site.url}/#organization`;
const FOUNDER_ID = `${site.url}/#fundador`;

export function organizationSchema(full = false) {
  const base = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    description: site.description,
    areaServed: { "@type": "Country", name: "Brasil" },
    founder: { "@id": FOUNDER_ID },
    sameAs: [site.social.instagram, site.founder.url],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: `+${site.contact.whatsapp}`,
      email: site.contact.email,
      areaServed: "BR",
      availableLanguage: "Portuguese",
    },
  };
  if (!full) return base;
  return {
    ...base,
    taxID: site.cnpj,
    foundingDate: String(site.foundingYear),
    knowsAbout: ["Agentes de IA", "Automação de processos", "Criação de sites"],
  };
}

export function founderSchema() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: site.founder.name,
    jobTitle: site.founder.jobTitle,
    worksFor: { "@id": ORG_ID },
    knowsAbout: site.founder.knowsAbout,
    sameAs: [site.founder.url, site.social.instagram],
    url: site.founder.url,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "pt-BR",
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema(faq: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  price,
  monthly,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  price?: number;
  /** Quando true, o preço é uma mensalidade. */
  monthly?: boolean;
  serviceType?: string;
}) {
  return {
    "@type": "Service",
    name,
    description,
    serviceType: serviceType ?? name,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Brasil" },
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "BRL",
            priceSpecification: {
              "@type": monthly ? "UnitPriceSpecification" : "PriceSpecification",
              minPrice: price,
              priceCurrency: "BRL",
              ...(monthly ? { unitCode: "MON" } : {}),
            },
            availability: "https://schema.org/InStock",
            url: absoluteUrl(path),
          },
        }
      : {}),
  };
}

export function articleSchema({ title, description, path, published, updated }: { title: string; description: string; path: string; published: string; updated: string }) {
  return {
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#artigo`,
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(ogImage.url),
    datePublished: published,
    dateModified: updated,
    inLanguage: "pt-BR",
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: absoluteUrl(i.path) })),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
