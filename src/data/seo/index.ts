// The SEO map and its helpers. Entries live in one file per page group so
// engineers can edit in parallel; this module merges them in llms.txt order
// (core, security, features, integrations, API reference, use cases, blog,
// company) and validates the result.
//
// astro.config.mjs imports this module for the sitemap hooks, so keep it free
// of Astro-only APIs (no astro:* imports, no Astro globals).
import { isStrictBuild } from '../../../site.config.mjs';
import { NAV, hasNavItem, type Crumb } from '../nav';
import { FREE_CREDITS, SITE } from '../site';
import { apiSEO } from './api';
import { blogSEO } from './blog';
import { companySEO } from './company';
import { coreSEO } from './core';
import { featuresSEO } from './features';
import { integrationsSEO } from './integrations';
import { securitySEO } from './security';
import type { PageSEO, SEOMap } from './types';
import { useCasesSEO } from './use-cases';

export { SITE };
export type { PageSEO, SEOMap };

/** Appended to every <title> that does not name the product yet: " · klozq". */
export const TITLE_SUFFIX = ` · ${SITE.name}`;

const GROUPS: Array<[file: string, map: SEOMap]> = [
  ['core.ts', coreSEO],
  ['security.ts', securitySEO],
  ['features.ts', featuresSEO],
  ['integrations.ts', integrationsSEO],
  ['api.ts', apiSEO],
  ['use-cases.ts', useCasesSEO],
  ['blog.ts', blogSEO],
  ['company.ts', companySEO],
];

const duplicateKeys: string[] = [];
function merge(): SEOMap {
  const out: SEOMap = {};
  const seen = new Map<string, string>();
  for (const [file, map] of GROUPS) {
    for (const [route, entry] of Object.entries(map)) {
      const first = seen.get(route);
      if (first) duplicateKeys.push(`[seo] ${route} is defined in both seo/${first} and seo/${file}`);
      seen.set(route, file);
      out[route] = entry;
    }
  }
  return out;
}

/** Every route's entry, in llms.txt order. Keys end with "/" except '/' and '/404'. */
export const seo: SEOMap = merge();

/** A resolved entry: `title` is the full <title>, as fullTitle() builds it. */
export interface ResolvedSEO extends PageSEO {
  /** The page-specific part, without the suffix. */
  pageTitle: string;
  /** Share-card headline (og, or the page title). */
  ogHeadline: string;
}

/** Built URL path to SEO route: '/features/' stays, '/404/' and '/404.html' become '/404'. */
export function routeFromPath(pathname: string): string {
  let p = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (p === '') p = '/';
  if (p === '/404' || p === '/404/') return '/404';
  if (!p.endsWith('/')) p = `${p}/`;
  return p;
}

/** The full <title>: the page title plus the suffix, unless it already names the product. */
export function fullTitle(pageTitle: string): string {
  return pageTitle.toLowerCase().includes(SITE.name.toLowerCase()) ? pageTitle : `${pageTitle}${TITLE_SUFFIX}`;
}

/** The entry for a route, with optional overrides. Throws when it is missing. */
export function getSEO(route: string, override: Partial<PageSEO> = {}): ResolvedSEO {
  const entry = seo[route];
  if (!entry) {
    throw new Error(
      `[seo] no SEO entry for "${route}". Add one to the right file in src/data/seo/ (keys end with "/").`,
    );
  }
  const merged = { ...entry, ...override };
  return {
    ...merged,
    pageTitle: merged.title,
    title: fullTitle(merged.title),
    ogHeadline: merged.og ?? merged.title,
  };
}

/** Routes that belong in the sitemap and llms.txt (everything not marked noindex). */
export function indexableRoutes(): string[] {
  return Object.entries(seo)
    .filter(([, entry]) => !entry.noindex)
    .map(([route]) => route);
}

/** Absolute canonical URL for a route, always with the trailing slash. */
export function canonicalFor(route: string): string {
  if (route === '/404') throw new Error('[seo] /404 answers at any missing URL and has no canonical');
  const path = route.endsWith('/') ? route : `${route}/`;
  return `${SITE.url}${path}`;
}

/** Sitemap <lastmod> for a route, or undefined when no honest date is recorded. */
export function updatedFor(route: string): string | undefined {
  return seo[route]?.updated;
}

/** True for utility pages that carry noindex and stay out of the sitemap. */
export function isNoindex(route: string): boolean {
  return seo[route]?.noindex === true;
}

// --- JSON-LD anchors ---------------------------------------------------------
// One Organization node lives in SEO.astro under this @id; every other node
// that names the company references it instead of restating it.
export const ORG_ID = `${SITE.url}/#org`;
export const WEBSITE_ID = `${SITE.url}/#website`;
export const orgRef = () => ({ '@id': ORG_ID });

/**
 * BreadcrumbList for a trail that starts at Home and ends at the page, as
 * crumbsFor() in src/data/nav.ts returns it. BaseLayout adds this for you.
 */
export function breadcrumb(trail: Crumb[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: canonicalFor(crumb.path),
    })),
  };
}

// --- validation ----------------------------------------------------------------
export const TITLE_MIN = 50;
export const TITLE_MAX = 60;
export const META_MIN = 140;
export const META_MAX = 155;
export const OG_MAX = 60;

