// Invented values for the examples of the API reference: the same companies
// and people as on the rest of the site, and ids in the product's own form
// (a prefix and a 26-character ULID). Nothing here exists.
import { createHmac } from 'node:crypto';
import { SITE } from '../site';

/** The product name, for the `source` texts the API writes into its answers. */
export const N = SITE.name;

export const ID = {
  /** The primary ideal customer profile. */
  icp: 'icp_01M6GEB6HG1BKHDMZJ1605HRN7',
  /** A page monitor on a pricing page. */
  monitor: 'mon_01M9WBREZYYHSFK4E6E7T9XDZE',
  /** Two monitors that watching a company sets up. */
  monitorWebsite: 'mon_01M9WBRFA5GND6P649V7QQ6EZ9',
  monitorPricing: 'mon_01M9WBRFNJGP4FH7V40CAMW3VF',
  signal: 'sig_01MABKHGZ8G8REHKJPJBMSN8WC',
  signalOlder: 'sig_01MA914VGFN0ATYNYGESR1GCXR',
  snapshot: 'snap_01MAEHC5TW7315Z5TG9TA36766',
  snapshotPricing: 'snap_01MAEHE6YJMETGRV5DN4AETSKY',
  snapshotAbout: 'snap_01MAEHJ986A958A3DNNQ38803F',
  crawl: 'crawl_01MAEHDE3JE9FSYA4PCNCVFDK5',
  webhook: 'wh_01M9WCKAWHT6V9XKJ4N8RZ5C3W',
  /** The key that sends the example requests. */
  key: 'key_01M482RY3CKQFTKKXNKRNBQKT6',
  /** A key the examples make and revoke. */
  newKey: 'key_01MAEH8K9EPM86CX9KWRVG0MQW',
  /** A workspace: `w-` and twelve characters. */
  workspace: 'w-7kq2m9xhw4tn',
} as const;

/** Who wrote a record: the key of the examples. */
export const BY_KEY = `apiKey:${ID.key}`;
/** Who wrote a record: the service, when a monitor ran. */
export const BY_MONITOR = 'system:monitor-worker';

/** A request id, as every answer and every error carries one. */
export const REQUEST_ID = 'Kq8TxhPMjoEEJ1A=';

/** An `Idempotency-Key` of the caller's own making. */
export const IDEMPOTENCY_KEY = '2dfecdb3-edcf-428e-89c5-b36043a21105';

/** The ideal customer profile of the examples, as the API returns it. */
export const ICP_PROFILE = {
  id: ID.icp,
  name: 'Freight software, Benelux',
  description: 'Software companies that sell to carriers and freight forwarders',
  isPrimary: true,
  minCoverage: 0.5,
  criteria: {
    industries: ['Software', 'Logistics'],
    employeeCount: { min: 20, max: 500 },
    locations: { countries: ['NL', 'BE', 'LU'] },
    technologies: { includeAny: ['HubSpot'], exclude: ['Quillroute'] },
    keywords: ['freight', 'dock planning'],
    personas: [{ name: 'Sales leader', titleKeywords: ['sales', 'revenue'], seniorities: ['vp', 'c_level'] }],
  },
  weights: { industry: 20, size: 15, revenue: 10, location: 15, funding: 10, hiring: 10, technology: 15, keywords: 5, persona: 20 },
  tiers: { A: 80, B: 60, C: 40 },
  competitors: [{ name: 'Quillroute', domain: 'quillroute.example' }],
  createdAt: '2026-11-03T10:12:44.208Z',
  updatedAt: '2026-11-03T10:12:44.208Z',
  createdBy: BY_KEY,
  updatedBy: BY_KEY,
  version: 1,
} as const;

/** A page monitor on a pricing page, as the API returns it. */
export const MONITOR = {
  id: ID.monitor,
  kind: 'page',
  config: { url: 'https://quillroute.example/pricing', minChangeChars: 50 },
  domain: 'quillroute.example',
  name: 'Quillroute pricing',
  frequency: 'daily',
  purpose: 'pricing',
  signalOn: 'any_change',
  keywords: ['enterprise'],
  status: 'active',
  runCount: 7,
  signalCount: 1,
  consecutiveFailures: 0,
  lastRunAt: '2026-12-22T06:10:08.930Z',
  lastStatus: 'ok',
  nextRunAt: '2026-12-23T06:10:08.930Z',
  createdAt: '2026-12-15T08:05:31.774Z',
  updatedAt: '2026-12-22T06:10:09.512Z',
  createdBy: BY_KEY,
  updatedBy: BY_MONITOR,
  version: 9,
} as const;

