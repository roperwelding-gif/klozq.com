// Refresh the copy of the product's OpenAPI document that the API reference
// is built from (src/data/api/openapi.json). The document is generated in the
// product's repository (GTM-API) with `npm run openapi` and lives there as
// docs/openapi.json.
//
//   npm run api:sync                      reads ../gtm-api/docs/openapi.json
//   npm run api:sync -- <path>            a checkout of the product, or the file
//   npm run api:sync -- --check [<path>]  only says whether the copy is current
//
// The copy is byte for byte the product's file. After a sync run
// `npm run build`: src/data/api/reference.ts stops the build when an endpoint
// has no text yet, when a described endpoint is gone, or when an example no
// longer fits the document, and it names the file to edit.
import { readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const target = path.join(root, 'src', 'data', 'api', 'openapi.json');
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const given = args.find((a) => !a.startsWith('--'));

const METHODS = ['get', 'post', 'put', 'patch', 'delete'];

/** `GET /v1/x` for every operation of a document. */
function operations(doc) {
  const out = [];
  for (const [route, item] of Object.entries(doc.paths ?? {})) {
    for (const method of METHODS) {
      if (item && typeof item === 'object' && method in item) out.push(`${method.toUpperCase()} ${route}`);
    }
  }
  return out;
}

function fail(message) {
  console.error(`sync-openapi: ${message}`);
  process.exit(1);
}

async function resolveSource() {
  const start = path.resolve(root, given ?? path.join('..', 'gtm-api'));
  const info = await stat(start).catch(() => null);
  if (!info) {
    fail(
      `${start} not found. Pass a checkout of the product or its docs/openapi.json, for example \`npm run api:sync -- ../gtm-api\`.`,
    );
  }
  return info.isDirectory() ? path.join(start, 'docs', 'openapi.json') : start;
}

const source = await resolveSource();
const next = await readFile(source, 'utf8').catch(() => null);
if (next === null) fail(`${source} not found. In the product's repository, \`npm run openapi\` writes it.`);

let doc;
try {
  doc = JSON.parse(next);
} catch (err) {
  fail(`${source} is not valid JSON (${err instanceof Error ? err.message : err})`);
}
if (typeof doc?.openapi !== 'string' || !doc.openapi.startsWith('3.') || typeof doc.paths !== 'object' || doc.paths === null) {
  fail(`${source} does not look like an OpenAPI 3 document (no "openapi": "3.x" or no "paths")`);
}
// The tools document of the product has one operation per tool under
// /v1/tools/. The reference needs the REST document, which has all routes.
const after = operations(doc);
if (after.length > 0 && after.every((op) => op.startsWith('POST /v1/tools/'))) {
  fail(`${source} is the tools document. The reference is built from docs/openapi.json.`);
}

const current = await readFile(target, 'utf8').catch(() => null);
const before = current === null ? [] : operations(JSON.parse(current));
const added = after.filter((op) => !before.includes(op));
const removed = before.filter((op) => !after.includes(op));

if (current === next) {
  console.log(`sync-openapi: src/data/api/openapi.json is current (${after.length} operations).`);
  process.exit(0);
}

for (const op of added) console.log(`  + ${op}`);
for (const op of removed) console.log(`  - ${op}`);
if (added.length === 0 && removed.length === 0) {
  console.log('  The same operations, with other fields, limits or texts.');
}

if (checkOnly) {
  console.error(`sync-openapi: src/data/api/openapi.json differs from ${source}. Run \`npm run api:sync\`.`);
  process.exit(1);
}

await writeFile(target, next);
console.log(
  `sync-openapi: wrote src/data/api/openapi.json (${before.length} -> ${after.length} operations). Run \`npm run build\` next: it names every text and example that no longer fits.`,
);
