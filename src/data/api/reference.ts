// The API reference: the product's OpenAPI document (spec.ts) joined with the
// words and examples written for it, one file per page. The pages under
// /api/ render what this module returns.
//
// The join is checked while the site builds. A build stops when the document
// has an operation that no page describes, when a page describes one that is
// gone, when a note names a field that does not exist, when a field is left
// without a description, or when an example request would be refused by the
// product. So after `npm run api:sync` the build says what to write or fix.
import { ENV_PREFIX } from '../site';
import { isPending } from '../status';
import { tool } from '../tools';
import { account } from './account';
import { companies } from './companies';
import { enrichment } from './enrichment';
import { monitoring } from './monitoring';
import { people } from './people';
import { scraping } from './scraping';
import { OPERATIONS, fieldsOf, operation, paramField, problems, type Field, type Operation, type Param } from './spec';
import type { EndpointDoc, GroupDoc, SectionDoc, TableDoc } from './types';

export type { EndpointDoc, GroupDoc, SectionDoc, TableDoc };

/** The six pages of endpoints, in the order of the hub and the menus. */
export const GROUPS: readonly GroupDoc[] = [companies, scraping, enrichment, people, monitoring, account];

/** The variables the examples read the API address and the key from. */
export const URL_VAR = `${ENV_PREFIX}_API_URL`;
export const KEY_VAR = `${ENV_PREFIX}_API_KEY`;

/** Said once on every page that shows examples, so nobody takes a sample for a real company or person. */
export const EXAMPLES_NOTE = 'The companies, people and ids in the examples are made up.';

// --- fields ----------------------------------------------------------------------

/** A row of a field table: the field as the document has it, and the words for it. */
export interface FieldView extends Field {
  /** The description to show. Plain text; `backticks` become code. */
  note: string;
}

/** What an id is the id of, by its prefix. */
const ID_NOUNS: Record<string, string> = {
  icp: 'ICP profile',
  mon: 'monitor',
  sig: 'signal',
  snap: 'snapshot',
  crawl: 'crawl',
  key: 'API key',
  wh: 'webhook',
};

/** Notes for the parameters that mean the same on every call. */
function sharedNote(op: Operation, param: Param): string | undefined {
  if (param.in === 'header' && param.name === 'Idempotency-Key') {
    return 'A key of your own for this request. A retry with the same key and the same body gets the first answer again, for 24 hours.';
  }
  if (param.in === 'header' && param.name === 'If-Match') {
    return 'The `version` of the record as you last read it. The call answers `412` when the record changed since.';
  }
  if (param.in === 'query' && param.name === 'limit') return 'How many items one answer holds.';
  if (param.in === 'query' && param.name === 'cursor') return '`nextCursor` of the answer before, to get the next page.';
  if (param.in === 'path' && param.name === 'id') {
    const prefix = /^\^([a-z]+)_/.exec(param.schema.pattern ?? '')?.[1];
    const noun = prefix && ID_NOUNS[prefix];
    if (!noun) throw new Error(`[api] ${op.id}: src/data/api/reference.ts does not know what an id that matches ${param.schema.pattern} names`);
    return `The id of the ${noun}.`;
  }
  return undefined;
}

/**
 * A description from the document as a sentence of ours: "a; b" becomes
 * "A. B.", and shorthand is written out. It is the fallback for a field that
 * has no note yet, so a field the product adds still shows up with words.
 */
function tidy(text: string): string {
  const parts = text
    .trim()
    .replace(/\be\.g\.\s*/g, 'for example ')
    .replace(/≤\s*/g, 'at most ')
    .split(/;\s+/)
    .map((part) => `${part[0].toUpperCase()}${part.slice(1)}`);
  const joined = parts.join('. ');
  return /[.!?]$/.test(joined) ? joined : `${joined}.`;
}

