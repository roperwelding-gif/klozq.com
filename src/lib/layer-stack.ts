// The drawing of the three layers: your agent on top, the product in the
// middle and the web below, with dashed lines for what goes between them.
// Plain SVG strings on purpose: the home page's hero
// (src/components/LayerStack.astro) and the home page's share card
// (src/lib/og.ts) both draw it from here, so a link preview shows the picture
// that the page shows.
//
// The ring on the middle layer has one dot per tool in src/data/tools.ts. The
// bolt is the brand mark (src/lib/mark.mjs). The colors are those of the dark
// tone, so the drawing needs a dark ground.
//
// At the end of this file is a second drawing, violetStackArt(): the credits of
// the offer for new accounts, as a stack of the product's violet plates. The
// pop-up on the home page (src/components/OfferPopup.astro) and the share card
// of the landing page for ads draw it. It works on a light ground too.
import { TOOLS } from '~/data/tools';
import { markGlyph } from './mark.mjs';

// The canvas. A layer is a diamond around its centre, HALF_W to each side and
// HALF_H up and down, with DEPTH under it.
export const LAYER_VIEW = { x: 22, y: 30, w: 332, h: 380 };
/** The part of the canvas that the layers themselves fill, without the leads to the list. */
export const LAYER_ART = { x: 22, y: 30, w: 312, h: 380 };
export const LAYER_CX = 178;
export const LAYER_HALF_W = 150;
const CX = LAYER_CX;
const HALF_W = LAYER_HALF_W;
const HALF_H = 75;
const DEPTH = 11;
/** The height of each layer's centre on the canvas. */
export const LAYER_Y = { agent: 110, product: 215, web: 320 };
const Y = LAYER_Y;

const round = (n: number) => Math.round(n * 100) / 100;

/** The three faces of a layer that you can see. */
function slab(y: number) {
  const [left, right, top, bottom] = [CX - HALF_W, CX + HALF_W, y - HALF_H, y + HALF_H];
  return {
    top: `M${left} ${y}L${CX} ${top}L${right} ${y}L${CX} ${bottom}Z`,
    left: `M${left} ${y}L${CX} ${bottom}V${bottom + DEPTH}L${left} ${y + DEPTH}Z`,
    right: `M${CX} ${bottom}L${right} ${y}V${y + DEPTH}L${CX} ${bottom + DEPTH}Z`,
  };
}

/** Lays a 100 by 100 square flat on the layer at height y: shapes drawn in it lie on the layer. */
const flat = (y: number) =>
  `matrix(${HALF_W / 100} ${HALF_H / 100} ${-HALF_W / 100} ${HALF_H / 100} ${CX} ${y - HALF_H})`;

/** A point of that square, on the canvas. */
const at = (y: number, u: number, v: number) => ({
  x: round(CX + ((u - v) * HALF_W) / 100),
  y: round(y - HALF_H + ((u + v) * HALF_H) / 100),
});

// Where the dashed lines stand, in that square. They stay clear of the bolt.
const LINES: Array<[number, number]> = [
  [30, 70],
  [86, 62],
  [72, 26],
];

/** The dashed lines from one layer up to the next, each with a glow where it starts. */
function lines(from: number, to: number, core: string): string {
  return LINES.map(([u, v]) => {
    const start = at(from, u, v);
    const end = at(to, u, v).y;
    return [
      `<ellipse cx="${start.x}" cy="${start.y}" rx="9" ry="4.5" fill="#ada3ff" fill-opacity="0.25"/>`,
      `<ellipse cx="${start.x}" cy="${start.y}" rx="3.6" ry="1.8" fill="${core}"/>`,
      `<path d="M${start.x} ${start.y}V${end}" fill="none" stroke="#ada3ff" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 6"/>`,
    ].join('');
  }).join('');
}

// The web: six rows of six pages. The agent has read the violet ones.
const READ = new Set(['1,4', '2,1', '3,2', '4,5', '5,3']);
const RING = 33;

/**
 * The drawing as SVG elements, on the LAYER_VIEW canvas.
 * `id` names the gradient, so two drawings in one document need two ids.
 */
