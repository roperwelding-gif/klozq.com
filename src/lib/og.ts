// Share cards (og:image) for every route, rendered at build time to
// /og/<slug>.<hash>.png by src/pages/og/[slug].png.ts.
//
// Design: 1200x630 navy ground, a violet hairline, the eyebrow from the SEO
// entry's `section`, the headline from `og` (or the page title), the mark and
// wordmark, and a bottom strip with the tagline and the site host. All copy
// comes from src/data/seo/*.ts and src/data/site.ts, so a card never says
// something the page does not.
//
// The home page's card also carries the drawing from that page's hero
// (src/lib/layer-stack.ts), on the right, with the headline in a narrower
// column beside it. A change to the drawing changes the card with it.
//
// Filenames carry a hash of the final SVG: any copy or design change yields a
// NEW URL. LinkedIn, Slack, Discord and iMessage cache previews by image URL,
// and a new filename is the only refresh that works on all of them.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { SITE, seo, getSEO } from '~/data/seo';
import { LAYER_ART, layerStackArt } from './layer-stack';
import { BOLT_EDGES, MARK_GRID, markGlyph } from './mark.mjs';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const NAVY = '#0B1020';
const VIOLET = '#7C6CFF';
const VIOLET_LIGHT = '#ADA3FF';
const TEXT = '#F2F3FA';
const MUTED = '#9AA2BE';
const MONO = 'JetBrains Mono';
const SANS = 'Space Grotesk';
const LEFT = 80;
const RIGHT = 1120;
const TEXT_WIDTH = RIGHT - LEFT;

// The hero's drawing on the home page's card: between the two hairlines, its
// right edge on the right margin. The headline keeps clear of it.
const ART_ROUTE = '/';
const ART_SCALE = 1.2;
const ART_TOP = 84;
const ART_GAP = 40;
const ART_LEFT = RIGHT - (LAYER_ART.w - 12) * ART_SCALE;
const ART_TEXT_WIDTH = ART_LEFT - ART_GAP - LEFT;

// Committed under src/fonts (OFL-1.1, licence files alongside). resvg reads
// TTF, not the WOFF2 files the pages use.
const FONT_FILES = ['SpaceGrotesk-Bold.ttf', 'SpaceGrotesk-Medium.ttf', 'JetBrainsMono-Medium.ttf'];

