import { siteConfig } from '../config/siteConfig';
import { locais } from './matriz';
import type { FaqItem } from './content';

export type JsonLd = Record<string, unknown>;

const abs = (path: string): string => new URL(path, siteConfig.url).href;
export const ID_NEGOCIO = `${siteConfig.url}/#negocio`;
export const ID_SITE = `${siteConfig.url}/#site`;

/** Place da área atendida: Brasília vira City; regiões viram Place "<Região>, Brasília – DF". */
export function lugar(cidadeLabel: string): JsonLd {
  if (cidadeLabel === siteConfig.area.cidade) {
    return { '@type': 'City', name: siteConfig.area.cidade, containedInPlace: { '@type': 'State', name: 'Distrito Federal' } };
  }
  return { '@type': 'Place', name: `${cidadeLabel}, ${siteConfig.area.display}` };
}

export function website(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': ID_SITE,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    inLanguage: siteConfig.locale,
    publisher: { '@id': ID_NEGOCIO },
  };
}

export function negocio(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    '@id': ID_NEGOCIO,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    telephone: siteConfig.telefone.schema,
    email: siteConfig.email,
    image: abs(siteConfig.ogDefault),
    logo: abs('/favicon.svg'),
    description: `${siteConfig.area.atendimento} em ${siteConfig.area.display}.`,
    sameAs: [siteConfig.instagram, siteConfig.googleBusiness],
    openingHoursSpecification: siteConfig.horario.schema.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...h.dias],
      opens: h.abre,
      closes: h.fecha,
    })),
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.area.cidade,
      addressRegion: siteConfig.area.uf,
      addressCountry: siteConfig.area.pais,
    },
    areaServed: locais().map((l) => lugar(l.label)),
  };
}

export function service(opts: { nome: string; tipo: string; descricao: string; url: string; area: JsonLd | JsonLd[] }): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.nome,
    serviceType: opts.tipo,
    description: opts.descricao,
    url: abs(opts.url),
    provider: { '@id': ID_NEGOCIO },
    areaServed: opts.area,
  };
}

export interface ItemTrilha {
  nome: string;
  url: string;
}

export function breadcrumb(itens: ItemTrilha[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nome,
      item: abs(it.url),
    })),
  };
}

export function faq(itens: FaqItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: itens.map((f) => ({
      '@type': 'Question',
      name: f.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: f.resposta },
    })),
  };
}
