// The MCP tool surface: the 19 tools and 5 prompts of the product, as planned
// in its docs/BUILD-PLAN.md. There are no tools that store companies or people:
// results go to the agent, and the agent puts them in its user's CRM. Names, scopes and hints are
// exact; purposes are rewritten in plain language. ToolChip, ToolTable and
// the home page read this file. When the product's tool list changes, change
// it here and nowhere else. Which of them are not finished yet is a separate
// list, in src/data/status.ts.
import { SITE } from './site';

export type Scope = 'read' | 'write' | 'web' | 'admin';
export type Hint = 'readOnly' | 'idempotent' | 'openWorld';
export type ToolGroup = 'Finding leads' | 'Scraping and crawling' | 'Enrichment and scoring' | 'Monitoring and signals';

export interface Tool {
  name: string;
  /** Every scope listed is required to see and call the tool. */
  scopes: Scope[];
  /** MCP annotations. */
  hints: Hint[];
  group: ToolGroup;
  purpose: string;
  /** Set when the tool is not always listed: when it is, and what to do without it. */
  availability?: string;
}

export const SCOPES: ReadonlyArray<{ id: Scope; grants: string }> = [
  { id: 'read', grants: 'Read ICP profiles, monitors, signals, crawls and page copies' },
  { id: 'write', grants: 'Change ICP profiles and monitors, and mark signals as handled' },
  {
    id: 'web',
    grants: 'Go out to the web: find, search, scrape, crawl, analyze and look up emails. Tools that set up or run a monitor need web and write',
  },
  { id: 'admin', grants: 'Create and revoke API keys' },
];

/** Suggested key presets from the product docs. */
export const SCOPE_PRESETS: ReadonlyArray<{ name: string; scopes: Scope[] }> = [
  { name: 'agent', scopes: ['read', 'write', 'web'] },
  { name: 'analyst', scopes: ['read'] },
  { name: 'operator', scopes: ['read', 'write', 'web', 'admin'] },
];

export const HINTS: Record<Hint, { label: string; annotation: string; meaning: string }> = {
  readOnly: { label: 'Read-only', annotation: 'readOnlyHint', meaning: 'Changes nothing' },
  idempotent: { label: 'Idempotent', annotation: 'idempotentHint', meaning: 'Safe to repeat with the same input' },
  openWorld: { label: 'Open world', annotation: 'openWorldHint', meaning: 'Reaches the public web' },
};

// The product registers web_search only while a search provider is configured
// (src/modules/web/tools.ts). Customers cannot switch it on themselves.
const OWN_SEARCH = `Listed only while ${SITE.name}'s own search is switched on. Without it, agents use their own search.`;