export interface OgCard {
  route: string;
  slug: string;
  /** e.g. home.3f2a1c9d.png */
  file: string;
  /** e.g. /og/home.3f2a1c9d.png */
  path: string;
  headline: string;
  alt: string;
  svg: string;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** '/' -> home, '/features/lead-sourcing/' -> features-lead-sourcing, '/404' -> 404 */
export function slugFor(route: string): string {
  if (route === '/') return 'home';
  return route.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-');
}

function wrapWords(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Evens out a headline whose last line would hold only a word or two: narrows
 * the lines step by step, for as long as the number of lines stays the same.
 */
function balance(text: string, lines: string[]): string[] {
  const longest = Math.max(...lines.map((l) => l.length));
  if (lines.length < 2 || lines[lines.length - 1].length >= longest * 0.45) return lines;
  let best = lines;
  for (let max = longest - 1; max > 0; max--) {
    const next = wrapWords(text, max);
    if (next.length > lines.length || next.some((l) => l.length > max)) break;
    best = next;
  }
  return best;
}

// Space Grotesk Bold averages about 0.55em per glyph on this copy; 0.58 keeps a margin.
const SANS_EM = 0.58;
const HEADLINE_STEPS: Array<[size: number, maxLines: number]> = [
  [64, 2],
  [56, 2],
  [48, 3],
];

export function layoutHeadline(text: string, width = TEXT_WIDTH): { size: number; lines: string[] } {
  for (const [size, maxLines] of HEADLINE_STEPS) {
    const maxChars = Math.floor(width / (size * SANS_EM));
    // Two short sentences: one on each line.
    const sentences = text.split(/(?<=\.) /);
    if (sentences.length === 2 && sentences.every((s) => s.length <= maxChars)) return { size, lines: sentences };
    const lines = wrapWords(text, maxChars);
    if (lines.length <= maxLines && lines.every((l) => l.length <= maxChars)) return { size, lines: balance(text, lines) };
  }
  throw new Error(`[og] headline does not fit a ${OG_WIDTH}x${OG_HEIGHT} card: "${text}"`);
}

function headlineSvg(headline: string, width?: number): string {
  const { size, lines } = layoutHeadline(headline, width);
  const top = 172;
  const spans = lines
    .map((line, i) => `<tspan x="${LEFT}" y="${Math.round(top + size + i * size * 1.16)}">${esc(line)}</tspan>`)
    .join('');
  return `<text font-family="${SANS}" font-size="${size}" font-weight="700" letter-spacing="${(-size * 0.02).toFixed(2)}" fill="${TEXT}">${spans}</text>`;
}

/** Quarter signal rings in the bottom-right corner, very quiet. */
function rings(): string {
  return [180, 290, 400]
    .map(
      (r, i) =>
        `<circle cx="${OG_WIDTH}" cy="${OG_HEIGHT}" r="${r}" fill="none" stroke="${VIOLET}" stroke-opacity="${(0.16 - i * 0.04).toFixed(2)}" stroke-width="1.5"/>`,
    )
    .join('');
}

/** The hero's drawing, scaled onto the right side of the card. */
function art(): string {
  const x = ART_LEFT - (LAYER_ART.x + 6) * ART_SCALE;
  const y = ART_TOP - LAYER_ART.y * ART_SCALE;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${ART_SCALE})">${layerStackArt('og-layer-violet')}</g>`;
}

export function cardSvg(route: string): { svg: string; headline: string } {
  const entry = getSEO(route);
  const eyebrow = (entry.section ?? SITE.name).toUpperCase();
  const headline = entry.ogHeadline;
  const mark = 64;
  const withArt = route === ART_ROUTE;
  const svg = [
    `<svg width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}" xmlns="http://www.w3.org/2000/svg">`,
    `<defs><radialGradient id="glow" cx="0.86" cy="0" r="0.62"><stop offset="0" stop-color="${VIOLET}" stop-opacity="0.24"/><stop offset="1" stop-color="${VIOLET}" stop-opacity="0"/></radialGradient></defs>`,
    `<rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="${NAVY}"/>`,
    `<rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#glow)"/>`,
    // The drawing takes the corner where the rings would be.
    withArt ? art() : rings(),
    `<line x1="${LEFT}" y1="68" x2="${RIGHT}" y2="68" stroke="${VIOLET}" stroke-width="2" stroke-opacity="0.7"/>`,
    `<text x="${LEFT}" y="124" font-family="${MONO}" font-size="19" font-weight="500" letter-spacing="3.8" fill="${VIOLET_LIGHT}">${esc(eyebrow)}</text>`,
    headlineSvg(headline, withArt ? ART_TEXT_WIDTH : undefined),
    // Lockup: the white bolt, its left edge on the text column, then the wordmark.
    `<g transform="translate(${LEFT - BOLT_EDGES.left * (mark / MARK_GRID)} 457) scale(${mark / MARK_GRID})">${markGlyph()}</g>`,
    `<text x="${(LEFT + (BOLT_EDGES.right - BOLT_EDGES.left) * (mark / MARK_GRID) + 15).toFixed(1)}" y="${462 + 42}" font-family="${SANS}" font-size="46" font-weight="700" letter-spacing="-1.4" fill="${TEXT}">${esc(SITE.name)}</text>`,
    `<line x1="${LEFT}" y1="556" x2="${RIGHT}" y2="556" stroke="${VIOLET}" stroke-width="1" stroke-opacity="0.35"/>`,
    `<text x="${LEFT}" y="593" font-family="${MONO}" font-size="17" font-weight="500" fill="${MUTED}">${esc(SITE.tagline)}</text>`,
    `<text x="${RIGHT}" y="593" font-family="${MONO}" font-size="17" font-weight="500" fill="${MUTED}" text-anchor="end">${esc(SITE.host)}</text>`,
    `</svg>`,
  ].join('\n');
  return { svg, headline };
}

export function ogCardFor(route: string): OgCard {
  const { svg, headline } = cardSvg(route);
  const hash = createHash('sha1').update(svg).digest('hex').slice(0, 8);
  const slug = slugFor(route);
  const file = `${slug}.${hash}.png`;
  const alt =
    route === ART_ROUTE
      ? `${SITE.name}: ${headline}. A drawing of three layers, with your agent on top, ${SITE.name} in the middle and the live web below.`
      : `${SITE.name}: ${headline}`;
  return { route, slug, file, path: `/og/${file}`, headline, alt, svg };
}

/** One card per route in the SEO map, utility pages included (they get shared too). */
export function ogCards(): OgCard[] {
  return Object.keys(seo).map(ogCardFor);
}

// --- rasterising ------------------------------------------------------------

let fontBuffers: Promise<Uint8Array[]> | undefined;

export async function renderOgPng(svg: string): Promise<Uint8Array> {
  const { initWasm, Resvg } = await import('@resvg/resvg-wasm');
  const root = process.cwd();
  // resvg-wasm stays external in `astro dev`, so its one-shot "initialized"
  // flag outlives this module across reloads. Keep the promise on globalThis
  // so a re-evaluated og.ts never calls initWasm() twice.
  const g = globalThis as { __ogWasmReady?: Promise<void> };
  if (!g.__ogWasmReady) {
    const require = createRequire(path.join(root, 'package.json'));
    g.__ogWasmReady = readFile(require.resolve('@resvg/resvg-wasm/index_bg.wasm')).then((wasm) => initWasm(wasm));
  }
  await g.__ogWasmReady;
  fontBuffers ??= Promise.all(
    FONT_FILES.map((f) => readFile(path.join(root, 'src', 'fonts', f)).then((b) => new Uint8Array(b))),
  );
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'original' },
    font: { fontBuffers: await fontBuffers, loadSystemFonts: false, defaultFontFamily: MONO },
  });
  return resvg.render().asPng();
}