/** A signal that the monitor above wrote, as the API returns it. */
export const SIGNAL = {
  id: ID.signal,
  type: 'pricing_change',
  title: 'Pricing page changed: Quillroute pricing',
  summary: '2 lines added, 1 removed (148 characters); keywords: enterprise',
  strength: 4,
  status: 'new',
  detectedAt: '2026-12-21T06:10:09.512Z',
  domain: 'quillroute.example',
  url: 'https://quillroute.example/pricing',
  monitorId: ID.monitor,
  data: {
    added: ['Team costs $59 per user per month.', 'Enterprise plans now have a minimum of 25 users.'],
    removed: ['Team costs $49 per user per month.'],
    keywordHits: ['enterprise'],
    changeChars: 148,
  },
  tags: [],
  createdAt: '2026-12-21T06:10:09.512Z',
  updatedAt: '2026-12-21T06:10:09.512Z',
  createdBy: BY_MONITOR,
  updatedBy: BY_MONITOR,
  version: 1,
} as const;

/** A webhook, as the API returns it. The secret is never part of it. */
export const WEBHOOK = {
  id: ID.webhook,
  url: 'https://hooks.example.com/signals',
  name: 'Signals to our CRM',
  types: ['pricing_change', 'funding'],
  minStrength: 3,
  status: 'active',
  lastDeliveryAt: '2026-12-21T06:12:11.204Z',
  lastResult: 200,
  createdAt: '2026-12-15T08:20:12.305Z',
  updatedAt: '2026-12-15T08:20:12.305Z',
  createdBy: BY_KEY,
  updatedBy: BY_KEY,
  version: 1,
} as const;

/**
 * A signing secret in the product's form: the prefix and 32 bytes as base64.
 * These bytes are the words in quotes, so nobody can take it for a real one.
 */
export const WEBHOOK_SECRET = `whsec_${Buffer.from('an example, this is not a secret').toString('base64')}`;

/** The request that the webhook above gets for the signal above, signed for real with the secret above. */
export const DELIVERY = (() => {
  const { id, type, title, summary, strength, domain, url, monitorId, detectedAt } = SIGNAL;
  const body = { type: 'signal.detected', timestamp: detectedAt, data: { id, type, title, summary, strength, domain, url, monitorId, detectedAt } };
  const timestamp = '1797833531';
  const signature = createHmac('sha256', Buffer.from(WEBHOOK_SECRET.slice('whsec_'.length), 'base64'))
    .update(`${id}.${timestamp}.${JSON.stringify(body)}`)
    .digest('base64');
  return { id, timestamp, signature: `v1,${signature}`, body };
})();

/** The settings of the email alerts, as the API returns them. */
export const ALERTS = {
  email: 'daily',
  types: [],
  minStrength: 3,
  lastMailAt: '2026-12-21T12:00:41.090Z',
} as const;

/** A page copy, as the API returns it. */
export const SNAPSHOT = {
  id: ID.snapshot,
  url: 'https://fernlight.example/customers',
  title: 'Customers | Fernlight Freight',
  purpose: 'fetch',
  contentType: 'text/html',
  statusCode: 200,
  textChars: 8214,
  bytes: 48211,
  truncated: false,
  fetchedAt: '2026-12-22T09:30:00.412Z',
  contentHash: '9f2c61d07a35be4e8a1f0c7d5b2e94a66f03d1c8e7b5a4920d6c3f1e8b7a5d42',
  expiresAt: '2027-01-21T09:30:00.412Z',
  createdAt: '2026-12-22T09:30:00.412Z',
  updatedAt: '2026-12-22T09:30:00.412Z',
  createdBy: BY_KEY,
  updatedBy: BY_KEY,
  version: 1,
} as const;

/** An API key record, as the API returns it. The token is never part of it. */
export const API_KEY = {
  id: ID.newKey,
  name: 'Signal triage agent',
  tokenPrefix: `${SITE.slug}_${ID.newKey.slice(4)}`,
  scopes: ['read', 'write'],
  status: 'active',
  expiresAt: '2027-06-20T09:28:03.118Z',
  createdAt: '2026-12-22T09:28:03.118Z',
  updatedAt: '2026-12-22T09:28:03.118Z',
  createdBy: BY_KEY,
  updatedBy: BY_KEY,
  version: 1,
} as const;
