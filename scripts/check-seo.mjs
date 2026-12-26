// SEO, link and safety invariants over the built site. Runs as `postbuild`,
// so a regression fails `npm run build` locally and on Render instead of
// shipping quietly.
//
// Failures always fail the build. Warnings print, and fail only strict builds
// (RENDER=true, CI=true or STRICT=1): en and em dashes in copy, and a sitemap
// URL without a lastmod. Claims, word counts and missing legal details are
// advisory and never fail.
//
// The expected <title>, description and primary keyword of every route come
// from .astro/seo-manifest.json, which astro.config.mjs writes from the SEO
// map at the end of `astro build`.
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { SITE_URL, isStrictBuild } from '../site.config.mjs';

const root = process.cwd();
const dist = path.join(root, 'dist');
const strict = isStrictBuild();
const OG = { width: 1200, height: 630 };
const failures = [];
const warnings = [];
const advisories = [];
const fail = (msg) => failures.push(msg);
const warn = (msg) => (strict ? failures : warnings).push(msg);
const advise = (msg) => advisories.push(msg);

// Strings from the template this site was adapted from. They must never ship.
// Stored encoded so this file does not contain them either.
const BANNED = ['Z3RtZm9ybm9vYnM=', 'ZGVhbGFyZW5h', 'dHlsZXI='].map((b) => Buffer.from(b, 'base64').toString('utf8'));
// The full name of an author in src/data/posts.ts is a byline, not a leftover.
// Nor is the address of a profile (`url` in posts.ts, `sameAs` of FOUNDER and SITE in
// src/data/site.ts): list it here as well.
const BYLINES = ['Tyler Roper'].map((name) => name.toLowerCase());

const exists = (p) => stat(p).then(() => true, () => false);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

/** Site path to built file (build.format 'directory': /tools/ -> tools/index.html). */
async function resolveInternal(href) {
  const clean = decodeURI(href.replace(/[?#].*$/, ''));
  if (clean === '' || clean === '/') return path.join(dist, 'index.html');
  const rel = clean.replace(/^\//, '');
  const candidates = clean.endsWith('/') ? [path.join(dist, rel, 'index.html')] : [path.join(dist, rel)];
  for (const c of candidates) {
    if ((await exists(c)) && (await stat(c)).isFile()) return c;
  }
  return null;
}

async function pngSize(file) {
  const buf = await readFile(file);
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const attr = (html, re) => html.match(re)?.[1] ?? null;
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '·', times: '×', copy: '©' };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
const stripTags = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
/** Visible text: no scripts, styles or tags. */
const visibleText = (html) =>
  stripTags(html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' '));
/** Every `offers` value inside a JSON-LD node, however deep. */
const offersIn = (node) =>
  node && typeof node === 'object'
    ? Object.entries(node).flatMap(([key, value]) => (key === 'offers' ? [value].flat() : offersIn(value)))
    : [];
/** True when the text of <main> states the price: "$20", or "20 ... dollars" within one sentence. */
const statesPrice = (html, price) => {
  if (!/^\d+(\.\d+)?$/.test(String(price))) return false;
  const text = visibleText(html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '').replace(/(\d),(?=\d{3}\b)/g, '$1');
  const p = String(price).replace('.', '\\.');
  return new RegExp(`\\$${p}\\b|\\b${p}\\b[^.]*\\bdollars\\b`).test(text);
};
const tagAttr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1] ?? null;

if (!(await exists(dist))) {
  console.error('check-seo: dist/ not found. Run `astro build` first.');
  process.exit(1);
}
const manifestFile = path.join(root, '.astro', 'seo-manifest.json');
const manifest = JSON.parse(await readFile(manifestFile, 'utf8').catch(() => 'null'));
if (!manifest) {
  console.error('check-seo: .astro/seo-manifest.json not found. It is written by astro.config.mjs during `astro build`.');
  process.exit(1);
}
if (manifest.siteUrl !== SITE_URL) fail(`seo-manifest was built for ${manifest.siteUrl}, but SITE_URL is ${SITE_URL}: rebuild`);
const routes = manifest.routes;
const fileForRoute = (route) => (route === '/404' ? path.join(dist, '404.html') : path.join(dist, route.replace(/^\//, ''), 'index.html'));

// --- sitemap ---------------------------------------------------------------
// One /sitemap.xml: scripts/normalize-sitemap.mjs folds the integration's
// sitemap-index.xml + sitemap-0.xml into it before this check runs.
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8').catch(() => null);
if (!sitemap) fail('dist/sitemap.xml is missing');
for (const f of await readdir(dist)) {
  if (f.startsWith('sitemap-') && f.endsWith('.xml')) fail(`stale split sitemap file: dist/${f}`);
}
const locs = sitemap ? [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]) : [];
if (locs.length === 0) fail('sitemap has no <loc> entries');
if (new Set(locs).size !== locs.length) fail('sitemap repeats a <loc>');
for (const loc of locs) {
  if (!loc.startsWith(`${SITE_URL}/`)) fail(`sitemap loc is not on ${SITE_URL}: ${loc}`);
  if (!loc.endsWith('/')) fail(`sitemap loc must end with "/": ${loc}`);
  if (/\.html$/.test(loc)) fail(`sitemap loc has an .html suffix: ${loc}`);
}
// The SEO map only knows the day a page last changed, so the sitemap gives
// the day (scripts/normalize-sitemap.mjs cuts off the time the package adds).
for (const m of sitemap?.matchAll(/<lastmod>([^<]+)<\/lastmod>/g) ?? []) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(m[1])) fail(`sitemap lastmod is not a plain date (YYYY-MM-DD): ${m[1]}`);
}
// The date each URL carries in the sitemap, to compare with the date the page itself prints.
const lastmodOf = Object.fromEntries(
  [...(sitemap ?? '').matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})/g)].map((m) => [m[1], m[2]]),
);
for (const loc of locs) {
  if (!lastmodOf[loc]) warn(`sitemap: ${loc} has no lastmod (give its SEO entry an \`updated\` date)`);
}
const indexable = Object.entries(routes).filter(([, r]) => !r.noindex).map(([route]) => route);
for (const route of indexable) {
  if (!locs.includes(`${SITE_URL}${route}`)) fail(`${route}: indexable but missing from the sitemap`);
}