const ROUTE_KEY = /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)+$/;
const DASHES = /[\u2013\u2014]/;
const CLAIMS = [
  /\bfree\b/i,
  /trusted by/i,
  /\b(?:SOC ?2|ISO ?27001|HIPAA)\b/i,
  /GDPR[- ]compliant/i,
];

/** Problems with the SEO map. Strict builds fail on any; others print them. */
export function validateSEO(): string[] {
  const w: string[] = [...duplicateKeys];

  for (const item of NAV) {
    if (!seo[item.path]) w.push(`[seo] ${item.path} is in src/data/nav.ts but has no SEO entry`);
  }
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  const keywords = new Map<string, string>();

  for (const [route, e] of Object.entries(seo)) {
    if (!hasNavItem(route)) w.push(`[seo] ${route} has an SEO entry but no entry in src/data/nav.ts`);
    if (route !== '/' && route !== '/404' && !ROUTE_KEY.test(route)) {
      w.push(`[seo] key "${route}" must be a lowercase route ending with "/"`);
    }

    const title = fullTitle(e.title);
    if (e.title.endsWith(TITLE_SUFFIX)) w.push(`[seo] ${route} title already ends with "${TITLE_SUFFIX}"; the build adds it`);
    if (title.length < TITLE_MIN || title.length > TITLE_MAX) {
      w.push(`[seo] ${route} full title is ${title.length} chars (want ${TITLE_MIN}-${TITLE_MAX}): "${title}"`);
    }
    const d = e.description.length;
    if (d < META_MIN || d > META_MAX) {
      w.push(`[seo] ${route} description is ${d} chars (want ${META_MIN}-${META_MAX}): "${e.description}"`);
    }

    const tKey = title.toLowerCase();
    if (titles.has(tKey)) w.push(`[seo] ${route} has the same title as ${titles.get(tKey)}`);
    titles.set(tKey, route);
    const dKey = e.description.toLowerCase();
    if (descriptions.has(dKey)) w.push(`[seo] ${route} has the same description as ${descriptions.get(dKey)}`);
    descriptions.set(dKey, route);

    if (!e.noindex) {
      const kw = e.primaryKeyword?.trim();
      if (!kw) w.push(`[seo] ${route} needs a primaryKeyword (see src/data/seo/KEYWORDS.md)`);
      else {
        const k = kw.toLowerCase();
        if (keywords.has(k)) w.push(`[seo] ${route} targets "${kw}", already the primary keyword of ${keywords.get(k)}`);
        keywords.set(k, route);
        if (!title.toLowerCase().includes(k)) w.push(`[seo] ${route} title does not contain its primary keyword "${kw}"`);
      }
      if (!e.section) w.push(`[seo] ${route} needs a section (share-card eyebrow)`);
      if (!e.linkText) w.push(`[seo] ${route} needs linkText (llms.txt link text)`);
      if (!e.llms) w.push(`[seo] ${route} needs an llms line`);
      if (!e.updated) w.push(`[seo] ${route} needs an updated date (sitemap lastmod)`);
    }

    if (e.og && e.og.length > OG_MAX) w.push(`[seo] ${route} og headline is ${e.og.length} chars (max ${OG_MAX})`);
    if (e.updated && !/^\d{4}-\d{2}-\d{2}$/.test(e.updated)) {
      w.push(`[seo] ${route} updated must be YYYY-MM-DD, got "${e.updated}"`);
    } else if (e.updated && (Number.isNaN(Date.parse(e.updated)) || new Date(e.updated).toISOString().slice(0, 10) !== e.updated)) {
      // 2026-11-31 has the right form, and the sitemap would show 2026-12-01 for it.
      w.push(`[seo] ${route} updated is not a day of the calendar: "${e.updated}"`);
    }
    if (e.published && !/^\d{4}-\d{2}-\d{2}$/.test(e.published)) {
      w.push(`[seo] ${route} published must be YYYY-MM-DD, got "${e.published}"`);
    } else if (e.published && e.updated && e.published > e.updated) {
      w.push(`[seo] ${route} published (${e.published}) is later than updated (${e.updated})`);
    }

    for (const [field, text] of Object.entries({
      title: e.title,
      description: e.description,
      og: e.og,
      llms: e.llms,
      linkText: e.linkText,
    })) {
      if (!text) continue;
      if (DASHES.test(text)) w.push(`[seo] ${route} ${field} uses an en or em dash; use a comma, colon, period or " · "`);
      // The credits of a new account are the one thing that the site calls free.
      const claims = FREE_CREDITS ? text.replaceAll(FREE_CREDITS, '') : text;
      for (const re of CLAIMS) {
        if (re.test(claims)) w.push(`[seo] ${route} ${field} makes a claim the site cannot back (${re}): "${text}"`);
      }
    }
  }
  return w;
}

// Runs once per process at module load. Strict builds (RENDER=true, CI=true or
// STRICT=1) fail on any problem; other builds and dev print them and go on.
const g = globalThis as { __siteSeoChecked?: boolean };
const problems = validateSEO();
if (problems.length > 0) {
  const message = `SEO validation: ${problems.length} problem(s)\n${problems.join('\n')}`;
  if (isStrictBuild()) throw new Error(message);
  if (!g.__siteSeoChecked) console.warn(`\n[warn] ${message}\n`);
}
g.__siteSeoChecked = true;
