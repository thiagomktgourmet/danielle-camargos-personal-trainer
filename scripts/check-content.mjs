#!/usr/bin/env node
// Valida os 117 JSON da Maria em src/data/pages/ (rodar antes do deploy: npm run check:content).
// Falha (exit 1) se faltar arquivo, se algum for inválido ou se houver title/description/h1 duplicado.
import fs from 'node:fs';

const raiz = new URL('../', import.meta.url);
const locais = JSON.parse(fs.readFileSync(new URL('src/data/locais.json', raiz), 'utf8'));
const erros = [];
const vistos = { title: new Map(), description: new Map(), h1: new Map() };
const texto = (v) => typeof v === 'string' && v.trim().length > 0;
const paragrafos = (t) => t.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

for (const l of locais) {
  const nome = `src/data/pages/${l.servico}-${l.cidade}.json`;
  const arquivo = new URL(nome, raiz);
  if (!fs.existsSync(arquivo)) {
    erros.push(`${nome}: faltando`);
    continue;
  }
  let c;
  try {
    c = JSON.parse(fs.readFileSync(arquivo, 'utf8'));
  } catch (e) {
    erros.push(`${nome}: JSON inválido (${e.message})`);
    continue;
  }
  const problema = (m) => erros.push(`${nome}: ${m}`);
  if (!texto(c.title) || c.title.length > 60 || !c.title.includes(l.cidadeLabel)) problema(`title deve ter 1–60 caracteres e conter "${l.cidadeLabel}"`);
  if (!texto(c.description) || c.description.length < 50 || c.description.length > 155) problema('description deve ter 50–155 caracteres');
  if (!texto(c.h1) || !c.h1.includes(l.cidadeLabel)) problema(`h1 deve conter "${l.cidadeLabel}"`);
  if (!texto(c.hero_subtitle)) problema('hero_subtitle vazio');
  if (!Array.isArray(c.destaques) || c.destaques.length !== 3 || !c.destaques.every((d) => texto(d) && d.length <= 90)) problema('destaques: exatamente 3, cada um ≤ 90 caracteres');
  if (!texto(c.sobre_texto) || paragrafos(c.sobre_texto).length < 2) problema('sobre_texto: pelo menos 2 parágrafos separados por linha em branco');
  if (!Array.isArray(c.faq) || c.faq.length !== 3 || !c.faq.every((f) => texto(f?.pergunta) && texto(f?.resposta))) problema('faq: exatamente 3 itens com pergunta e resposta');
  for (const campo of ['title', 'description', 'h1']) {
    if (!texto(c[campo])) continue;
    const chave = c[campo].trim().toLowerCase();
    if (vistos[campo].has(chave)) problema(`${campo} duplicado com ${vistos[campo].get(chave)}`);
    else vistos[campo].set(chave, nome);
  }
}

if (erros.length > 0) {
  console.error(`[check:content] ${erros.length} problema(s):`);
  for (const e of erros.slice(0, 200)) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`[check:content] OK: ${locais.length} páginas com conteúdo válido.`);
