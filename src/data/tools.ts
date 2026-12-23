// The MCP tool surface: the 40 tools and 5 prompts of the product, as planned
// in its docs/BUILD-PLAN.md. There are no tools that store companies or people:
// results go to the agent, and the agent puts them in its user's CRM. Names, scopes and hints are
// exact; purposes are rewritten in plain language. ToolChip, ToolTable and
// the home page read this file. When the product's tool list changes, change
// it here and nowhere else. Which of them are not finished yet is a separate
// list, in src/data/status.ts.
import { SITE } from './site';

export type Scope = 'read' | 'write' | 'web' | 'admin';
export type Hint = 'readOnly' | 'idempotent' | 'openWorld';
export type ToolGroup =
  | 'Finding leads'
  | 'Scraping and crawling'
  | 'Enrichment and scoring'
  | 'People and contact details'
  | 'Monitoring and signals'
  | 'Your account';

export interface Tool {
  name: string;
  /** Every scope listed is required to see and call the tool. Empty: any key can. */
  scopes: Scope[];
  /** MCP annotations. */
  hints: Hint[];
  group: ToolGroup;
  purpose: string;
}

export const SCOPES: ReadonlyArray<{ id: Scope; grants: string }> = [
  { id: 'read', grants: 'Read your ideal customer profiles (ICP), monitors, signals, crawls and page copies, and score companies' },
  { id: 'write', grants: 'Change ICP profiles and monitors, and mark signals as handled' },
  {
    id: 'web',
    grants: 'Search, scrape and crawl the web, analyze websites, and look up companies, people, emails and phone numbers. Setting up or running a monitor needs web and write',
  },
  { id: 'admin', grants: 'Make and revoke API keys over REST. No tool needs it' },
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

export const TOOLS: readonly Tool[] = [
  // Finding leads
  {
    name: 'find_companies',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose:
      'Finds companies that fit a description or your ICP profile, skips the domains you exclude, and returns their name, website, description and source.',
  },
  {
    name: 'web_search',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose: 'Searches the web and returns the title, the link and a short text for each result.',
  },
  {
    name: 'ask_web',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose: 'Answers one question from the web in a few sentences, with links to the pages the answer comes from.',
  },
  {
    name: 'find_lookalikes',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose: 'Finds companies like one you know, such as your best customer. It can keep to the same country and size, and skips the domains you exclude.',
  },
  {
    name: 'find_local_businesses',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose:
      'Lists businesses on Google Maps by category and place, with phone number, website, address, rating and number of reviews. It can also list only the ones without a website.',
  },
  {
    name: 'find_companies_by_tech',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose: 'Lists companies whose website uses a technology, such as Shopify or a competitor, with the date it was last seen there.',
  },
  {
    name: 'find_hiring_companies',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose: 'Finds companies with a job ad for a role on Google Jobs, with the number of openings and links to the ads. It takes about a minute.',
  },
  {
    name: 'research_leads',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose:
      'Researches a list of up to 50 companies with columns you choose, such as the number of trucks, and gives the sources for each one. It takes a few minutes.',
  },
  {
    name: 'find_companies_by_signal',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose: "Finds up to 50 companies that fit a description and are hiring or just raised money, with their size, place and what was noticed.",
  },
  {
    name: 'research_custom',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Finding leads',
    purpose: "Researches one question on the web and returns the answer in a form you describe as a JSON Schema.",
  },

  // Scraping and crawling
  {
    name: 'fetch_page',
    scopes: ['web'],
    hints: ['openWorld'],
    group: 'Scraping and crawling',
    purpose: 'Reads a web page, feed or text file without a browser and returns it as markdown.',
  },
  {
    name: 'scrape_page',
    scopes: ['web'],
    hints: ['openWorld'],
    group: 'Scraping and crawling',
    purpose:
      'Opens a page in a real browser and returns text, links, images, contact details, a screenshot or your own fields. It can click, type and scroll before it reads the page. It also reads PDF and Office files.',
  },
  {
    name: 'map_site',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Scraping and crawling',
    purpose: "Returns the addresses and titles of a website's pages, or only of the ones that match a word.",
  },
  {
    name: 'crawl_site',
    scopes: ['web'],
    hints: ['openWorld'],
    group: 'Scraping and crawling',
    purpose:
      'Reads a whole website, a section or a list of pages in the background and returns the ID of the crawl. It can also stop a crawl.',
  },
  {
    name: 'get_crawl',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Scraping and crawling',
    purpose: 'Returns the status of a crawl, the pages it has read, and the ones that failed or that robots.txt rules out.',
  },
  {
    name: 'read_snapshot',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Scraping and crawling',
    purpose: "Returns the next part of a long page, or a page from a crawl, using the copy that's kept for 30 days.",
  },
  {
    name: 'check_image',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Scraping and crawling',
    purpose: "Says whether an image, such as a profile photo, looks real or like one a machine made or changed.",
  },

  // Enrichment and scoring
  {
    name: 'analyze_company',
    scopes: ['web'],
    hints: ['openWorld', 'idempotent'],
    group: 'Enrichment and scoring',
    purpose:
      "Reads a company's website and returns a profile with contact details, technologies, key pages, open roles and any of your competitors it already uses.",
  },
  {
    name: 'enrich_company',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Enrichment and scoring',
    purpose: 'Looks up the number of employees, industry, revenue and funding of up to 25 companies, so the fit score can use them.',
  },
  {
    name: 'get_search_traffic',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Enrichment and scoring',
    purpose: 'Estimates how many visits a company gets from Google each month, and what it spends on Google ads.',
  },
  {
    name: 'get_icp_profile',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Enrichment and scoring',
    purpose: 'Returns an ICP profile with its criteria, weights, tiers and competitors.',
  },
  {
    name: 'save_icp_profile',
    scopes: ['write'],
    hints: [],
    group: 'Enrichment and scoring',
    purpose: 'Creates or changes an ICP profile, with criteria such as industry, size, location and roles, and returns the saved profile.',
  },
  {
    name: 'evaluate_icp',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Enrichment and scoring',
    purpose: 'Compares up to 25 companies and people with an ICP profile and returns a score from 0 to 100, a tier and the reasons.',
  },
  {
    name: 'get_search_keywords',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Enrichment and scoring',
    purpose: "Lists the keywords a website is found with on Google, with searches a month, rank and cost per click.",
  },
  {
    name: 'compare_search_keywords',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Enrichment and scoring',
    purpose: "Returns the keywords that 2 to 5 websites all rank for, and can leave out the ones your own website ranks for.",
  },
  {
    name: 'find_linkedin_page',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Enrichment and scoring',
    purpose: "Finds the link to the LinkedIn page of up to 25 companies by their domain.",
  },
  {
    name: 'read_linkedin_company',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'Enrichment and scoring',
    purpose: "Returns what the LinkedIn page of a company says: what it does, its size, where it is and its followers. A data provider reads the page.",
  },

  // People and contact details
  {
    name: 'find_people',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'People and contact details',
    purpose: 
      'Finds people by job title at companies you name, up to three per company, or up to 25 people who fit a description. It adds a link to their LinkedIn profile when known.',
  },
  {
    name: 'find_emails',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'People and contact details',
    purpose: 'Looks up work emails for up to 25 people, or checks emails you have, and returns each one marked as verified or not.',
  },
  {
    name: 'find_phones',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'People and contact details',
    purpose: 'Looks up phone numbers for up to 10 people in the United States. It needs the LinkedIn link that find_people returns.',
  },
  {
    name: 'enrich_contact',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'People and contact details',
    purpose: "Looks up the work email, the mobile number or both for up to 10 people, by the link to their LinkedIn profile or by an email you have.",
  },
  {
    name: 'read_linkedin_profile',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'People and contact details',
    purpose: "Returns the public part of the LinkedIn profile of a person: headline, jobs and skills. A data provider reads the profile.",
  },
  {
    name: 'read_linkedin_posts',
    scopes: ['web'],
    hints: ['readOnly', 'openWorld'],
    group: 'People and contact details',
    purpose: "Returns up to 20 of the latest LinkedIn posts of a company or a person, with their text and reactions. A data provider reads them.",
  },

  // Monitoring and signals
  {
    name: 'save_monitor',
    scopes: ['web', 'write'],
    hints: ['openWorld', 'idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Creates, changes, pauses or removes a monitor for a page, feed, job board, web search or website, and returns the monitor.',
  },
  {
    name: 'watch_companies',
    scopes: ['web', 'write'],
    hints: ['openWorld', 'idempotent'],
    group: 'Monitoring and signals',
    purpose:
      'Sets up website, job, news, blog and pricing monitors for up to 10 companies, and returns what it created and what it skipped.',
  },
  {
    name: 'list_monitors',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Monitoring and signals',
    purpose: 'Returns your monitors with their schedule and how the last run went.',
  },
  {
    name: 'run_monitor',
    scopes: ['web', 'write'],
    hints: ['openWorld'],
    group: 'Monitoring and signals',
    purpose: 'Runs a monitor right away and returns its status and any new signals.',
  },
  {
    name: 'list_signals',
    scopes: ['read'],
    hints: ['readOnly'],
    group: 'Monitoring and signals',
    purpose: 'Returns the signals from your monitors, newest first, with filters for company, monitor, type, status, strength and date.',
  },
  {
    name: 'update_signal',
    scopes: ['write'],
    hints: ['idempotent'],
    group: 'Monitoring and signals',
    purpose: 'Marks up to 50 signals as reviewed, actioned or dismissed, with an optional note, and returns a result for each one.',
  },

  // Your account
  {
    name: 'get_usage',
    scopes: [],
    hints: ['readOnly'],
    group: 'Your account',
    purpose: "Shows what you've used of each daily limit today, and what's left.",
  },
];

// The product lists a tool only while the provider behind it is configured
// (docs/DESIGN.md section 9 there). Customers cannot switch one on themselves.
export const TOOL_GROUPS: ReadonlyArray<{ name: ToolGroup; id: string; blurb: string }> = [
  {
    name: 'Finding leads',
    id: 'finding-leads',
    blurb: `Find new companies. ${SITE.name} lists a tool only while its data source is switched on. Without find_companies and web_search, your agent uses its own search.`,
  },
  { name: 'Scraping and crawling', id: 'scraping-and-crawling', blurb: 'Read one page or a whole website.' },
  { name: 'Enrichment and scoring', id: 'enrichment-and-scoring', blurb: 'Get company profiles, size, revenue, funding, search traffic, keywords and fit scores.' },
  { name: 'People and contact details', id: 'people', blurb: 'Find the right people, and how to reach them.' },
  { name: 'Monitoring and signals', id: 'monitoring-and-signals', blurb: 'Watch companies and read what changed.' },
  { name: 'Your account', id: 'account', blurb: 'Every API key can use this tool.' },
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
    description: 'Finds new companies that fit your ICP profile, leaves out the ones in your CRM, scores the rest and offers to add the best.',
    arguments: [
      { name: 'icpProfileId', description: 'ID of an ICP profile. The default is your primary profile.' },
      { name: 'count', description: 'How many companies to find, from 1 to 50. The default is 10.' },
      { name: 'region', description: 'A region or country, for example DACH or US.' },
    ],
  },
  {
    name: 'find_people_at_company',
    title: 'Find people at a company',
    description: 'Finds the people at a company who have the roles you sell to, with their work emails and where each name comes from.',
    arguments: [
      { name: 'domain', description: "The company's domain.", required: true },
      { name: 'personas', description: 'The roles to look for. The default is the roles in your ICP profile.' },
    ],
  },
  {
    name: 'company_deep_dive',
    title: 'Company deep dive',
    description: 'Researches a company before a call and sums up what it does, its people, open roles, news and recent changes.',
    arguments: [{ name: 'domain', description: "The company's domain.", required: true }],
  },
  {
    name: 'competitor_battlecard',
    title: 'Competitor battlecard',
    description: "Builds a battlecard from a competitor's own pages, with its positioning, pricing, recent changes and a source for each point.",
    arguments: [{ name: 'domain', description: "The competitor's domain.", required: true }],
  },
  {
    name: 'triage_signals',
    title: 'Triage signals',
    description: 'Goes through new signals, asks which ones to add to your CRM and marks each signal as handled.',
    arguments: [{ name: 'since', description: 'Only signals found since this date or time. The default is all new signals.' }],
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

// Self-check at module load: the catalog must match the product exactly.
if (TOOLS.length !== 40) throw new Error(`[tools] expected 40 tools, found ${TOOLS.length}`);
if (BY_NAME.size !== TOOLS.length) throw new Error('[tools] duplicate tool name');
if (PROMPTS.length !== 5) throw new Error(`[tools] expected 5 prompts, found ${PROMPTS.length}`);
for (const t of TOOLS) {
  if (!TOOL_GROUPS.some((g) => g.name === t.group)) throw new Error(`[tools] ${t.name} has unknown group ${t.group}`);
}
