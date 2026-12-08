import { combinacoes } from './matriz';

export interface FaqItem {
  pergunta: string;
  resposta: string;
}

export interface PageContent {
  title: string;
  description: string;
  h1: string;
  hero_subtitle: string;
  destaques: string[];
  sobre_texto: string;
  faq: FaqItem[];
}

const modules = import.meta.glob<PageContent>('/src/data/pages/*.json', { eager: true, import: 'default' });

/** Separa o sobre_texto em parágrafos (por linha em branco). */
export function paragrafos(texto: string): string[] {
  return texto
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

function validar(arquivo: string, c: PageContent, cidadeLabel: string): void {
  const erros: string[] = [];
  const texto = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
  if (!texto(c.title) || c.title.length > 60 || !c.title.includes(cidadeLabel)) erros.push('title (1–60 caracteres, contém o local)');
  if (!texto(c.description) || c.description.length < 50 || c.description.length > 155) erros.push('description (50–155 caracteres)');
  if (!texto(c.h1) || !c.h1.includes(cidadeLabel)) erros.push('h1 (contém o local)');
  if (!texto(c.hero_subtitle)) erros.push('hero_subtitle');
  if (!Array.isArray(c.destaques) || c.destaques.length !== 3 || !c.destaques.every((d) => texto(d) && d.length <= 90)) erros.push('destaques (exatamente 3, ≤ 90 caracteres)');
  if (!texto(c.sobre_texto) || paragrafos(c.sobre_texto).length < 2) erros.push('sobre_texto (≥ 2 parágrafos)');
  if (!Array.isArray(c.faq) || c.faq.length !== 3 || !c.faq.every((f) => texto(f?.pergunta) && texto(f?.resposta))) erros.push('faq (exatamente 3 com pergunta e resposta)');
  if (erros.length > 0) {
    throw new Error(`[conteudo] ${arquivo} inválido: ${erros.join('; ')}`);
  }
}

/** Conteúdo da Maria para a combinação, validado; null quando ainda não existe (fallback noindex). */
export function getPageContent(servico: string, cidade: string): PageContent | null {
  const arquivo = `/src/data/pages/${servico}-${cidade}.json`;
  const c = modules[arquivo] ?? null;
  if (!c) return null;
  const combo = combinacoes().find((x) => x.servico === servico && x.cidade === cidade);
  if (!combo) throw new Error(`[conteudo] ${arquivo} não corresponde a nenhuma combinação do locais.json`);
  validar(arquivo, c, combo.cidadeLabel);
  return c;
}

/** Quantas das 117 combinações ainda não têm conteúdo. */
export function faltantes(): number {
  return combinacoes().filter((c) => !modules[`/src/data/pages/${c.servico}-${c.cidade}.json`]).length;
}
