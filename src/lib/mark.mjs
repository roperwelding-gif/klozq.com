// The brand mark: a white lightning bolt, drawn on a 32x32 grid with softly
// rounded corners so it stays solid as a 16px favicon. Plain JavaScript on
// purpose: Mark.astro, the share cards (src/lib/og.ts) and
// tools/make-icons.mjs all draw it from here.
//
// On dark backgrounds the bolt stands alone. Icons that can land on a white
// background (favicon, app icon, the Organization logo) put it on the violet
// tile, because a white bolt on white would vanish.

export const MARK_GRID = 32;

export const MARK_COLORS = {
  tile: '#5B4AE8', // violet 600, the primary button color
  bolt: '#FFFFFF',
};

const BOLT = 'M17.8 3 7 17.4h7.6L12.4 29 25 12.8h-8z';
const CORNER = 2.2; // stroke in the bolt's color; its round joins soften the corners

/** Left and right edges of the drawn bolt on the 32 grid, for optical alignment. */
export const BOLT_EDGES = { left: 7 - CORNER / 2, right: 25 + CORNER / 2 };

const f = (n) => Number(n.toFixed(2));

/**
 * The bolt in 32-unit space, without a background.
 * @param {Partial<typeof MARK_COLORS>} [colors]
 * @returns {string} SVG elements
 */
export function markGlyph(colors = {}) {
  const { bolt } = { ...MARK_COLORS, ...colors };
  return `<path d="${BOLT}" fill="${bolt}" stroke="${bolt}" stroke-width="${CORNER}" stroke-linejoin="round"/>`;
}

/**
 * A standalone SVG of the mark.
 * @param {{ size?: number, background?: 'rounded' | 'square' | 'none', scale?: number, title?: string, colors?: Partial<typeof MARK_COLORS> }} [opts]
 *   background: 'rounded' is the app-icon tile (favicons), 'square' is full
 *   bleed (apple-touch-icon, logo.png), 'none' is the bolt alone.
 *   scale: bolt size relative to the grid. Defaults to 0.76 on a tile and 1
 *   without one.
 * @returns {string}
 */
export function markSvg({ size = 32, background = 'rounded', scale, title, colors = {} } = {}) {
  const c = { ...MARK_COLORS, ...colors };
  const s = scale ?? (background === 'none' ? 1 : 0.76);
  const bg =
    background === 'rounded'
      ? `<rect width="32" height="32" rx="8" fill="${c.tile}"/>`
      : background === 'square'
        ? `<rect width="32" height="32" fill="${c.tile}"/>`
        : '';
  const t = (32 * (1 - s)) / 2;
  const glyph =
    s === 1 ? markGlyph(c) : `<g transform="translate(${f(t)} ${f(t)}) scale(${s})">${markGlyph(c)}</g>`;
  const a11y = title ? ` role="img" aria-label="${title}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"${a11y}>${bg}${glyph}</svg>`;
}
