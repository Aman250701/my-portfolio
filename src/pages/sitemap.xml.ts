import type { APIRoute } from 'astro';
import { projects, siteConfig } from '../data/site';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() ?? siteConfig.url).replace(/\/$/, '');
  const lastmod = new Date().toISOString().split('T')[0];

  const routes = [
    '/',
    '/resume',
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  const urls = routes
    .map(
      (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
