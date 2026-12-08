// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://daniellecamargos.com.br'; // domínio confirmado (mesmo valor de siteConfig.url)

/** URLs serviço×local sem conteúdo da Maria (fallback noindex) — ficam fora do sitemap. */
function urlsSemConteudo() {
  const locais = JSON.parse(fs.readFileSync(new URL('./src/data/locais.json', import.meta.url), 'utf8'));
  const fora = new Set();
  for (const l of locais) {
    const arquivo = new URL(`./src/data/pages/${l.servico}-${l.cidade}.json`, import.meta.url);
    if (!fs.existsSync(arquivo)) fora.add(`${SITE}/${l.servico}/${l.cidade}/`);
  }
  return fora;
}

const fora = urlsSemConteudo();

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !fora.has(page) && !page.includes('/404'),
    }),
  ],
});
