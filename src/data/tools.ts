// The MCP tool surface: the 37 tools and 5 prompts from the product design
// (gtm-sales-api docs/DESIGN.md §14.3 and §14.6). Names, scopes and hints are
// exact; purposes are rewritten in plain language. ToolChip, ToolTable and
// the home page read this file. When the product's tool list changes, change
// it here and nowhere else. Which of them are not finished yet is a separate
// list, in src/data/status.ts.
import { SITE } from './site';

export type Scope = 'read' | 'write' | 'web' | 'delete' | 'admin';
export type Hint = 'readOnly' | 'idempotent' | 'openWorld' | 'destructive';
export type ToolGroup =
  | 'Records and search'
  | 'Sourcing'
  | 'Enrichment'
  | 'Monitoring and signals'
  | 'Competitive research'
  | 'CRM workflow'
  | 'Admin and privacy';

export interface Tool {
  name: string;
  /** Every scope listed is required to see and call the tool. */
  scopes: Scope[];
  /** MCP annotations; tools with none set readOnly and destructive to false. */
  hints: Hint[];
  group: ToolGroup;
  purpose: string;
  /** Set when the tool is not always listed: when it is, and what to do without it. */
  availability?: string;
}

export const SCOPES: ReadonlyArray<{ id: Scope; grants: string }> = [
  { id: 'read', grants: 'All reads and read-only tools' },
  { id: 'write', grants: 'Creates, updates, archive and restore, upserts, signal triage and lists' },
  {
    id: 'web',
    grants: 'Outbound requests: fetch, analyze, search and run monitors. Tools that also store data need web and write',
  },
  { id: 'delete', grants: 'Hard deletes, which cannot be undone. Grant it deliberately' },
  { id: 'admin', grants: 'API keys, privacy erase and subject access' },
];

/** Suggested key presets from the product docs. */
export const SCOPE_PRESETS: ReadonlyArray<{ name: string; scopes: Scope[] }> = [
  { name: 'agent', scopes: ['read', 'write', 'web'] },
  { name: 'analyst', scopes: ['read'] },
  { name: 'operator', scopes: ['read', 'write', 'web', 'delete', 'admin'] },
];

export const HINTS: Record<Hint, { label: string; annotation: string; meaning: string }> = {
  readOnly: { label: 'Read-only', annotation: 'readOnlyHint', meaning: 'Changes nothing' },
  idempotent: { label: 'Idempotent', annotation: 'idempotentHint', meaning: 'Safe to repeat with the same input' },
  openWorld: { label: 'Open world', annotation: 'openWorldHint', meaning: 'Reaches the public web' },
  destructive: { label: 'Destructive', annotation: 'destructiveHint', meaning: 'Permanently removes data' },
};

// The product registers web_search only while a search provider is configured
// (src/modules/web/tools.ts). Customers cannot switch it on themselves.
const OWN_SEARCH = `Listed only while ${SITE.name}'s own search is switched on. Without it, agents use their own search.`;

