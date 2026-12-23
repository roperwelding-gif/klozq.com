// The product's own OpenAPI document, read at build time. `openapi.json` is a
// copy of docs/openapi.json from the product's repository, and
// `npm run api:sync` brings in a new one. Paths, methods, scopes, parameters
// and body fields on the API reference pages come from here, so they follow
// the product. The words around them are in reference.ts and its group files.
//
// The document describes requests in full and answers only as "an object", so
// the example answers are written by hand (see reference.ts).
import document from './openapi.json';
import type { Scope } from '../tools';

export type Method = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';

/** The JSON Schema keywords the document uses. A new one stops the build, so nothing is shown half. */
export interface Schema {
  type?: string | string[];
  description?: string;
  properties?: Record<string, Schema>;
  required?: string[];
  items?: Schema;
  enum?: unknown[];
  const?: unknown;
  anyOf?: Schema[];
  oneOf?: Schema[];
  additionalProperties?: boolean | Schema;
  propertyNames?: Schema;
  default?: unknown;
  minimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  minItems?: number;
  maxItems?: number;
  pattern?: string;
  format?: string;
}

const KEYWORDS = new Set([
  'type',
  'description',
  'properties',
  'required',
  'items',
  'enum',
  'const',
  'anyOf',
  'oneOf',
  'additionalProperties',
  'propertyNames',
  'default',
  'minimum',
  'maximum',
  'minLength',
  'maxLength',
  'minItems',
  'maxItems',
  'pattern',
  'format',
]);

export interface Param {
  name: string;
  in: 'path' | 'query' | 'header';
  required: boolean;
  description?: string;
  schema: Schema;
}

export interface Operation {
  /** operationId, for example `companies_find`. */
  id: string;
  method: Method;
  /** Path template, for example `/v1/crawls/{id}`. */
  path: string;
  summary: string;
  description?: string;
  tag: string;
  /** Every scope listed is needed. Empty: any key, or no key when `public`. */
  scopes: Scope[];
  /** Answers without an API key. */
  public: boolean;
  params: Param[];
  body?: Schema;
  bodyRequired: boolean;
  /** Status of a request that worked. */
  success: number;
  /** The other statuses the document lists. */
  errors: number[];
  /** Accepts an `Idempotency-Key` header. */
  idempotencyKey: boolean;
  /** Accepts an `If-Match` header. */
  ifMatch: boolean;
  /** Answers with an `ETag` header. */
  etag: boolean;
  /** Answers with a page of a list: `items` and `nextCursor`. */
  list: boolean;
}

interface RawOperation {
  operationId: string;
  summary: string;
  description?: string;
  tags?: string[];
  'x-scopes'?: string[];
  security?: unknown[];
  parameters?: Array<{ name: string; in: string; required?: boolean; description?: string; schema?: Schema }>;
  requestBody?: { required?: boolean; content?: Record<string, { schema?: Schema }> };
  responses: Record<string, { $ref?: string; headers?: Record<string, unknown>; content?: Record<string, { schema?: { $ref?: string } }> }>;
}

interface RawDocument {
  openapi: string;
  info: { title: string; version: string };
  paths: Record<string, Record<string, RawOperation>>;
}

const doc = document as unknown as RawDocument;
const SCOPES: readonly string[] = ['read', 'write', 'web', 'admin'];
const METHODS: readonly string[] = ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'];

function checkSchema(schema: Schema, where: string): void {
  for (const key of Object.keys(schema)) {
    if (!KEYWORDS.has(key)) throw new Error(`[api] ${where} uses the schema keyword "${key}", which src/data/api/spec.ts does not know yet`);
  }
  for (const [name, child] of Object.entries(schema.properties ?? {})) checkSchema(child, `${where}.${name}`);
  if (schema.items) checkSchema(schema.items, `${where}[]`);
  for (const child of [...(schema.anyOf ?? []), ...(schema.oneOf ?? [])]) checkSchema(child, where);
  if (typeof schema.additionalProperties === 'object') checkSchema(schema.additionalProperties, `${where}.*`);
  if (schema.propertyNames) checkSchema(schema.propertyNames, `${where} (keys)`);
}

