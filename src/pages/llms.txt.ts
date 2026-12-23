// /llms.txt, generated from the SEO map (src/data/seo/), the nav groups
// (src/data/nav.ts) and src/data/llms.ts at build time, so a page cannot ship
// without its line. The endpoint THROWS (and fails `astro build`) when a page
// in src/pages has no SEO entry, or when the SEO map lists a page that does
// not exist.
//
// Shape follows llmstxt.org: H1, blockquote summary, narrative without
// headings, then H2 sections that are link lists only, `## Optional` last.
import type { APIRoute } from 'astro';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { LLMS } from '~/data/llms';
import { NAV_GROUPS, navItem } from '~/data/nav';
import { SITE, canonicalFor, seo } from '~/data/seo';
import { LEGAL, whoRuns } from '~/data/site';
import { SIGN_IN } from '~/lib/app';
import { SECURITY_TXT_PATH } from '~/lib/security-txt';

const PAGE_EXT = /\.(astro|md|mdx)$/;

/** route -> source file, mirroring Astro's file-based routing for static pages. */
function pageFiles(): Map<string, string> {
  const dir = path.join(process.cwd(), 'src', 'pages');
  const out = new Map<string, string>();
  for (const raw of readdirSync(dir, { recursive: true }) as string[]) {
    const rel = raw.replace(/\\/g, '/');
    if (!PAGE_EXT.test(rel)) continue; // endpoints (.ts) are not pages
    const segs = rel.split('/');
    if (segs.some((s) => s.startsWith('_'))) continue; // Astro ignores these
    if (segs.some((s) => s.includes('['))) {
      throw new Error(`[llms.txt] dynamic page ${rel}: list its routes explicitly in the SEO map and teach llms.txt.ts about it`);
    }
    const name = rel.replace(PAGE_EXT, '').replace(/(^|\/)index$/, '');
    const route = name === '' ? '/' : name === '404' ? '/404' : `/${name}/`;
    out.set(route, `src/pages/${rel}`);
  }
  return out;
}

export const GET: APIRoute = () => {
  const pages = pageFiles();
  const problems: string[] = [];
  for (const [route, file] of pages) {
    if (!seo[route]) problems.push(`${file} has no entry in src/data/seo/`);
  }
  for (const [route, entry] of Object.entries(seo)) {
    if (!pages.has(route)) problems.push(`src/data/seo/ lists ${route} but src/pages has no such page`);
    if (!entry.noindex && !entry.llms) problems.push(`${route} has no llms line`);
  }
  if (problems.length) throw new Error(`[llms.txt] ${problems.length} problem(s):\n- ${problems.join('\n- ')}`);

  const line = (route: string) => {
    const e = seo[route];
    return `- [${e.linkText ?? navItem(route).label}](${canonicalFor(route)}): ${e.llms}`;
  };

  const sections: string[] = [];
  for (const group of NAV_GROUPS) {
    const routes = Object.keys(seo).filter((r) => !seo[r].noindex && navItem(r).group === group);
    if (routes.length === 0) continue;
    sections.push(`## ${group}`, '', ...routes.map(line), '');
  }

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${LLMS.summary}`,
    '',
    `**How it works.** ${LLMS.principle}`,
    '',
    `**Status.** ${LLMS.status}`,
    '',
    '**What it does**',
    '',
    ...LLMS.whatItDoes.map((s) => `- ${s}`),
    '',
    '**What it does not do**',
    '',
    ...LLMS.whatItDoesNot.map((s) => `- ${s}`),
    '',
    `**Canonical URLs.** Every page lives at ${SITE.url} under a path that ends with a slash, for example ${canonicalFor('/features/')}. Please cite those URLs.`,
    '',
    `**Who runs it.** ${whoRuns()} ${canonicalFor('/about/')} says more.`,
    '',
    `**Contact.** ${LEGAL.email}. People make an account and sign in at ${SIGN_IN}.`,
    '',
    ...sections,
    '## Optional',
    '',
    `- [Sitemap](${SITE.url}/sitemap.xml): every page with the date of its last change`,
    `- [robots.txt](${SITE.url}/robots.txt): crawler policy`,
    `- [security.txt](${SITE.url}${SECURITY_TXT_PATH}): where to report a security issue`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
