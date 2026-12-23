import { mkdirSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './site.config.mjs';
import { seo, fullTitle, updatedFor, isNoindex, routeFromPath, SITE } from './src/data/seo/index.ts';
import { NAV, spokesOf } from './src/data/nav.ts';
import { LEGAL } from './src/data/site.ts';

// Sitemap entries arrive as absolute URLs; the SEO map is keyed by route.
const routeOf = (url) => routeFromPath(new URL(url).pathname);

/**
 * Writes .astro/seo-manifest.json after every build: what each route's
 * <title>, description and primary keyword must be, and whether the owner has
 * filled in LEGAL, for scripts/check-seo.mjs (a plain Node script that cannot
 * import the TypeScript data itself).
 */
function seoManifest() {
  return {
    name: 'seo-manifest',
    hooks: {
      'astro:build:done': () => {
        const routes = Object.fromEntries(
          Object.entries(seo).map(([route, e]) => {
            const item = NAV.find((n) => n.path === route);
            const kind = route === '/' ? 'home' : spokesOf(route).length > 0 ? 'hub' : item?.parent === '/blog/' ? 'post' : 'page';
            return [
              route,
              {
                title: fullTitle(e.title),
                description: e.description,
                primaryKeyword: e.primaryKeyword ?? null,
                noindex: e.noindex === true,
                kind,
              },
            ];
          }),
        );
        mkdirSync('.astro', { recursive: true });
        writeFileSync(
          '.astro/seo-manifest.json',
          `${JSON.stringify({ siteUrl: SITE_URL, siteName: SITE.name, legal: Boolean(LEGAL.name && LEGAL.email), routes }, null, 2)}\n`,
        );
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  // URL policy (README "URL policy"): Render static sites serve directory
  // indexes but have no clean-URL feature, so every page is a folder with an
  // index.html, served and linked at /path/ with the trailing slash.
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      // noindex routes (/sign-in/, /create-account/) stay out; the integration drops /404 itself.
      filter: (page) => !isNoindex(routeOf(page)),
      // lastmod comes from the `updated` field of the route's SEO entry.
      // changefreq and priority are deliberately absent (Google ignores both).
      serialize(item) {
        const updated = updatedFor(routeOf(item.url));
        return updated ? { ...item, lastmod: updated } : item;
      },
    }),
    seoManifest(),
  ],
  // The integration writes sitemap-index.xml + sitemap-0.xml; postbuild's
  // scripts/normalize-sitemap.mjs folds them into the single /sitemap.xml.
  vite: {
    // Several dev servers can run from this folder at once (one per engineer or
    // agent); each needs its own dependency cache. Unset, Vite's default applies.
    cacheDir: process.env.VITE_CACHE_DIR || undefined,
    build: {
      // CSP readiness: scripts, fonts and images are never inlined. Small
      // stylesheets are, which the CSP allows (style-src 'unsafe-inline'): a
      // page then waits for one stylesheet instead of up to nine.
      assetsInlineLimit: (file, content) => file.endsWith('.css') && content.length < 16_384,
    },
  },
});