// --- every route in the SEO map has its page -------------------------------
for (const route of Object.keys(routes)) {
  if (!(await exists(fileForRoute(route)))) fail(`${route}: in the SEO map but ${path.relative(root, fileForRoute(route))} was not built`);
}

// --- per indexed page --------------------------------------------------------
const ogImagesSeen = new Set();
for (const loc of locs) {
  const route = loc.slice(SITE_URL.length) || '/';
  const expected = routes[route];
  const file = await resolveInternal(route);
  if (!file) {
    fail(`${route}: in the sitemap but no built file exists`);
    continue;
  }
  if (!expected) fail(`${route}: in the sitemap but not in the SEO map`);
  const html = await readFile(file, 'utf8');
  const titles = [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)];
  if (titles.length !== 1) fail(`${route}: expected 1 <title>, found ${titles.length}`);
  const title = titles[0] ? decode(titles[0][1]) : '';
  if (expected && title !== expected.title) fail(`${route}: <title> "${title}" differs from the SEO map "${expected.title}"`);
  const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
  if (h1s.length !== 1) fail(`${route}: expected 1 <h1>, found ${h1s.length}`);
  const kw = expected?.primaryKeyword;
  if (kw) {
    if (!title.toLowerCase().includes(kw.toLowerCase())) fail(`${route}: <title> does not contain the primary keyword "${kw}"`);
    const h1 = h1s[0] ? stripTags(h1s[0][0]).toLowerCase() : '';
    if (!h1.includes(kw.toLowerCase())) fail(`${route}: <h1> "${h1}" does not contain the primary keyword "${kw}"`);
  }
  const description = attr(html, /<meta name="description" content="([^"]*)"/);
  if (!description) fail(`${route}: no meta description`);
  else if (expected && decode(description) !== expected.description) fail(`${route}: meta description differs from the SEO map`);
  const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/);
  if (canonical !== loc) fail(`${route}: canonical "${canonical}" != sitemap loc "${loc}"`);
  const ogUrl = attr(html, /<meta property="og:url" content="([^"]+)"/);
  if (ogUrl !== loc) fail(`${route}: og:url "${ogUrl}" != canonical "${loc}"`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail(`${route}: in the sitemap but carries noindex`);
  const ogImage = attr(html, /<meta property="og:image" content="([^"]+)"/);
  if (!ogImage) fail(`${route}: no og:image`);
  else if (!ogImage.startsWith(`${SITE_URL}/og/`)) fail(`${route}: og:image is not a generated card: ${ogImage}`);
  else {
    const imgFile = await resolveInternal(ogImage.slice(SITE_URL.length));
    if (!imgFile) fail(`${route}: og:image ${ogImage} does not exist in dist/`);
    else {
      const size = await pngSize(imgFile);
      if (!size || size.width !== OG.width || size.height !== OG.height) {
        fail(`${route}: og:image is ${size ? `${size.width}x${size.height}` : 'not a PNG'}, want ${OG.width}x${OG.height}`);
      }
      ogImagesSeen.add(ogImage);
    }
  }
  const w = attr(html, /<meta property="og:image:width" content="(\d+)"/);
  const h = attr(html, /<meta property="og:image:height" content="(\d+)"/);
  if (w !== String(OG.width) || h !== String(OG.height)) fail(`${route}: og:image:width/height declare ${w}x${h}`);
  if (!attr(html, /<meta property="og:image:alt" content="([^"]+)"/)) fail(`${route}: no og:image:alt`);
  if (!/<meta name="twitter:card" content="summary_large_image"/.test(html)) fail(`${route}: no twitter:card`);
  if (!/<link rel="describedby" href="\/llms\.txt"/.test(html)) fail(`${route}: no <link rel="describedby"> to /llms.txt`);
  const types = [];
  let datesCompared = 0;
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const ld = JSON.parse(m[1]);
      if (!ld['@type']) fail(`${route}: a JSON-LD block has no @type`);
      else types.push(ld['@type']);
      if (/"(aggregateRating|review)"/.test(m[1])) fail(`${route}: JSON-LD claims ratings or reviews`);
      // An offer is a price, and the page states it too: "A pack costs 20, 50, 100 or 150 dollars".
      for (const offer of offersIn(ld)) {
        if (!statesPrice(html, offer.price)) fail(`${route}: JSON-LD offers a price (${offer.price}) that the page does not state`);
      }
      // A post has its date twice: `updated` in src/data/posts.ts (the page) and in src/data/seo/blog.ts (the sitemap).
      if (ld.dateModified) datesCompared += 1;
      if (ld.dateModified && lastmodOf[loc] && ld.dateModified !== lastmodOf[loc]) {
        fail(
          `${route}: the page says it last changed on ${ld.dateModified} (JSON-LD dateModified), the sitemap says ${lastmodOf[loc]}. ` +
            (expected?.kind === 'post'
              ? 'Give `updated` the same day in src/data/posts.ts and in the entry of the post in src/data/seo/blog.ts'
              : 'The sitemap reads `updated` of the entry of the page in src/data/seo/'),
        );
      }
    } catch (e) {
      fail(`${route}: JSON-LD does not parse (${e.message})`);
    }
  }
  // A post is the one kind of page with two sources for its date, so its date has to be there to compare.
  if (expected?.kind === 'post' && datesCompared === 0) fail(`${route}: a post without dateModified in its JSON-LD, so its date cannot be compared with the sitemap`);
  if (!types.includes('Organization')) fail(`${route}: no Organization JSON-LD`);
  if (!types.includes('WebSite')) fail(`${route}: no WebSite JSON-LD`);
  if (route !== '/' && !types.includes('BreadcrumbList')) fail(`${route}: no BreadcrumbList JSON-LD`);
  // Those three are the same on every page. A page also has a node of its own.
  if (!types.some((type) => !['Organization', 'WebSite', 'BreadcrumbList'].includes(type))) {
    fail(`${route}: no JSON-LD of its own (add one with a helper from src/lib/schema.ts)`);
  }
  if (route !== '/' && !/<nav aria-label="Breadcrumb"/.test(html)) fail(`${route}: no visible breadcrumbs`);

  // Length guidance (advisory).
  if (expected) {
    const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
    const words = visibleText(main.replace(/<nav[\s\S]*?<\/nav>/g, ' ')).split(' ').filter((t) => /[a-z0-9]/i.test(t)).length;
    const min = { home: 400, hub: 150, post: 800, page: 250 }[expected.kind] ?? 250;
    if (words < min) advise(`${route}: about ${words} words in <main> (aim for ${min}+ on a ${expected.kind})`);
  }
}
if (ogImagesSeen.size < locs.length) fail(`only ${ogImagesSeen.size} distinct share cards for ${locs.length} pages`);