function read(): Operation[] {
  const out: Operation[] = [];
  for (const [path, item] of Object.entries(doc.paths)) {
    for (const [verb, op] of Object.entries(item)) {
      const method = verb.toUpperCase();
      const where = `${method} ${path}`;
      if (!METHODS.includes(method)) throw new Error(`[api] ${where}: unknown method`);
      const scopes = op['x-scopes'] ?? [];
      for (const s of scopes) if (!SCOPES.includes(s)) throw new Error(`[api] ${where}: unknown scope "${s}"`);

      const params: Param[] = (op.parameters ?? []).map((p) => {
        if (p.in !== 'path' && p.in !== 'query' && p.in !== 'header') throw new Error(`[api] ${where}: parameter ${p.name} is in "${p.in}"`);
        const schema = p.schema ?? {};
        checkSchema(schema, `${where} ${p.name}`);
        return { name: p.name, in: p.in, required: p.required === true, description: p.description ?? schema.description, schema };
      });

      const body = op.requestBody?.content?.['application/json']?.schema;
      if (op.requestBody && !body) throw new Error(`[api] ${where}: a request body that is not JSON`);
      if (body) checkSchema(body, `${where} body`);

      const statuses = Object.keys(op.responses).map(Number);
      const success = statuses.find((s) => s >= 200 && s < 300);
      if (success === undefined) throw new Error(`[api] ${where}: no successful response`);
      const answer = op.responses[String(success)];

      out.push({
        id: op.operationId,
        method: method as Method,
        path,
        summary: op.summary,
        description: op.description,
        tag: op.tags?.[0] ?? '',
        scopes: scopes as Scope[],
        public: Array.isArray(op.security) && op.security.length === 0,
        params,
        body,
        bodyRequired: op.requestBody?.required === true,
        success,
        errors: statuses.filter((s) => s >= 300),
        idempotencyKey: params.some((p) => p.in === 'header' && p.name === 'Idempotency-Key'),
        ifMatch: params.some((p) => p.in === 'header' && p.name === 'If-Match'),
        etag: Boolean(answer.headers && 'ETag' in answer.headers),
        list: answer.content?.['application/json']?.schema?.$ref === '#/components/schemas/ListPage',
      });
    }
  }
  return out;
}

/** Every operation of the REST API, in the order of the document. */
export const OPERATIONS: readonly Operation[] = read();
export const API_VERSION: string = doc.info.version;

const BY_ID = new Map(OPERATIONS.map((op) => [op.id, op]));
if (BY_ID.size !== OPERATIONS.length) throw new Error('[api] two operations share an operationId');

/** The operation with this operationId; throws so a typo fails the build. */
export function operation(id: string): Operation {
  const op = BY_ID.get(id);
  if (!op) throw new Error(`[api] the OpenAPI document has no operation "${id}"`);
  return op;
}

// --- fields --------------------------------------------------------------------

/** One row of a field table. */
export interface Field {
  /** Path from the top of the body: `near.latitude`, `people[].name`. */
  path: string;
  /** The last part of the path, as it is written in JSON. */
  name: string;
  /** How deep it is nested; 0 at the top. */
  depth: number;
  type: string;
  required: boolean;
  /** The values an enum allows. */
  values?: string[];
  /** Short facts: 'Default `10`', '1 to 50'. */
  limits: string[];
  description?: string;
  /** The shapes a "one of" object can have, as code. */
  variants?: string[];
}

const ID_PATTERN = /^\^([a-z]+)_\[0-9A-HJKMNP-TV-Z\]\{26\}\$$/;
const COUNTRY_PATTERN = '^[A-Za-z]{2}$';
/** Above this a maximum only guards the service, and tells a reader nothing. */
const NOISE = 100_000;

const num = (n: number) => n.toLocaleString('en-US');
const plural = (n: number, word: string) => `${num(n)} ${word}${n === 1 ? '' : 's'}`;

function union(schema: Schema): Schema[] | undefined {
  return schema.anyOf ?? schema.oneOf;
}

/** The type in words: `string`, `array of objects`, `integer or string`. */
export function typeOf(schema: Schema): string {
  if (schema.const !== undefined) return typeof schema.const;
  const options = union(schema);
  if (options) return [...new Set(options.map(typeOf))].join(' or ');
  if (Array.isArray(schema.type)) return schema.type.join(' or ');
  if (schema.enum) return typeof schema.enum[0];
  if (schema.type === 'array') {
    const item = schema.items ? typeOf(schema.items) : 'value';
    return `array of ${item === 'object or object' ? 'object' : item}s`;
  }
  return schema.type ?? 'any';
}

function limitsOf(schema: Schema): string[] {
  // "A number or null": the limits are those of the number.
  const options = union(schema)?.filter((o) => o.type !== 'null');
  if (options?.length === 1) return [...limitsOf(options[0]), ...limitsOf({ default: schema.default })];
  const out: string[] = [];
  const id = schema.pattern ? ID_PATTERN.exec(schema.pattern) : null;
  if (id) out.push(`An id that starts with \`${id[1]}_\``);
  else if (schema.pattern === COUNTRY_PATTERN) out.push('2 letters');

  const { minimum: min, maximum: max } = schema;
  if (max !== undefined && max < NOISE) out.push(min !== undefined ? `${num(min)} to ${num(max)}` : `At most ${num(max)}`);
  else if (min !== undefined && min > 0) out.push(`At least ${num(min)}`);

  if (schema.maxLength !== undefined && !id) out.push(`Up to ${plural(schema.maxLength, 'character')}`);

  const { minItems, maxItems } = schema;
  if (maxItems !== undefined) out.push(minItems ? `${num(minItems)} to ${plural(maxItems, 'item')}` : `Up to ${plural(maxItems, 'item')}`);
  else if (minItems) out.push(`At least ${plural(minItems, 'item')}`);

  const formats = [...new Set((union(schema) ?? [schema]).map((s) => s.format).filter(Boolean))];
  if (formats.length) out.push(`Format ${formats.map((f) => `\`${f}\``).join(' or ')}`);

  const d = schema.default;
  if (d !== undefined && !(Array.isArray(d) && d.length === 0)) out.push(`Default \`${typeof d === 'string' ? d : JSON.stringify(d)}\``);
  return out;
}