/** Words that may not reach a page from the document or a note. */
const BANNED: Array<[RegExp, string]> = [
  [/[\u2013\u2014]/, 'an en or em dash'],
  [/\b(Brave|Firecrawl|Findymail|DataForSEO|Exa|Resend|Web3Forms|DynamoDB|Stripe|Lambda|AWS)\b/, 'the name of a provider'],
  [/\btenants?\b/i, '"tenant" (say "workspace")'],
  [/\bfree\b/i, '"free"'],
  [/\u00b7/, 'a middle dot'],
];

/** Throws when a text that goes on a page breaks a rule of the site's copy. Code in backticks is not looked at. */
function checkCopy(text: string, where: string): void {
  const words = text.replace(/`[^`]*`/g, '');
  for (const [pattern, what] of BANNED) {
    if (pattern.test(words)) throw new Error(`[api] ${where} holds ${what}: "${text}". Write a note for it in src/data/api/.`);
  }
}

function noteFor(op: Operation, doc: EndpointDoc, field: Field, param?: Param): string {
  const note = doc.notes?.[field.path] ?? (param && sharedNote(op, param)) ?? (field.description ? tidy(field.description) : undefined);
  if (!note) {
    throw new Error(`[api] ${op.method} ${op.path}: the field "${field.path}" has no description. Add a note for it to "${doc.op}" in src/data/api/.`);
  }
  checkCopy(note, `${op.id}, field ${field.path}`);
  return note;
}

// --- examples --------------------------------------------------------------------

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** JSON on one line, with spaces: `{ "a": 1, "b": [1, 2] }`. */
function inline(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(inline).join(', ')}]`;
  if (isObject(value)) {
    const entries = Object.entries(value);
    return entries.length ? `{ ${entries.map(([k, v]) => `${JSON.stringify(k)}: ${inline(v)}`).join(', ')} }` : '{}';
  }
  return JSON.stringify(value);
}

/** JSON for reading: small parts stay on one line, the rest gets a line per entry. */
export function pretty(value: unknown, pad = '', top = true): string {
  const flat = inline(value);
  const empty = (Array.isArray(value) && value.length === 0) || (isObject(value) && Object.keys(value).length === 0);
  if (empty || (!Array.isArray(value) && !isObject(value))) return flat;
  if (!top && pad.length + flat.length <= 64) return flat;
  const inner = `${pad}  `;
  if (Array.isArray(value)) return `[\n${value.map((v) => `${inner}${pretty(v, inner, false)}`).join(',\n')}\n${pad}]`;
  return `{\n${Object.entries(value as Record<string, unknown>)
    .map(([k, v]) => `${inner}${JSON.stringify(k)}: ${pretty(v, inner, false)}`)
    .join(',\n')}\n${pad}}`;
}

function curlFor(op: Operation, doc: EndpointDoc): string {
  const ex = doc.request ?? {};
  const path = op.path.replace(/\{(\w+)\}/g, (_, name: string) => ex.path?.[name] ?? '');
  const query = Object.entries(ex.query ?? {})
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
    .join('&');
  const hasBody = ex.body !== undefined;
  const verb = op.method === 'GET' || (op.method === 'POST' && hasBody) ? '' : ` -X ${op.method}`;
  const lines = [`curl -s${verb} "$${URL_VAR}${path}${query ? `?${query}` : ''}"`];
  if (!op.public) lines.push(`-H "Authorization: Bearer $${KEY_VAR}"`);
  for (const [name, value] of Object.entries(ex.headers ?? {})) {
    // A value with double quotes, such as an ETag, goes between single ones.
    lines.push(String(value).includes('"') ? `-H '${name}: ${value}'` : `-H "${name}: ${value}"`);
  }
  if (hasBody) {
    lines.push('-H "content-type: application/json"');
    lines.push(`-d '${pretty(ex.body, '  ')}'`);
  }
  return lines.join(' \\\n  ');
}

