// /robots.txt, generated so the Sitemap line always follows SITE_URL.
// Policy: search and AI assistant crawlers are welcome; SEO-tool and bulk
// scrapers that bring no visitors are asked to stay out. Everyone else may
// crawl. There is deliberately no public/robots.txt.
import type { APIRoute } from 'astro';
import { SITE } from '~/data/site';

const BLOCKED = [
  'AhrefsBot',
  'AhrefsSiteAudit',
  'SemrushBot',
  'SemrushBot-SA',
  'SemrushBot-BA',
  'SemrushBot-SI',
  'SemrushBot-SWA',
  'SemrushBot-CT',
  'SemrushBot-BM',
  'SemrushBot-SEOAB',
  'MJ12bot',
  'dotbot',
  'rogerbot',
  'BLEXBot',
  'DataForSeoBot',
  'serpstatbot',
  'SEOkicks',
  'spbot',
  'Bytespider',
];

const ALLOWED = [
  'Googlebot',
  'Googlebot-Image',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'Applebot-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'CCBot',
  'Amazonbot',
  'meta-externalagent',
  'meta-externalfetcher',
  'facebookexternalhit',
  'LinkedInBot',
  'Twitterbot',
  'Slackbot-LinkExpanding',
  'Discordbot',
];

export const GET: APIRoute = () => {
  const body = [
    '# SEO-tool and bulk crawlers that send no visitors',
    ...BLOCKED.map((bot) => `User-agent: ${bot}`),
    'Disallow: /',
    '',
    '# Search engines, AI assistants and link previews',
    ...ALLOWED.map((bot) => `User-agent: ${bot}`),
    'Allow: /',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE.url}/sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
