import type { APIRoute } from 'astro';

const site = new URL(import.meta.env.PUBLIC_SITE_URL || 'http://localhost:4321');
const indexingEnabled = import.meta.env.PUBLIC_SITE_INDEXING?.trim().toLowerCase() !== 'false';

export const GET: APIRoute = () => {
  const rules = indexingEnabled
    ? ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('sitemap-index.xml', site).toString()}`]
    : ['User-agent: *', 'Allow: /'];

  return new Response(`${rules.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
