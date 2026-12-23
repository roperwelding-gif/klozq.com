// The shapes of the hand-written half of the API reference. The other half,
// paths, methods, scopes and request fields, is read from openapi.json by
// spec.ts. reference.ts joins the two and checks that they still fit.

/** An example request. It is checked against the OpenAPI document at build time. */
export interface RequestExample {
  /** Values for the `{parts}` of the path. */
  path?: Record<string, string>;
  query?: Record<string, string | number>;
  /** Headers besides the key and the content type, such as `If-Match`. */
  headers?: Record<string, string>;
  body?: unknown;
}

export interface AnswerExample {
  /** The status of this example, when it is not the first one the document lists. */
  status?: number;
  /** Headers of the answer worth showing, such as `ETag`. */
  headers?: Record<string, string>;
  /** The JSON of the answer. Leave it out for an answer without a body. */
  body?: unknown;
}

/** One endpoint: the words and examples around an operation of the OpenAPI document. */
export interface EndpointDoc {
  /** Its operationId in openapi.json. */
  op: string;
  /** Its id on the page. Lowercase words with hyphens. */
  anchor: string;
  /** The heading: what the call does, in a few words. */
  title: string;
  /** One paragraph per string. `Backticks` become code. */
  text: string[];
  /** The MCP tools that do the same work. Each links to the tool reference. */
  tools?: string[];
  /**
   * Notes on request fields, by path: `count`, `near.radiusKm`, `people[].name`,
   * and `id` for a part of the path. A note replaces the document's own text.
   */
  notes?: Record<string, string>;
  /** Object fields whose own fields are folded away until the reader opens them. */
  fold?: string[];
  request?: RequestExample;
  answer?: AnswerExample;
  /** The fields of the answer, each with a note: [name, note]. */
  returns?: Array<[name: string, note: string]>;
  /** A sentence under the table of the answer, for example where the record is described. */
  returnsNote?: string;
  /** Errors worth knowing for this call: [status and code, when it happens]. */
  errors?: Array<[code: string, when: string]>;
}

/** A table under a section's text, with a heading of its own: a stored record, or a list of kinds. */
export interface TableDoc {
  /** Its id on the page. */
  anchor: string;
  /** Heading, for example "The monitor record". */
  title: string;
  /** Paragraphs above the table. `Backticks` become code. */
  text?: string[];
  columns: string[];
  /** One array per row, one string per column. `Backticks` become code. */
  rows: string[][];
}

/** A section of a page: one `h2`, with its endpoints under it. */
export interface SectionDoc {
  id: string;
  title: string;
  lead?: string;
  /** Paragraphs under the lead. `Backticks` become code. */
  text?: string[];
  tables?: TableDoc[];
  endpoints: EndpointDoc[];
}

/** One page of endpoints. */
export interface GroupDoc {
  /** Its route, as in src/data/nav.ts. */
  route: string;
  /** The page's h1. It holds the primary keyword of the route's SEO entry. */
  h1: string;
  lead: string;
  /** What the page covers, for the list on the hub. */
  covers: string;
  sections: SectionDoc[];
  /** Routes for the "Related" links at the end of the page. */
  related: string[];
}
