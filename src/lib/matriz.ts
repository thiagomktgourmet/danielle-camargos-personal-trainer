import dados from '../data/locais.json';

export interface Combinacao {
  servico: string;
  servicoLabel: string;
  cidade: string;
  cidadeLabel: string;
  emLocal: string;
  estado: string;
  principal: boolean;
}

export interface Servico {
  slug: string;
  label: string;
}

export interface Local {
  slug: string;
  label: string;
  emLocal: string;
}

const lista: readonly Combinacao[] = dados;

/** Todas as 117 combinações, na ordem oficial do locais.json. */
export function combinacoes(): readonly Combinacao[] {
  return lista;
}

/** 13 serviços únicos, na ordem oficial. */
export function servicos(): Servico[] {
  const vistos = new Map<string, Servico>();
  for (const c of lista) {
    if (!vistos.has(c.servico)) vistos.set(c.servico, { slug: c.servico, label: c.servicoLabel });
  }
  return [...vistos.values()];
}

/** 9 locais únicos, na ordem oficial. */
export function locais(): Local[] {
  const vistos = new Map<string, Local>();
  for (const c of lista) {
    if (!vistos.has(c.cidade)) vistos.set(c.cidade, { slug: c.cidade, label: c.cidadeLabel, emLocal: c.emLocal });
  }
  return [...vistos.values()];
}

export function servicoPorSlug(slug: string): Servico {
  const s = servicos().find((x) => x.slug === slug);
  if (!s) throw new Error(`[matriz] serviço desconhecido: ${slug}`);
  return s;
}

export function localPorSlug(slug: string): Local {
  const l = locais().find((x) => x.slug === slug);
  if (!l) throw new Error(`[matriz] local desconhecido: ${slug}`);
  return l;
}

/** URL relativa com barra final. Sem cidade → hub do serviço. */
export function urlPara(servico: string, cidade?: string): string {
  return cidade ? `/${servico}/${cidade}/` : `/${servico}/`;
}

export const SERVICO_PRINCIPAL = 'personal-trainer-presencial';
