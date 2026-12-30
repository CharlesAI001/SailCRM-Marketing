import type { APIRoute } from 'astro';
import { topics } from '../data/topics';
import { blogArticles } from '../data/blog';
import { site as publicSite } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const buildDate = new Date().toISOString().slice(0, 10);
  const entries = publicSite.indexable
    ? [
        ...['/', '/marketing-system/', '/ai/', '/faq/', '/videos/', '/blog/', '/contact/'].map((path) => ({
          path,
          lastmod: buildDate,
        })),
        ...topics.map((t) => ({ path: `/product/${t.slug}/`, lastmod: buildDate })),
        ...blogArticles.map((b) => ({ path: `/blog/${b.slug}/`, lastmod: b.publishedAt || buildDate })),
      ]
    : [];
  const items = entries
    .map(
      ({ path, lastmod }) =>
        `  <url>\n    <loc>${new URL(path, site).href}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
    )
    .join('\n');
  const body = items
    ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`
    : `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
