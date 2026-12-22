// Tell Bing, Yandex, Naver, Seznam and Yep that pages changed (IndexNow).
// Google does not use IndexNow; it reads the sitemap. Run after a deploy:
//   npm run indexnow            (every URL in dist/sitemap.xml)
//   npm run indexnow -- <url>   (extra URLs)
// Best effort: it never fails a deploy on a bad response.
//
// The key is public by design (search engines fetch /<key>.txt to confirm
// the host), so it lives in the repo next to its key file in public/.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE_URL } from '../site.config.mjs';

const KEY = 'bba4853c10e7fcb86ebed4d3448743e6';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const HOST = new URL(SITE_URL).host;

const root = process.cwd();
const onDisk = (await readFile(path.join(root, 'public', `${KEY}.txt`), 'utf8').catch(() => '')).trim();
if (onDisk !== KEY) {
  console.error(`indexnow: public/${KEY}.txt is missing or does not contain the key`);
  process.exit(1);
}

const sitemap = await readFile(path.join(root, 'dist', 'sitemap.xml'), 'utf8').catch(() => {
  console.error('indexnow: dist/sitemap.xml not found. Run `npm run build` first.');
  process.exit(1);
});
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urlList = [...new Set([...urls, ...process.argv.slice(2)])].filter((u) => new URL(u).host === HOST);
if (urlList.length === 0) {
  console.error(`indexnow: nothing to submit for ${HOST}`);
  process.exit(1);
}

const payload = { host: HOST, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList };
const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(10_000),
}).catch((err) => ({ ok: false, status: 0, text: async () => String(err) }));
const body = await res.text();
// 200 = accepted, 202 = accepted and the key will be checked. Anything else is
// informational: IndexNow is a hint, not a dependency.
console.log(`indexnow: ${urlList.length} URL(s) for ${HOST} -> HTTP ${res.status}${body ? ` ${body.slice(0, 200)}` : ''}`);
