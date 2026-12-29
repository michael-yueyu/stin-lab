import { site } from '@config/site';
import { parseBibtex } from '@utils/bibtex';
import type { APIContext } from 'astro';

import bibRaw from '../data/papers.bib?raw';

const siteUrl = site.url.replace(/\/$/, '');
const base = (site.base ?? '').replace(/\/$/, '');

function loc(path: string): string {
  return `${siteUrl}${base}${path}`;
}

interface UrlEntry {
  url: string;
  lastmod?: string;
  changefreq?: string;
  priority?: number;
}

function urlEntry({ url, lastmod, changefreq, priority }: UrlEntry): string {
  return [
    '  <url>',
    `    <loc>${url}</loc>`,
    lastmod ? `    <lastmod>${lastmod}</lastmod>` : '',
    changefreq ? `    <changefreq>${changefreq}</changefreq>` : '',
    priority !== undefined ? `    <priority>${priority.toFixed(1)}</priority>` : '',
    '  </url>',
  ]
    .filter(Boolean)
    .join('\n');
}

export async function GET(_ctx: APIContext): Promise<Response> {
  const today = new Date().toISOString().split('T')[0];
  const entries = parseBibtex(bibRaw);

  const staticPaths = [
    ['/', '1.0', 'weekly'],
    ['/en/', '0.9', 'weekly'],
    ['/publications/', '0.8', 'monthly'],
    ['/en/publications/', '0.8', 'monthly'],
    ['/projects/', '0.8', 'monthly'],
    ['/en/projects/', '0.8', 'monthly'],
    ['/products/', '0.5', 'monthly'],
    ['/en/products/', '0.5', 'monthly'],
    ['/patents/', '0.7', 'monthly'],
    ['/en/patents/', '0.7', 'monthly'],
    ['/awards/', '0.7', 'monthly'],
    ['/en/awards/', '0.7', 'monthly'],
  ] as const;

  const staticUrls: UrlEntry[] = staticPaths.map(([path, priority, changefreq]) => ({
    url: loc(path),
    changefreq,
    priority: Number(priority),
    ...(path === '/' || path === '/en/' ? { lastmod: today } : {}),
  }));

  const detailUrls: UrlEntry[] = entries.flatMap((entry) => [
    { url: loc(`/publications/${entry.key}/`), changefreq: 'monthly', priority: 0.6 },
    { url: loc(`/en/publications/${entry.key}/`), changefreq: 'monthly', priority: 0.6 },
  ]);

  const allUrls = [...staticUrls, ...detailUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(urlEntry).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
