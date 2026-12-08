import type { APIRoute } from 'astro';
import { SITE, published } from '../data/site';

export const GET: APIRoute = () => {
  const base = SITE.domain || 'https://example.com';
  const paths = ['/', '/portfolio', '/studio', '/contact', ...published().map((g) => `/portfolio/${g.slug}`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${base}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