export const TOOLS: readonly Tool[] = [
  // Finding leads
  {
    name: 'find_companies',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose:
      'Describe the companies you want, or use your ICP profile, and get new ones back with their website, a short description and the source. Takes a list of domains to leave out, such as the companies already in your CRM.',
    availability: `Uses ${SITE.name}'s own search, so it is listed only while that is switched on. Without it, agents use their own search.`,
  },
  {
    name: 'web_search',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose: 'Search the web and get titles, links, dates and a line of text for each result.',
    availability: OWN_SEARCH,
  },

  // Scraping and crawling
  {
    name: 'fetch_page',
    scopes: ['web'],
    hints: ['openWorld'],
    group: 'Scraping and crawling',
    purpose:
      'Read a plain web page, feed or text file as clean markdown, wrapped as untrusted content. The quick option, without a browser.',
  },
  {
    name: 'scrape_page',
    scopes: ['web'],
    hints: ['openWorld'],
    group: 'Scraping and crawling',
    purpose:
      'Open a page in a real browser, JavaScript included, and get clean markdown, links, images, contact details, a screenshot or your own fields. Reads PDF and Office files, and can click, type, scroll and wait first.',
  },
  {
    name: 'map_site',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Scraping and crawling',
    purpose: 'List the pages of a website without reading them, or only the ones that match a word.',
  },
  {
    name: 'crawl_site',
    scopes: ['web'],
    hints: ['openWorld'],
    group: 'Scraping and crawling',
    purpose:
      'Read a whole website, one section of it or a list of pages in the background. You set the page limit, the depth and the paths to include or skip. It also stops a crawl.',
  },
  {
    name: 'get_crawl',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Scraping and crawling',
    purpose: 'See how far a crawl is, read its pages as they come in, and see which ones failed or were ruled out by robots.txt.',
  },
  {
    name: 'read_snapshot',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Scraping and crawling',
    purpose: 'Read the next part of a long page, or a page from a crawl, from the copy that is kept for 30 days.',
  },

  // Enrichment and scoring
  {
    name: 'analyze_company',
    scopes: ['web'],
    hints: ['openWorld', 'idempotent'],
    group: 'Enrichment and scoring',
    purpose:
      'Turn a company website into a profile: technologies, key pages, feeds, job board, open roles, contact points, and which of your competitors the company already uses.',
  },
  {
    name: 'find_emails',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Enrichment and scoring',
    purpose: "Look up a person's work email from their name and company, or check one you have, and learn whether it was verified.",
  },
  {
    name: 'get_icp_profile',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Enrichment and scoring',
    purpose: 'Read your ICP profile: the industries, sizes, places, technologies and roles you are after, and your competitors.',
  },
  {
    name: 'save_icp_profile',
    scopes: ['write'],
    hints: [],
    group: 'Enrichment and scoring',
    purpose:
      'Create or update an ICP profile: industries, size, location, funding, hiring, technologies, keywords, personas and competitors.',
  },
  {
    name: 'evaluate_icp',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Enrichment and scoring',
    purpose: 'Score up to 25 companies or people against an ICP profile, with the reason for each criterion.',
  },

  // Monitoring and signals
  {
    name: 'save_monitor',
    scopes: ['web', 'write'],
    hints: ['openWorld', 'idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Watch a page, a feed, a job board, a search or a whole website on a schedule. It also changes, pauses and removes monitors.',
  },
  {
    name: 'watch_companies',
    scopes: ['web', 'write'],
    hints: ['openWorld', 'idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Set up a bundle of monitors (website, jobs, news, blog, pricing) for up to 10 companies at a time.',
  },
  {
    name: 'list_monitors',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Monitoring and signals',
    purpose: 'See what is being watched, how often, and how the last run of each monitor went.',
  },
  {
    name: 'run_monitor',
    scopes: ['web', 'write'],
    hints: ['openWorld'],
    group: 'Monitoring and signals',
    purpose: 'Run a monitor now instead of waiting for its schedule.',
  },
  {
    name: 'list_signals',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Monitoring and signals',
    purpose: 'Read what changed: signals by company, monitor, status, type, strength and date.',
  },
  {
    name: 'update_signal',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Mark up to 50 signals as reviewed, actioned or dismissed, with a note.',
  },
];

export const TOOL_GROUPS: ReadonlyArray<{ name: ToolGroup; id: string; blurb: string }> = [
  { name: 'Finding leads', id: 'finding-leads', blurb: 'New companies from a description, without the ones you have.' },
  { name: 'Scraping and crawling', id: 'scraping-and-crawling', blurb: 'One page or a whole website, JavaScript included.' },
  { name: 'Enrichment and scoring', id: 'enrichment-and-scoring', blurb: 'Company profiles, work emails and a score that explains itself.' },
  { name: 'Monitoring and signals', id: 'monitoring-and-signals', blurb: 'Watch companies on a schedule and hear what changed.' },
];

export interface PromptArg {
  name: string;
  description: string;
  required?: boolean;
}

export interface Prompt {
  name: string;
  title: string;
  description: string;
  arguments: PromptArg[];
}

export const PROMPTS: readonly Prompt[] = [
  {
    name: 'prospect_for_icp',
    title: 'Prospect for the ICP',
    description: 'Find new companies that match your ICP, leave out the ones in your CRM, score the rest and offer to add the best.',
    arguments: [
      { name: 'icpProfileId', description: 'ICP profile id; defaults to the primary profile' },
      { name: 'count', description: 'How many new companies to find (1 to 50, default 10)' },
      { name: 'region', description: 'Region or country to focus on, for example DACH or US' },
    ],
  },
  {
    name: 'find_people_at_company',
    title: 'Find people at a company',
    description: 'Find the right people at a company for your personas, each with a role, a work email and the page that names them.',
    arguments: [
      { name: 'domain', description: 'Company domain', required: true },
      { name: 'personas', description: 'Roles to look for; defaults to the ICP personas' },
    ],
  },
  {
    name: 'company_deep_dive',
    title: 'Company deep dive',
    description: 'Research one company in depth before a call: website, people, hiring, news and what changed.',
    arguments: [{ name: 'domain', description: 'Company domain', required: true }],
  },
  {
    name: 'competitor_battlecard',
    title: 'Competitor battlecard',
    description: "Build a battlecard from a competitor's own pages: positioning, pricing, changelog and proof, with a source for each point.",
    arguments: [{ name: 'domain', description: 'Competitor domain', required: true }],
  },
  {
    name: 'triage_signals',
    title: 'Triage signals',
    description: 'Work through new signals: judge each one, put what matters on the company in your CRM, and mark it as handled.',
    arguments: [{ name: 'since', description: 'Only signals detected since this date or time; defaults to all new signals' }],
  },
];

// --- lookups ---------------------------------------------------------------------

const BY_NAME = new Map(TOOLS.map((t) => [t.name, t]));

/** A tool by name; throws so a typo in a page fails the build. */
export function tool(name: string): Tool {
  const t = BY_NAME.get(name);
  if (!t) throw new Error(`[tools] unknown tool "${name}" (see src/data/tools.ts)`);
  return t;
}

export function toolsInGroup(group: ToolGroup): Tool[] {
  return TOOLS.filter((t) => t.group === group);
}

/** The anchor id of a tool's row in ToolTable: /tools/#scrape_page */
export const toolAnchor = (name: string) => name;

/** Tools bucketed by their exact scope set, for "grouped by scope" displays. */
export function toolsByScopeSet(): Array<{ key: string; scopes: Scope[]; tools: Tool[] }> {
  const order = ['read', 'web', 'write', 'web+write', 'admin'];
  const buckets = new Map<string, { key: string; scopes: Scope[]; tools: Tool[] }>();
  for (const t of TOOLS) {
    const key = [...t.scopes].sort((a, b) => (a === 'web' ? -1 : b === 'web' ? 1 : 0)).join('+');
    if (!buckets.has(key)) buckets.set(key, { key, scopes: key.split('+') as Scope[], tools: [] });
    buckets.get(key)!.tools.push(t);
  }
  return [...buckets.values()].sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
}

// Self-check at module load: the catalog must match the product exactly.
if (TOOLS.length !== 19) throw new Error(`[tools] expected 19 tools, found ${TOOLS.length}`);
if (BY_NAME.size !== TOOLS.length) throw new Error('[tools] duplicate tool name');
if (PROMPTS.length !== 5) throw new Error(`[tools] expected 5 prompts, found ${PROMPTS.length}`);
for (const t of TOOLS) {
  if (!TOOL_GROUPS.some((g) => g.name === t.group)) throw new Error(`[tools] ${t.name} has unknown group ${t.group}`);
}
