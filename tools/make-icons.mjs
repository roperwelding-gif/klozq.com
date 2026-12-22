// Generates the icon set in public/ from the brand mark (src/lib/mark.mjs):
//   favicon.svg          the mark on its rounded navy tile (scalable)
//   favicon.ico          32x32 (an ICO container wrapping a PNG)
//   favicon-48.png       48x48 (Google Search wants a multiple of 48)
//   apple-touch-icon.png 180x180, full-bleed navy square (iOS rounds it)
//   logo.png             512x512 Organization logo for structured data
// Run after changing the mark: npm run icons. The outputs are committed.
import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { markSvg } from '../src/lib/mark.mjs';

const require = createRequire(import.meta.url);
const { initWasm, Resvg } = require('@resvg/resvg-wasm');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (f) => path.join(root, 'public', f);

await initWasm(await readFile(require.resolve('@resvg/resvg-wasm/index_bg.wasm')));

function png(svg, size) {
  const r = new Resvg(svg, { fitTo: { mode: 'width', value: size } });
  return Buffer.from(r.render().asPng());
}

/** ICO with one PNG image (supported by every browser that reads favicon.ico). */
function ico(pngBuf, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // one image
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(pngBuf.length, 8);
  entry.writeUInt32LE(6 + 16, 12);
  return Buffer.concat([header, entry, pngBuf]);
}

const tile = markSvg({ size: 32, background: 'rounded' });
const square = markSvg({ size: 32, background: 'square', scale: 0.8 });

await writeFile(out('favicon.svg'), `${tile}\n`);
await writeFile(out('favicon.ico'), ico(png(tile, 32), 32));
await writeFile(out('favicon-48.png'), png(tile, 48));
await writeFile(out('apple-touch-icon.png'), png(square, 180));
await writeFile(out('logo.png'), png(square, 512));
console.log('make-icons: wrote favicon.svg, favicon.ico, favicon-48.png, apple-touch-icon.png, logo.png');
