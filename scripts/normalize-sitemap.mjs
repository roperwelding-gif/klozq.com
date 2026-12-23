// Consolidate the Astro sitemap output into the conventional single file
// /sitemap.xml. @astrojs/sitemap always writes sitemap-index.xml plus
// sitemap-0.xml; with a single child (this site is far below the 45k entry
// limit) the index is dead weight, and crawlers and SEO tools expect
// /sitemap.xml. Runs as `postbuild` BEFORE scripts/check-seo.mjs, which
// validates the result (and fails on stale split files).
import { readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
const indexFile = path.join(dist, 'sitemap-index.xml');
const outFile = path.join(dist, 'sitemap.xml');

const index = await readFile(indexFile, 'utf8').catch(() => null);
if (!index) {
  console.error('normalize-sitemap: dist/sitemap-index.xml not found. Run `astro build` first.');
  process.exit(1);
}

const children = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname.replace(/^\//, ''),
);
if (children.length === 0) {
  console.error('normalize-sitemap: the sitemap index lists no child sitemaps');
  process.exit(1);
}
if (children.length > 1) {
  // One sitemap.xml may hold at most 50,000 URLs; more than one child means
  // the site passed the integration's entryLimit and genuinely needs an index.
  console.error(
    `normalize-sitemap: ${children.length} child sitemaps cannot be folded into one sitemap.xml (50k URL limit)`,
  );
  process.exit(1);
}

const child = path.join(dist, children[0]);
const xml = await readFile(child, 'utf8').catch(() => null);
if (!xml) {
  console.error(`normalize-sitemap: child sitemap ${children[0]} is missing`);
  process.exit(1);
}

if (children[0] !== 'sitemap.xml') {
  await rm(outFile, { force: true }); // stale file from a previous build
  await rename(child, outFile);
}
// The sitemap package behind @astrojs/sitemap writes every lastmod as a full
// timestamp (2026-12-23T00:00:00.000Z), and the integration has no option to
// stop it. The SEO map only knows the day (`updated`, YYYY-MM-DD), so write the
// day and no time that nobody recorded. scripts/check-seo.mjs insists on it.
await writeFile(outFile, xml.replace(/<lastmod>(\d{4}-\d{2}-\d{2})T00:00:00\.000Z<\/lastmod>/g, '<lastmod>$1</lastmod>'));
await rm(indexFile, { force: true });
// Belt and braces: clear any other split-sitemap strays from dist/.
for (const f of await readdir(dist)) {
  if (f.startsWith('sitemap-') && f.endsWith('.xml')) {
    await rm(path.join(dist, f), { force: true });
  }
}
console.log(`normalize-sitemap: dist/${children[0]} -> dist/sitemap.xml (index removed, lastmod as plain dates)`);