// --- noindex pages -------------------------------------------------------------
for (const [route, r] of Object.entries(routes)) {
  if (!r.noindex) continue;
  const html = await readFile(fileForRoute(route), 'utf8').catch(() => null);
  if (html === null) continue; // reported above
  if (!/<meta name="robots" content="noindex/.test(html)) fail(`${route}: missing robots noindex`);
  if (locs.includes(`${SITE_URL}${route}`)) fail(`${route}: noindex page is in the sitemap`);
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  if (title !== r.title) fail(`${route}: <title> "${title}" differs from the SEO map "${r.title}"`);
}
const notFound = await readFile(path.join(dist, '404.html'), 'utf8').catch(() => null);
if (notFound === null) fail('dist/404.html is missing');
else {
  if (/rel="canonical"/.test(notFound)) fail('404.html: must not carry a canonical (it answers at any URL)');
  if (/property="og:url"/.test(notFound)) fail('404.html: must not carry og:url');
}

// --- every HTML file: structure, links, scripts, origins, copy ---------------
const allFiles = await walk(dist);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));
const htmlCache = new Map();
const readHtml = async (f) => {
  if (!htmlCache.has(f)) htmlCache.set(f, await readFile(f, 'utf8'));
  return htmlCache.get(f);
};
const fragmentChecks = [];
const foreign = (url) => /^(https?:)?\/\//i.test(url) && !url.startsWith(`${SITE_URL}/`) && url !== SITE_URL;

