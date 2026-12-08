import { siteConfig } from '../config/siteConfig';
import type { Combinacao } from './matriz';

const MARCA = ` | ${siteConfig.shortName}`;

/** Acrescenta " | Danielle Camargos" só quando o title continua ≤ 60 caracteres. */
export function tituloComMarca(base: string): string {
  return base.length + MARCA.length <= 60 ? base + MARCA : base;
}

/** "na Asa Sul, em Brasília – DF" / "em Brasília – DF". */
export function localCompleto(c: Pick<Combinacao, 'cidadeLabel' | 'emLocal'>): string {
  return c.cidadeLabel === siteConfig.area.cidade ? `${c.emLocal} – ${siteConfig.area.uf}` : `${c.emLocal}, em ${siteConfig.area.display}`;
}

/** Separa o fim do título (o nome do local) para receber o degradê. */
export function separarDestaque(titulo: string, termo: string): { titulo: string; destaque?: string } {
  const m = titulo.match(new RegExp(`^(.*\\S)\\s+(${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[.!?]?)$`));
  if (!m) return { titulo };
  return { titulo: m[1], destaque: m[2] };
}

export function garantirTamanho(rotulo: string, texto: string, min: number, max: number): string {
  if (texto.length < min || texto.length > max) {
    throw new Error(`[textos] ${rotulo} com ${texto.length} caracteres (esperado ${min}–${max}): "${texto}"`);
  }
  return texto;
}