export const TOOLS: readonly Tool[] = [
  // Records and search
  {
    name: 'find_records',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Records and search',
    purpose:
      'Search accounts, leads, contacts, competitors, opportunities, activities, research, lists or monitors by filters. Signals have their own tool.',
  },
  {
    name: 'get_record',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Records and search',
    purpose: 'Fetch any record by type and id, including signals, monitors, snapshot metadata, ICP profiles and lists.',
  },
  {
    name: 'get_dossier',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Records and search',
    purpose: 'Get a record with its related data (people, deals, signals, research, timeline) in one call.',
  },
  {
    name: 'update_record',
    scopes: ['write'],
    hints: [],
    group: 'Records and search',
    purpose:
      'Change fields on an account, lead, contact, competitor, activity, research note or list. Pass ifVersion to avoid overwriting a newer change.',
  },
  {
    name: 'archive_record',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Records and search',
    purpose: 'Archive a record so it drops out of results, or restore it with restore: true.',
  },
  {
    name: 'read_snapshot',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Records and search',
    purpose: 'Read more of a stored page snapshot, a slice of text at a time.',
  },

  // Sourcing
  {
    name: 'find_companies',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Sourcing',
    purpose:
      'Describe the companies you want, or use your ICP profile, and get new ones back with their websites. Leaves out the companies you already have, your competitors and directory sites.',
    availability: `Uses ${SITE.name}'s own search, so it is listed only while that is switched on. Without it, agents use their own search.`,
  },
  {
    name: 'lookup_domains',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Sourcing',
    purpose:
      'Check up to 100 domains at once and see which are already stored as accounts or competitors, so the agent skips companies you have.',
  },
  {
    name: 'web_search',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Sourcing',
    purpose: 'Search the web. Every search is kept as a snapshot so research can cite it.',
    availability: OWN_SEARCH,
  },
  {
    name: 'fetch_page',
    scopes: ['web'],
    hints: ['openWorld'],
    group: 'Sourcing',
    purpose: 'Fetch a URL and get clean markdown, wrapped as untrusted content, with metadata and a snapshot id.',
  },
  {
    name: 'analyze_company',
    scopes: ['web'],
    hints: ['openWorld', 'idempotent'],
    group: 'Sourcing',
    purpose:
      'Turn a company website into a profile: technologies, key pages, feeds, job board, hiring and incumbent competitors. Stores snapshots, not CRM records.',
  },
  {
    name: 'capture_company',
    scopes: ['web', 'write'],
    hints: ['openWorld'],
    group: 'Sourcing',
    purpose: 'Analyze a website, then store, enrich, ICP-score and optionally list the company, all in one call.',
  },
  {
    name: 'upsert_accounts',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Sourcing',
    purpose: 'Add up to 25 companies, matched by domain. Existing records only get their empty fields filled.',
  },
  {
    name: 'upsert_leads',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Sourcing',
    purpose:
      "Add up to 25 people, matched by email, LinkedIn URL or name and company. Leads link to their company's account by domain.",
  },
  {
    name: 'upsert_contacts',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Sourcing',
    purpose: 'Add up to 25 contacts with the same fill-only matching.',
  },
  {
    name: 'save_list',
    scopes: ['write'],
    hints: [],
    group: 'Sourcing',
    purpose: 'Create a list (a shortlist with its criteria), or update one by id.',
  },
  {
    name: 'update_list_members',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Sourcing',
    purpose: 'Add or remove list members, each with a reason and evidence.',
  },

  // Enrichment
  {
    name: 'enrich_from_website',
    scopes: ['web', 'write'],
    hints: ['openWorld'],
    group: 'Enrichment',
    purpose:
      "Run website analysis for an existing account, a competitor or a lead's company, and store it as an enrichment. ICP scores of accounts and leads are recomputed.",
  },
  {
    name: 'add_enrichment',
    scopes: ['write'],
    hints: [],
    group: 'Enrichment',
    purpose:
      'Attach data from the agent or a provider with sources, confidence and a merge policy: fill, prefer_confident, overwrite or skip.',
  },
  {
    name: 'find_emails',
    scopes: ['web', 'write'],
    hints: ['openWorld'],
    group: 'Enrichment',
    purpose:
      "Look up a person's work email from their name and company, or check one you have, and store it with its source and whether it was verified. Skips anyone marked do-not-contact or opted out.",
  },
  {
    name: 'save_icp_profile',
    scopes: ['write'],
    hints: [],
    group: 'Enrichment',
    purpose:
      'Create or update an ICP profile: industries, size, location, funding, hiring, technologies, keywords and personas.',
  },
  {
    name: 'evaluate_icp',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Enrichment',
    purpose: 'Score stored records or inline candidates against an ICP profile without saving, with the reason for each criterion.',
  },
  {
    name: 'save_page',
    scopes: ['write'],
    hints: [],
    group: 'Enrichment',
    purpose: 'Store page content the agent read with its own tools as a snapshot, so later research can cite it.',
  },

  // Monitoring and signals
  {
    name: 'save_monitor',
    scopes: ['web', 'write'],
    hints: ['openWorld', 'idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Create or update a page, feed, job-board, search or website monitor.',
  },
  {
    name: 'watch_accounts',
    scopes: ['web', 'write'],
    hints: ['openWorld', 'idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Set up a bundle of monitors (website, jobs, news, blog, pricing) for up to 10 accounts at a time.',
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
    purpose: 'Read the signal inbox, or the signals for one record or monitor, by status, type, strength and date.',
  },
  {
    name: 'record_signal',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Record something the agent noticed as a signal, with its source URL. A dedupe key prevents repeats.',
  },
  {
    name: 'update_signal',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Triage up to 50 signals at once: status, notes, type, strength or target.',
  },

  // Competitive research
  {
    name: 'upsert_competitors',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Competitive research',
    purpose:
      'Add up to 25 competitors by domain, with detection rules (detectAs) that spot them on prospect websites.',
  },
  {
    name: 'save_research',
    scopes: ['write'],
    hints: [],
    group: 'Competitive research',
    purpose: 'Create or update a research note or battlecard. Changed content becomes a new revision, with its sources.',
  },

  // CRM workflow
  {
    name: 'convert_lead',
    scopes: ['write'],
    hints: [],
    group: 'CRM workflow',
    purpose: 'Turn a lead into an account, a contact and, if you ask, an opportunity, in one transaction.',
  },
  {
    name: 'save_opportunity',
    scopes: ['write'],
    hints: [],
    group: 'CRM workflow',
    purpose:
      'Create an opportunity or update one by id. Stage rules set probability and forecast category and record stage history.',
  },
  {
    name: 'log_activity',
    scopes: ['write'],
    hints: [],
    group: 'CRM workflow',
    purpose: 'Log a call, email, meeting, note or task against accounts, contacts, leads or opportunities.',
  },
  {
    name: 'get_report',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'CRM workflow',
    purpose: 'Run a report: pipeline, lead_funnel, competitors, pipeline_changes or signal_digest.',
  },

  // Admin and privacy
  {
    name: 'delete_record',
    scopes: ['delete'],
    hints: ['destructive'],
    group: 'Admin and privacy',
    purpose: 'Permanently delete a record. Listed only for keys with the delete scope.',
  },
  {
    name: 'erase_person',
    scopes: ['admin'],
    hints: ['destructive'],
    group: 'Admin and privacy',
    purpose:
      'Erase a person: their leads and contacts, with the activities, signals and snapshots attached to them, and add them to the suppression list.',
  },
];

export const TOOL_GROUPS: ReadonlyArray<{ name: ToolGroup; id: string; blurb: string }> = [
  { name: 'Records and search', id: 'records-and-search', blurb: 'Find, read, change and archive anything stored.' },
  { name: 'Sourcing', id: 'sourcing', blurb: 'Find companies and people, skip the ones you have, keep shortlists.' },
  { name: 'Enrichment', id: 'enrichment', blurb: 'Add sourced data and score records against your ICP.' },
  { name: 'Monitoring and signals', id: 'monitoring-and-signals', blurb: 'Watch accounts on a schedule and triage what changes.' },
  { name: 'Competitive research', id: 'competitive-research', blurb: 'Track competitors and keep battlecards with sources.' },
  { name: 'CRM workflow', id: 'crm-workflow', blurb: 'Convert leads, move deals, log activities and run reports.' },
  { name: 'Admin and privacy', id: 'admin-and-privacy', blurb: 'Hard deletes and privacy erasure, for keys that hold the scope.' },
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
    description: 'Find, capture, score and shortlist new companies that match an ICP profile.',
    arguments: [
      { name: 'icpProfileId', description: 'ICP profile id; defaults to the primary profile' },
      { name: 'count', description: 'How many new companies to capture (1 to 50, default 10)' },
      { name: 'region', description: 'Region or country to focus on, for example DACH or US' },
    ],
  },
  {
    name: 'find_people_at_account',
    title: 'Find people at an account',
    description: 'Find the right people at an account for the ICP personas and store them as leads.',
    arguments: [
      { name: 'accountId', description: 'Account id', required: true },
      { name: 'personas', description: 'Roles to look for; defaults to the ICP personas' },
    ],
  },
  {
    name: 'account_deep_dive',
    title: 'Account deep dive',
    description: 'Research one company in depth and save a company profile note.',
    arguments: [
      { name: 'accountId', description: 'Account id, or give domain' },
      { name: 'domain', description: 'Company domain, or give accountId' },
    ],
  },
  {
    name: 'competitor_battlecard',
    title: 'Competitor battlecard',
    description: 'Build or refresh a battlecard for a competitor.',
    arguments: [
      { name: 'competitorId', description: 'Competitor id, or give domain' },
      { name: 'domain', description: 'Competitor domain, or give competitorId' },
    ],
  },
  {
    name: 'triage_signals',
    title: 'Triage signals',
    description: 'Work through new signals: decide, act and mark each one reviewed, actioned or dismissed.',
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

/** The anchor id of a tool's row in ToolTable: /tools/#capture_company */
export const toolAnchor = (name: string) => name;

/** Tools bucketed by their exact scope set, for "grouped by scope" displays. */
export function toolsByScopeSet(): Array<{ key: string; scopes: Scope[]; tools: Tool[] }> {
  const order = ['read', 'web', 'write', 'web+write', 'delete', 'admin'];
  const buckets = new Map<string, { key: string; scopes: Scope[]; tools: Tool[] }>();
  for (const t of TOOLS) {
    const key = [...t.scopes].sort((a, b) => (a === 'web' ? -1 : b === 'web' ? 1 : 0)).join('+');
    if (!buckets.has(key)) buckets.set(key, { key, scopes: key.split('+') as Scope[], tools: [] });
    buckets.get(key)!.tools.push(t);
  }
  return [...buckets.values()].sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
}

// Self-check at module load: the catalog must match the product exactly.
if (TOOLS.length !== 37) throw new Error(`[tools] expected 37 tools, found ${TOOLS.length}`);
if (BY_NAME.size !== TOOLS.length) throw new Error('[tools] duplicate tool name');
if (PROMPTS.length !== 5) throw new Error(`[tools] expected 5 prompts, found ${PROMPTS.length}`);
for (const t of TOOLS) {
  if (!TOOL_GROUPS.some((g) => g.name === t.group)) throw new Error(`[tools] ${t.name} has unknown group ${t.group}`);
}