/** `{ type: "click", selector: string, all?: boolean }` for one shape of a "one of". */
function signature(schema: Schema): string {
  const required = new Set(schema.required ?? []);
  const parts = Object.entries(schema.properties ?? {}).map(([name, s]) => {
    const value = s.const !== undefined ? JSON.stringify(s.const) : s.enum ? s.enum.map((v) => JSON.stringify(v)).join(' | ') : typeOf(s);
    return `${name}${required.has(name) ? '' : '?'}: ${value}`;
  });
  return `{ ${parts.join(', ')} }`;
}

function walk(schema: Schema, prefix: string, depth: number, out: Field[]): void {
  const required = new Set(schema.required ?? []);
  for (const [name, s] of Object.entries(schema.properties ?? {})) {
    const path = `${prefix}${name}`;
    const item = s.type === 'array' ? s.items : undefined;
    const enumOf = s.enum ?? item?.enum;
    const shapes = item ? union(item) : undefined;
    const objects = shapes?.every((v) => v.properties) ? shapes : undefined;
    out.push({
      path,
      name,
      depth,
      type: typeOf(s),
      required: required.has(name),
      values: enumOf?.map(String),
      limits: [...limitsOf(s), ...(item && !item.enum ? limitsOf(item).map((l) => `Each item ${l[0].toLowerCase()}${l.slice(1)}`) : [])],
      description: s.description,
      variants: objects?.map(signature),
    });
    if (s.properties) walk(s, `${path}.`, depth + 1, out);
    else if (item?.properties) walk(item, `${path}[].`, depth + 1, out);
  }
}

/** The fields of an object schema as rows, nested ones under their parent. */
export function fieldsOf(schema: Schema | undefined): Field[] {
  const out: Field[] = [];
  if (schema) walk(schema, '', 0, out);
  return out;
}

/** A parameter as a row, so path, query and header parameters share the table of the body. */
export function paramField(p: Param): Field {
  return {
    path: p.name,
    name: p.name,
    depth: 0,
    type: typeOf(p.schema),
    required: p.required,
    values: p.schema.enum?.map(String),
    limits: limitsOf(p.schema),
    description: p.description,
  };
}

// --- checking examples ------------------------------------------------------------

/**
 * What is wrong with `value` as an instance of `schema`, in the keywords above.
 * The example requests on the reference pages go through this at build time,
 * so an example that the product would refuse stops the build.
 */
export function problems(schema: Schema, value: unknown, where = 'body'): string[] {
  const out: string[] = [];
  const options = union(schema);
  if (options) {
    if (!options.some((o) => problems(o, value, where).length === 0)) out.push(`${where} fits none of the allowed shapes`);
    return out;
  }
  if (schema.const !== undefined && value !== schema.const) out.push(`${where} must be ${JSON.stringify(schema.const)}`);
  if (schema.enum && !schema.enum.includes(value)) out.push(`${where} must be one of ${schema.enum.join(', ')}`);

  const types = schema.type === undefined ? [] : Array.isArray(schema.type) ? schema.type : [schema.type];
  const actual = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value === 'number' && Number.isInteger(value) ? 'integer' : typeof value;
  if (types.length && !types.includes(actual) && !(actual === 'integer' && types.includes('number'))) {
    out.push(`${where} is ${actual}, expected ${types.join(' or ')}`);
    return out;
  }

  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) out.push(`${where} is shorter than ${schema.minLength}`);
    if (schema.maxLength !== undefined && value.length > schema.maxLength) out.push(`${where} is longer than ${schema.maxLength}`);
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) out.push(`${where} does not match ${schema.pattern}`);
  }
  if (typeof value === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) out.push(`${where} is below ${schema.minimum}`);
    if (schema.maximum !== undefined && value > schema.maximum) out.push(`${where} is above ${schema.maximum}`);
  }
  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) out.push(`${where} has fewer than ${schema.minItems} items`);
    if (schema.maxItems !== undefined && value.length > schema.maxItems) out.push(`${where} has more than ${schema.maxItems} items`);
    if (schema.items) value.forEach((v, i) => out.push(...problems(schema.items!, v, `${where}[${i}]`)));
  }
  if (actual === 'object') {
    const record = value as Record<string, unknown>;
    for (const name of schema.required ?? []) if (!(name in record)) out.push(`${where}.${name} is missing`);
    for (const [name, v] of Object.entries(record)) {
      const child = schema.properties?.[name];
      if (child) out.push(...problems(child, v, `${where}.${name}`));
      else if (schema.additionalProperties === false) out.push(`${where}.${name} is not a field of this request`);
      else if (typeof schema.additionalProperties === 'object') out.push(...problems(schema.additionalProperties, v, `${where}.${name}`));
    }
  }
  return out;
}
