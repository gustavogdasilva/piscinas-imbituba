import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { dados } from './src/dados';

// No GitHub Actions o nome do repositório vem pronto; no computador usa o padrão abaixo.
const [dono, repo] = (process.env.GITHUB_REPOSITORY ?? 'gustavogdasilva/piscinas-imbituba').split('/');
const dominio = dados.dominio as string;
const naRaiz = Boolean(dominio) || repo === `${dono}.github.io`;

export default defineConfig({
  site: dominio ? `https://${dominio}` : `https://${dono}.github.io`,
  base: naRaiz ? '/' : `/${repo}`,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [sitemap()],
  devToolbar: { enabled: false },
});