/** Fonts and images named in CSS (a file or an inlined <style>) come from this origin and exist. */
async function checkCss(rel, css) {
  for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
    const url = m[1];
    if (url.startsWith('data:')) continue;
    if (foreign(url)) fail(`${rel}: url() from another origin: ${url}`);
    else if (url.startsWith('/') && !(await resolveInternal(url))) fail(`${rel}: url(${url}) has no built target`);
  }
  if (/@import\s+(url\()?\s*["']?(https?:)?\/\//i.test(css)) fail(`${rel}: @import from another origin`);
}

for (const file of htmlFiles) {
  const rel = path.relative(dist, file).split(path.sep).join('/');
  const html = await readHtml(file);

  if (!/<html lang="en"/.test(html)) fail(`${rel}: <html> must carry lang="en"`);

  // Heading order: one level at a time going down, starting at h1.
  let prev = 0;
  for (const m of html.matchAll(/<h([1-6])[\s>]/g)) {
    const level = Number(m[1]);
    if (prev === 0 && level !== 1) fail(`${rel}: the first heading is h${level}, not h1`);
    else if (prev > 0 && level > prev + 1) fail(`${rel}: heading jumps from h${prev} to h${level}`);
    prev = level;
  }

  // Scripts: nothing inline but JSON-LD, nothing from another origin.
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    const src = tagAttr(`<x${attrs}>`, 'src');
    const type = tagAttr(`<x${attrs}>`, 'type');
    if (src) {
      if (foreign(src)) fail(`${rel}: script from another origin: ${src}`);
      if (m[2].trim()) fail(`${rel}: script with src also has inline code`);
    } else if (type !== 'application/ld+json') {
      fail(`${rel}: inline executable <script${attrs}> (CSP allows only external scripts and JSON-LD)`);
    }
  }
  for (const m of html.matchAll(/<[a-z][^>]*\s(on[a-z]+)=/gi)) fail(`${rel}: inline event handler ${m[1]}=`);

  // Resources: stylesheets, preloads, icons and images come from this origin.
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) await checkCss(`${rel} <style>`, m[1]);
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    const relAttr = (tagAttr(tag, 'rel') ?? '').toLowerCase();
    const href = tagAttr(tag, 'href');
    if (!href) continue;
    if (/(stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest)/.test(relAttr) && foreign(href)) {
      fail(`${rel}: <link rel="${relAttr}"> from another origin: ${href}`);
    }
    if (relAttr === 'canonical') continue;
    if (href.startsWith('/') && !(await resolveInternal(href))) fail(`${rel}: <link href="${href}"> has no built target`);
  }
  for (const m of html.matchAll(/<(img|source|video|audio|iframe|embed)\b[^>]*>/gi)) {
    const tag = m[0];
    for (const name of ['src', 'srcset', 'poster']) {
      const v = tagAttr(tag, name);
      if (!v) continue;
      for (const url of v.split(',').map((s) => s.trim().split(/\s+/)[0])) {
        if (foreign(url)) fail(`${rel}: <${m[1]}> loads from another origin: ${url}`);
        else if (url.startsWith('/') && !(await resolveInternal(url))) fail(`${rel}: <${m[1]} ${name}="${url}"> has no built target`);
      }
    }
    if (m[1].toLowerCase() === 'img') {
      if (tagAttr(tag, 'alt') === null) fail(`${rel}: <img> without alt`);
      if (!tagAttr(tag, 'width') || !tagAttr(tag, 'height')) fail(`${rel}: <img> without width and height`);
    }
  }

  // Links: internal targets exist, page links end with "/", fragments resolve.
  for (const m of html.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi)) {
    const href = m[1];
    if (/^javascript:/i.test(href)) fail(`${rel}: javascript: link`);
    if (/^(https?:|mailto:|tel:|data:)/i.test(href)) {
      if (href.startsWith(`${SITE_URL}/`)) advise(`${rel}: absolute link to this site (${href}); use a root-relative path`);
      continue;
    }
    if (href.startsWith('#')) {
      if (href.length > 1) fragmentChecks.push({ rel, file, id: href.slice(1) });
      continue;
    }
    if (!href.startsWith('/')) {
      fail(`${rel}: relative link "${href}"; use a root-relative path`);
      continue;
    }
    const pathPart = href.replace(/[?#].*$/, '');
    if (pathPart.endsWith('.html')) fail(`${rel}: link to a built filename ${href}; link the route with a trailing slash`);
    const lastSeg = pathPart.split('/').pop();
    if (!pathPart.endsWith('/') && !/\.[a-z0-9]+$/i.test(lastSeg)) fail(`${rel}: page link ${href} must end with "/"`);
    const target = await resolveInternal(pathPart);
    if (!target) {
      fail(`${rel}: internal link ${href} has no built target`);
      continue;
    }
    const hash = href.includes('#') ? href.slice(href.indexOf('#') + 1) : '';
    if (hash) fragmentChecks.push({ rel, file: target, id: decodeURIComponent(hash), href });
  }

  // Copy lint on visible text and text-bearing attributes.
  const text = [
    visibleText(html.match(/<body[\s\S]*<\/body>/)?.[0] ?? ''),
    ...[...html.matchAll(/\s(?:alt|title|aria-label|placeholder)="([^"]*)"/g)].map((m) => decode(m[1])),
    decode(attr(html, /<meta name="description" content="([^"]*)"/) ?? ''),
  ].join(' ');
  if (/[\u2013\u2014]/.test(text)) {
    const at = text.search(/[\u2013\u2014]/);
    warn(`${rel}: en or em dash in copy ("...${text.slice(Math.max(0, at - 30), at + 30)}..."); use a comma, colon, period or " · "`);
  }
  for (const re of [/\bfree\b/i, /trusted by/i, /\b(SOC ?2|ISO ?27001|HIPAA)\b/, /GDPR[- ]compliant/i, /\b\d+(\.\d+)?% uptime\b/i]) {
    const hit = text.match(re);
    if (hit) advise(`${rel}: check the claim "${hit[0]}" (the site only states what the product docs back)`);
  }
}

for (const { rel, file, id, href } of fragmentChecks) {
  const target = await readHtml(file);
  const found = new RegExp(`\\sid="${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(target);
  if (!found) fail(`${rel}: ${href ?? `#${id}`} has no element with id="${id}"`);
}

// --- the demo on the home page ---------------------------------------------------
// The browser may ask only the addresses in connect-src of the policy in
// render.yaml. Without the one of the demo, the form would never get an answer.
// A build for a product on your own computer has an http address, and no policy.
const demoUrl = attr(await readHtml(path.join(dist, 'index.html')), /data-demo-url="([^"]+)"/);
if (demoUrl?.startsWith('https:')) {
  const policy = (await readFile(path.join(root, 'render.yaml'), 'utf8')).match(/name: Content-Security-Policy\s+value: "([^"]+)"/)?.[1] ?? '';
  const allowed = policy.match(/connect-src ([^;]+)/)?.[1].split(/\s+/) ?? [];
  const { origin } = new URL(demoUrl);
  if (!allowed.includes(origin)) fail(`index.html: the demo asks ${origin}, which connect-src in render.yaml does not allow`);
}

// --- the Link header of the home page ----------------------------------------------
// render.yaml sends agents to the files made for them. A link to a file of this
// site needs that file in the build. The OpenAPI file is on the product's API.
const linkHeader = (await readFile(path.join(root, 'render.yaml'), 'utf8')).match(/- path: \/\s+name: Link\s+value: '([^'\n]+)'/)?.[1] ?? '';
const headerLinks = [...linkHeader.matchAll(/<([^>]*)>((?:\s*;\s*[a-z]+="[^"]*")*)/g)].map(([, href, params]) => ({ href, rel: attr(params, /\brel="([^"]*)"/) }));
for (const rel of ['api-catalog', 'service-desc', 'service-doc', 'describedby']) {
  if (!headerLinks.some((l) => l.rel === rel)) fail(`render.yaml: the Link header of "/" has no rel="${rel}"`);
}
for (const { href } of headerLinks) {
  if (href.startsWith('/') ? !(await resolveInternal(href)) : !href.startsWith('https://')) {
    fail(`render.yaml: the Link header of "/" points at ${href}, which ${href.startsWith('/') ? 'was not built' : 'is not an https address'}`);
  }
}

// --- CSS files -----------------------------------------------------------------
for (const file of allFiles.filter((f) => f.endsWith('.css'))) {
  await checkCss(path.relative(dist, file).split(path.sep).join('/'), await readFile(file, 'utf8'));
}

// --- anybody can make an account, so the privacy policy has to name its owner ------
if (!manifest.legal) {
  advise('privacy/: anybody can make an account in the app, but /privacy/ does not say who collects the data. Fill in LEGAL in src/data/site.ts');
}

// --- template leftovers --------------------------------------------------------
const TEXT_EXT = /\.(html|xml|txt|md|js|mjs|css|json|webmanifest|svg|map)$/i;
for (const file of allFiles.filter((f) => TEXT_EXT.test(f))) {
  const content = BYLINES.reduce((text, name) => text.replaceAll(name, ''), (await readFile(file, 'utf8')).toLowerCase());
  for (const word of BANNED) {
    if (content.includes(word)) fail(`${path.relative(dist, file)}: contains a string from the original template ("${word.slice(0, 2)}...")`);
  }
}

// --- llms.txt --------------------------------------------------------------------
const llms = await readFile(path.join(dist, 'llms.txt'), 'utf8').catch(() => null);
if (llms === null) fail('dist/llms.txt is missing');
else {
  if (!llms.startsWith(`# ${manifest.siteName}\n`)) fail(`llms.txt: must start with "# ${manifest.siteName}"`);
  if (!/^> .+/m.test(llms)) fail('llms.txt: no blockquote summary');
  for (const loc of locs) if (!llms.includes(`](${loc})`)) fail(`llms.txt: does not list ${loc}`);
  for (const [route, r] of Object.entries(routes)) {
    if (r.noindex && route !== '/404' && llms.includes(`](${SITE_URL}${route})`)) fail(`llms.txt: lists noindex page ${route}`);
  }
  const lines = llms.split('\n');
  const firstH2 = lines.findIndex((l) => /^## /.test(l));
  if (firstH2 === -1) fail('llms.txt: no "## " section');
  else {
    for (const line of lines.slice(firstH2)) {
      if (line.trim() === '' || /^## /.test(line)) continue;
      if (!/^- \[[^\]]+\]\([^)]+\)/.test(line)) fail(`llms.txt: non-link line under an H2: "${line.slice(0, 60)}"`);
    }
    const h2s = lines.filter((l) => /^## /.test(l));
    if (h2s[h2s.length - 1] !== '## Files for crawlers and scanners') fail('llms.txt: "## Files for crawlers and scanners" must be the last section');
    if (h2s.includes('## Optional')) fail('llms.txt: a section named "Optional". llmstxt.org dropped that name in v2.1: say what the section holds');
  }
  for (const m of llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
    const url = m[1];
    if (url.startsWith(`${SITE_URL}/`)) {
      const p = url.slice(SITE_URL.length);
      if (!(await resolveInternal(p))) fail(`llms.txt: links to ${url}, which was not built`);
    }
  }
}

// --- robots.txt --------------------------------------------------------------------
// Nobody is kept out: every group holds "Allow: /" and nothing else. The file also
// keeps the shape that src/pages/robots.txt.ts describes, because that is the shape
// that old parsers read the same way as new ones.
const robots = await readFile(path.join(dist, 'robots.txt'), 'utf8').catch(() => null);
if (robots === null) fail('dist/robots.txt is missing');
else {
  const sitemapLine = `Sitemap: ${SITE_URL}/sitemap.xml`;
  const failuresBefore = failures.length;
  // A group in a message: its first names, not all 25.
  const namesOf = (g) => (g.agents.length > 3 ? `${g.agents.slice(0, 3).join(', ')} and ${g.agents.length - 3} more` : g.agents.join(', '));
  if (/[^\n\x20-\x7e]/.test(robots)) fail('robots.txt: holds a character that is not plain ASCII (or a tab or a carriage return)');
  if (!robots.startsWith('#')) fail('robots.txt: the first line has to be a comment');
  // Groups as RFC 9309 reads them: the User-agent lines, then the rules of that group.
  const groups = [];
  let group = null;
  let namesOpen = false; // inside a list of User-agent lines, before its first rule
  let sitemaps = 0;
  for (const raw of robots.split('\n')) {
    const line = raw.trim();
    if (!line) {
      if (namesOpen) fail(`robots.txt: a blank line stands inside the group of ${namesOf(group)}. Some parsers drop the names above it`);
      continue;
    }
    if (line.startsWith('#')) {
      if (line.includes(':')) fail(`robots.txt: the comment "${line}" holds a colon, and some parsers read a rule into that`);
      if (namesOpen) fail(`robots.txt: a comment stands inside the group of ${namesOf(group)}`);
      continue;
    }
    const [, key, value] = line.match(/^([A-Za-z-]+):\s*(.*)$/) ?? [];
    const k = key?.toLowerCase();
    if (value?.includes('#')) fail(`robots.txt: "${line}" has a comment behind it. Comments get a line of their own`);
    if (k === 'user-agent') {
      if (!value) fail('robots.txt: a User-agent line without a name. Some parsers read that as every crawler');
      if (!namesOpen) groups.push((group = { agents: [], rules: [] }));
      group.agents.push(value);
      namesOpen = true;
    } else if (k === 'allow' || k === 'disallow') {
      if (group) group.rules.push(`${k}: ${value}`);
      else fail(`robots.txt: "${line}" stands before any User-agent line`);
      namesOpen = false;
    } else if (k === 'sitemap') {
      sitemaps += 1;
      if (line !== sitemapLine) fail(`robots.txt: the Sitemap line is "${line}", expected "${sitemapLine}"`);
      if (namesOpen) fail(`robots.txt: the Sitemap line stands inside the group of ${namesOf(group)}`);
    } else {
      fail(`robots.txt: "${line}" is not a line this file may hold (User-agent, Allow, Sitemap and comments only)`);
      namesOpen = false; // the list of names ends here, so the lines after it are not reported as standing inside it
    }
  }
  if (sitemaps !== 1) fail(`robots.txt: ${sitemaps} Sitemap lines, expected one`);
  if (robots.trimEnd().split('\n').pop() !== sitemapLine) fail(`robots.txt: the last line has to be "${sitemapLine}" (DEPLOY.md, step 6, reads it)`);
  for (const g of groups) {
    if (g.rules.join('; ') !== 'allow: /') {
      fail(`robots.txt: the group of ${namesOf(g)} has to hold "Allow: /" and nothing else, not "${g.rules.join('; ') || 'no rule'}". Nobody is kept out, and a group with a name replaces the "*" group for that crawler`);
    }
  }
  // Crawlers compare names without regard to case, and follow the first group that names them.
  const named = new Set();
  for (const agent of groups.flatMap((g) => g.agents)) {
    if (named.has(agent.toLowerCase())) fail(`robots.txt: ${agent} is named twice`);
    named.add(agent.toLowerCase());
  }
  if (groups[0]?.agents.join() !== '*') fail('robots.txt: the first group has to be "User-agent: *" alone');
  for (const bot of ['Googlebot', 'Bingbot', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'facebookexternalhit', 'LinkedInBot']) {
    if (!named.has(bot.toLowerCase())) fail(`robots.txt: ${bot} is not named`);
  }
  // Whatever the checks above let through: without its comments, the file is exactly its groups,
  // each with its names, the rule and one blank line, and then the Sitemap line.
  const skeleton = robots.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n').replace(/^\n+/, '');
  const shape = [...groups.flatMap((g) => [...g.agents.map((a) => `User-agent: ${a}`), 'Allow: /', '']), sitemapLine, ''].join('\n');
  if (failures.length === failuresBefore && skeleton !== shape) {
    fail(`robots.txt: the lines are not in the shape that src/pages/robots.txt.ts describes: per group its User-agent lines, "Allow: /" and one blank line, and "${sitemapLine}" as the last line`);
  }
}
if (await exists(path.join(root, 'public', 'robots.txt'))) fail('public/robots.txt exists; robots.txt is generated by src/pages/robots.txt.ts');

// --- security.txt ------------------------------------------------------------------
// RFC 9116: where to report a security issue. src/lib/security-txt.ts builds it
// for the place the standard names and for the older one, with the same text.
const securityTxt = await readFile(path.join(dist, '.well-known', 'security.txt'), 'utf8').catch(() => null);
if (securityTxt === null) fail('dist/.well-known/security.txt is missing');
else {
  const field = (name) => securityTxt.match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1] ?? null;
  if (!/^mailto:[^@\s]+@[^@\s]+$/.test(field('Contact') ?? '')) fail('security.txt: no "Contact: mailto:" line');
  const expires = Date.parse(field('Expires') ?? '');
  const aYear = 366 * 24 * 60 * 60 * 1000;
  if (Number.isNaN(expires)) fail('security.txt: "Expires" is not a date');
  else if (expires <= Date.now() || expires >= Date.now() + aYear) fail('security.txt: "Expires" must lie in the future, less than a year away');
  if (field('Canonical') !== `${SITE_URL}/.well-known/security.txt`) fail('security.txt: "Canonical" is not its own address');
  const policy = field('Policy') ?? '';
  if (!policy.startsWith(`${SITE_URL}/`)) fail('security.txt: "Policy" does not point at this site');
  else {
    const [policyPath, policyId] = policy.slice(SITE_URL.length).split('#');
    const target = await resolveInternal(policyPath);
    if (!target) fail(`security.txt: "Policy" links to ${policy}, which was not built`);
    else if (policyId && !(await readHtml(target)).includes(` id="${policyId}"`)) fail(`security.txt: ${policy} has no element with id="${policyId}"`);
  }
  const older = await readFile(path.join(dist, 'security.txt'), 'utf8').catch(() => null);
  if (older !== securityTxt) fail('security.txt: /security.txt and /.well-known/security.txt must hold the same text');
}

// --- API catalog -------------------------------------------------------------------
// RFC 9727: the APIs of the product, for software. src/lib/api-catalog.ts builds it.
// The file has no extension, so its Content-Type has to come from render.yaml.
const catalogPath = '/.well-known/api-catalog';
const catalogText = await readFile(path.join(dist, '.well-known', 'api-catalog'), 'utf8').catch(() => null);
if (catalogText === null) fail(`dist${catalogPath} is missing`);
else {
  let linkset = null;
  try {
    linkset = JSON.parse(catalogText).linkset;
  } catch {
    fail('api-catalog: not valid JSON');
  }
  if (!Array.isArray(linkset) || linkset.length === 0) fail('api-catalog: no "linkset" with at least one API');
  else {
    const isHttps = (url) => typeof url === 'string' && URL.canParse(url) && new URL(url).protocol === 'https:';
    const anchors = linkset.map((entry) => entry.anchor);
    if (new Set(anchors).size !== anchors.length) fail('api-catalog: an API is listed twice');
    for (const { anchor, ...relations } of linkset) {
      if (!isHttps(anchor)) fail(`api-catalog: the anchor "${anchor}" is not an https address`);
      for (const needed of ['service-desc', 'service-doc', 'status']) {
        if (!relations[needed]?.length) fail(`api-catalog: ${anchor} has no "${needed}" link`);
      }
      for (const { href } of Object.values(relations).flat()) {
        if (!isHttps(href)) fail(`api-catalog: ${anchor} links to "${href}", which is not an https address`);
        else if (href.startsWith(`${SITE_URL}/`) && !(await resolveInternal(href.slice(SITE_URL.length)))) fail(`api-catalog: links to ${href}, which was not built`);
      }
    }
  }
}
const catalogRules = Object.fromEntries(
  [...(await readFile(path.join(root, 'render.yaml'), 'utf8')).matchAll(/- path: (\S+)\s+name: (\S+)\s+value: '([^'\n]+)'/g)]
    .filter((m) => m[1] === catalogPath)
    .map((m) => [m[2], m[3]]),
);
if (!catalogRules['Content-Type']?.startsWith('application/linkset+json')) fail(`render.yaml: no Content-Type rule "application/linkset+json" for ${catalogPath}`);
if (!/rel="api-catalog"/.test(catalogRules.Link ?? '')) fail(`render.yaml: no Link rule with rel="api-catalog" for ${catalogPath}`);

// --- auth.md -----------------------------------------------------------------------
// How an AI agent gets access (src/lib/auth-md.ts). Scanners look for the file at
// the root, as Markdown, with "auth.md" in its H1.
const authMd = await readFile(path.join(dist, 'auth.md'), 'utf8').catch(() => null);
if (authMd === null) fail('dist/auth.md is missing');
else {
  const h1s = authMd.match(/^# .+$/gm) ?? [];
  if (h1s.length !== 1 || !authMd.startsWith(h1s[0]) || !/\bauth\.md\b/.test(h1s[0])) fail('auth.md: must start with its only H1, and that has to hold "auth.md"');
  for (const part of ['Audience', 'Supported methods', 'Registration', 'Using the credential']) {
    if (!authMd.includes('\n## ' + part + '\n')) fail('auth.md: no section "## ' + part + '"');
  }
  if (/undefined|\[object /.test(authMd)) fail('auth.md: holds a value that was not filled in');
  if (/[\u2013\u2014]/.test(authMd)) warn('auth.md: holds an en or em dash');
  for (const [url] of authMd.matchAll(/https?:\/\/[^\s)`]+/g)) {
    if (url.startsWith(SITE_URL + '/') && !(await resolveInternal(url.slice(SITE_URL.length)))) fail('auth.md: links to ' + url + ', which was not built');
  }
  const blueprint = await readFile(path.join(root, 'render.yaml'), 'utf8');
  if (!/- path: \/auth\.md\s+name: Content-Type\s+value: "text\/markdown; charset=utf-8"/.test(blueprint)) fail('auth.md: render.yaml has no header that serves it as text/markdown');
}

// --- report --------------------------------------------------------------------------
const list = (items) => items.map((m) => `  - ${m}`).join('\n');
if (advisories.length) console.log(`\ncheck-seo: ${advisories.length} note(s), advisory only\n${list(advisories)}`);
if (warnings.length) console.warn(`\ncheck-seo: ${warnings.length} warning(s) (these FAIL strict builds: RENDER=true, CI=true or STRICT=1)\n${list(warnings)}`);
if (failures.length) {
  console.error(`\ncheck-seo: ${failures.length} problem(s)${strict ? ' (strict build)' : ''}\n${list(failures)}\n`);
  process.exit(1);
}
console.log(
  `\ncheck-seo: ${locs.length} indexed pages, ${htmlFiles.length} html files, ${ogImagesSeen.size} share cards. OK${warnings.length ? ` with ${warnings.length} warning(s)` : ''}`,
);