function checkExample(op: Operation, doc: EndpointDoc): void {
  const where = `${op.method} ${op.path} ("${doc.op}" in src/data/api/)`;
  const ex = doc.request;
  if (!ex) return;
  const fail = (what: string) => {
    throw new Error(`[api] the example request of ${where} ${what}`);
  };
  const params = (place: Param['in']) => op.params.filter((p) => p.in === place);

  for (const p of params('path')) if (ex.path?.[p.name] === undefined) fail(`has no value for {${p.name}}`);
  const given: Array<[Param['in'], Record<string, string | number> | undefined]> = [
    ['path', ex.path],
    ['query', ex.query],
    ['header', ex.headers],
  ];
  for (const [place, values] of given) {
    for (const [name, value] of Object.entries(values ?? {})) {
      const param = params(place).find((p) => p.name === name);
      if (!param) fail(`sends "${name}", which is not a ${place} parameter of this call`);
      else {
        // A query string holds text, so a number in it is checked as the number it stands for.
        const wrong = problems(param.schema, value, name);
        if (wrong.length) fail(`would be refused: ${wrong.join('; ')}`);
      }
    }
  }
  if (ex.body !== undefined && !op.body) fail('has a body, and this call takes none');
  if (ex.body === undefined && op.bodyRequired) fail('has no body, and this call needs one');
  if (ex.body !== undefined && op.body) {
    const wrong = problems(op.body, ex.body);
    if (wrong.length) fail(`would be refused: ${wrong.join('; ')}`);
    // The body sits between single quotes in the curl command.
    if (JSON.stringify(ex.body).includes("'")) fail('holds a single quote, which would end the body in the curl command');
  }
}

// --- views -----------------------------------------------------------------------

/**
 * The document says that following a crawl answers with a page of a list. The
 * product answers with the crawl itself, which holds `pages` and `nextCursor`.
 */
const NOT_A_LIST: readonly string[] = ['crawls_get'];

/** One endpoint, ready to render. */
export interface EndpointView {
  doc: EndpointDoc;
  op: Operation;
  /** The route of its page, and the link to it from anywhere on the site. */
  route: string;
  href: string;
  /** One of its tools is not offered yet (src/data/status.ts). */
  pending: boolean;
  /** It answers with a page of a list: `items`, `nextCursor` and `scanned`. */
  list: boolean;
  path: FieldView[];
  query: FieldView[];
  headers: FieldView[];
  body: FieldView[];
  /** The example request as a curl command. */
  curl?: string;
  /** The status of the example answer. */
  status: number;
  /** The example answer as JSON. Missing for an answer without a body, and for a call without an example. */
  answer?: string;
}

export interface SectionView {
  doc: SectionDoc;
  endpoints: EndpointView[];
}

export interface GroupView {
  doc: GroupDoc;
  sections: SectionView[];
  endpoints: EndpointView[];
}

function viewOf(group: GroupDoc, doc: EndpointDoc): EndpointView {
  const op = operation(doc.op);
  const where = `"${doc.op}" in src/data/api/`;
  for (const name of doc.tools ?? []) tool(name);
  for (const text of [doc.title, ...doc.text, doc.returnsNote ?? '', ...(doc.returns ?? []).flat(), ...(doc.errors ?? []).flat()]) checkCopy(text, where);

  const row = (p: Param): FieldView => {
    const field = paramField(p);
    return { ...field, note: noteFor(op, doc, field, p) };
  };
  const body = fieldsOf(op.body).map((field) => ({ ...field, note: noteFor(op, doc, field) }));

  const known = new Set([...op.params.map((p) => p.name), ...body.map((f) => f.path)]);
  for (const key of Object.keys(doc.notes ?? {})) {
    if (!known.has(key)) throw new Error(`[api] ${where} has a note for "${key}", and ${op.method} ${op.path} has no such field`);
  }
  for (const key of doc.fold ?? []) {
    if (!body.some((f) => f.path.startsWith(`${key}.`) || f.path.startsWith(`${key}[].`))) {
      throw new Error(`[api] ${where} folds "${key}", which has no fields of its own`);
    }
  }
  checkExample(op, doc);

  const status = doc.answer?.status ?? op.success;
  const list = op.list && !NOT_A_LIST.includes(op.id);
  const answer = doc.answer?.body;
  if (list && answer !== undefined && !(isObject(answer) && Array.isArray(answer.items) && 'nextCursor' in answer)) {
    throw new Error(`[api] the example answer of ${where} is a list, so it needs \`items\` and \`nextCursor\``);
  }
  return {
    doc,
    op,
    route: group.route,
    href: `${group.route}#${doc.anchor}`,
    pending: (doc.tools ?? []).some(isPending),
    list,
    path: op.params.filter((p) => p.in === 'path').map(row),
    query: op.params.filter((p) => p.in === 'query').map(row),
    headers: op.params.filter((p) => p.in === 'header').map(row),
    body,
    curl: doc.request ? curlFor(op, doc) : undefined,
    status,
    answer: doc.answer?.body === undefined ? undefined : pretty(doc.answer.body),
  };
}

