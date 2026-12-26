import type { APIRoute } from 'astro';
import { emPrevia } from '../dados';
import { url } from '../lib/url';

export const GET: APIRoute = ({ site }) => {
  const linhas = ['User-agent: *', 'Allow: /'];
  if (!emPrevia) linhas.push('', `Sitemap: ${new URL(url('sitemap-index.xml'), site).href}`);
  return new Response(`${linhas.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