export function layerStackArt(id = 'layer-stack-violet'): string {
  const web = slab(Y.web);
  const product = slab(Y.product);
  const agent = slab(Y.agent);

  const pages = Array.from({ length: 36 }, (_, n) => {
    const [col, row] = [Math.floor(n / 6), n % 6];
    const fill = READ.has(`${col},${row}`) ? '#7c6cff' : '#222b4a';
    return `<rect x="${11 + col * 14}" y="${11 + row * 14}" width="8" height="8" rx="1.6" fill="${fill}"/>`;
  }).join('');

  // The product: one dot per tool, in a ring around the mark.
  const dots = TOOLS.map((_, n) => {
    const angle = (2 * Math.PI * n) / TOOLS.length;
    return `<circle cx="${round(50 + RING * Math.cos(angle))}" cy="${round(50 + RING * Math.sin(angle))}" r="1.5" fill="#e6e2ff"/>`;
  }).join('');

  return [
    `<defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#7c6cff"/><stop offset="1" stop-color="#4f3fd6"/></linearGradient></defs>`,

    // The web, at the bottom
    `<path d="${web.left}" fill="#0a0f22"/>`,
    `<path d="${web.right}" fill="#0c1228"/>`,
    `<path d="${web.top}" fill="#0f1630" stroke="#2a3457" stroke-linejoin="round"/>`,
    `<g transform="${flat(Y.web)}">${pages}</g>`,
    lines(Y.web, Y.product, '#ada3ff'),

    // The product, in the middle. It hides the top of the lines under it.
    `<path d="${product.left}" fill="#3f31b0"/>`,
    `<path d="${product.right}" fill="#352a96"/>`,
    `<path d="${product.top}" fill="url(#${id})" stroke="#9d92ff" stroke-linejoin="round"/>`,
    `<g transform="${flat(Y.product)}">`,
    `<circle cx="50" cy="50" r="${RING}" fill="none" stroke="#e6e2ff" stroke-opacity="0.35" stroke-width="0.6"/>`,
    dots,
    `<g transform="rotate(-45 50 50) translate(36.4 35) scale(0.85)">${markGlyph()}</g>`,
    `</g>`,
    lines(Y.product, Y.agent, '#ffffff'),

    // Your agent, on top: a short conversation and the box you type in
    `<path d="${agent.left}" fill="#0b1124"/>`,
    `<path d="${agent.right}" fill="#0e152b"/>`,
    `<path d="${agent.top}" fill="#121a31" stroke="#36406a" stroke-linejoin="round"/>`,
    `<g transform="${flat(Y.agent)}">`,
    `<rect x="40" y="20" width="44" height="11" rx="5.5" fill="#5b4ae8"/>`,
    `<rect x="16" y="38" width="52" height="11" rx="5.5" fill="#2a3457"/>`,
    `<rect x="16" y="54" width="36" height="11" rx="5.5" fill="#2a3457"/>`,
    `<rect x="16" y="72" width="68" height="13" rx="6.5" fill="none" stroke="#6a7499"/>`,
    `<rect x="21" y="75.5" width="2" height="6" fill="#ada3ff"/>`,
    `</g>`,
  ].join('');
}

/** The canvas of the violet stack. */
export const STACK_VIEW = { x: 0, y: 4, w: 220, h: 184 };
/** The part of that canvas that the plates fill. */
export const STACK_ART = { x: 10, y: 10, w: 200, h: 164 };

/**
 * The violet stack as SVG elements, on the STACK_VIEW canvas.
 * `id` names the gradient, so two drawings in one document need two ids.
 */
export function violetStackArt(id = 'violet-stack'): string {
  const plate = (y: number, top: string, edge: string) =>
    [
      `<g transform="translate(0 ${y})">`,
      `<path d="M10 60L110 110V120L10 70Z" fill="#3527a0"/>`,
      `<path d="M110 110L210 60V70L110 120Z" fill="#2a1f80"/>`,
      `<path d="M10 60L110 10L210 60L110 110Z" fill="${top}" stroke="${edge}" stroke-linejoin="round"/>`,
      `</g>`,
    ].join('');
  return [
    `<defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#8577ff"/><stop offset="1" stop-color="#5546dd"/></linearGradient></defs>`,
    // From the bottom one up
    plate(54, '#3f31b0', '#5b4ae8'),
    plate(36, '#4f3fd6', '#6d5ff0'),
    plate(18, '#5b4ae8', '#7c6cff'),
    plate(0, `url(#${id})`, '#b4abff'),
    // The ring of dots and the mark, flat on the top plate
    `<g transform="matrix(1 0.5 -1 0.5 110 10)">`,
    `<circle cx="50" cy="50" r="34" fill="none" stroke="#e6e2ff" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 7.12"/>`,
    `<g transform="rotate(-45 50 50) translate(34 33)">${markGlyph()}</g>`,
    `</g>`,
  ].join('');
}