function build(): GroupView[] {
  const seen = new Map<string, string>();
  const views = GROUPS.map((group) => {
    const ids = new Set<string>();
    const claim = (id: string) => {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error(`[api] ${group.route}: "${id}" is not a usable id`);
      if (ids.has(id) || ids.has(`${id}-title`)) throw new Error(`[api] ${group.route} uses the id "${id}" twice`);
      ids.add(id);
    };
    checkCopy(`${group.h1} ${group.lead} ${group.covers}`, group.route);
    const sections = group.sections.map((section) => {
      claim(section.id);
      checkCopy([section.title, section.lead ?? '', ...(section.text ?? [])].join(' '), `${group.route}#${section.id}`);
      for (const table of section.tables ?? []) {
        claim(table.anchor);
        checkCopy([table.title, ...(table.text ?? []), ...table.columns, ...table.rows.flat()].join(' '), `${group.route}#${table.anchor}`);
        for (const r of table.rows) {
          if (r.length !== table.columns.length) throw new Error(`[api] ${group.route}#${table.anchor}: a row has ${r.length} cells, expected ${table.columns.length}`);
        }
      }
      const endpoints = section.endpoints.map((doc) => {
        claim(doc.anchor);
        const first = seen.get(doc.op);
        if (first) throw new Error(`[api] the operation "${doc.op}" is described on ${first} and on ${group.route}`);
        seen.set(doc.op, group.route);
        return viewOf(group, doc);
      });
      return { doc: section, endpoints };
    });
    return { doc: group, sections, endpoints: sections.flatMap((s) => s.endpoints) };
  });

  const missing = OPERATIONS.filter((op) => !seen.has(op.id));
  if (missing.length) {
    throw new Error(
      `[api] the OpenAPI document has operations that no page of the reference describes yet. Add each to a file in src/data/api/:\n${missing
        .map((op) => `  ${op.method} ${op.path} (${op.id}): ${op.summary}`)
        .join('\n')}`,
    );
  }
  return views;
}

/** Every page of endpoints, ready to render. */
export const REFERENCE: readonly GroupView[] = build();

/** Every endpoint of the reference, in the order of the pages. */
export const ENDPOINTS: readonly EndpointView[] = REFERENCE.flatMap((g) => g.endpoints);

/** The page of endpoints at this route; throws so a typo fails the build. */
export function groupAt(route: string): GroupView {
  const group = REFERENCE.find((g) => g.doc.route === route);
  if (!group) throw new Error(`[api] no page of the reference has the route "${route}"`);
  return group;
}

/** The endpoint for an operationId; throws so a typo fails the build. */
export function endpoint(id: string): EndpointView {
  const found = ENDPOINTS.find((e) => e.op.id === id);
  if (!found) throw new Error(`[api] the reference has no endpoint "${id}"`);
  return found;
}

/** How many endpoints the reference describes, for copy that states the number. */
export const ENDPOINT_COUNT = ENDPOINTS.length;

// The SEO entry of /api/ (src/data/seo/api.ts) states this number in its title,
// its description and its llms.txt line. Change it there and here together.
if (ENDPOINT_COUNT !== 63) {
  throw new Error(`[api] expected 63 endpoints, found ${ENDPOINT_COUNT}. Update the number in src/data/seo/api.ts and in src/data/api/reference.ts.`);
}
