// /site.webmanifest, generated so the name comes from SITE (one source).
import type { APIRoute } from 'astro';
import { SITE } from '~/data/site';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: SITE.name,
        short_name: SITE.name,
        description: SITE.tagline,
        start_url: '/',
        display: 'browser',
        background_color: SITE.themeColor,
        theme_color: SITE.themeColor,
        icons: [
          { src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
          { src: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' },
          { src: '/logo.png', type: 'image/png', sizes: '512x512' },
        ],
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
