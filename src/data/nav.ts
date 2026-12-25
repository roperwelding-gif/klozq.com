// Every route on the site, with its menu label, group and parent hub. One
// list feeds the header menus, the footer columns, breadcrumbs, hub pages
// (spokesOf), RelatedLinks and the section headings of /llms.txt.
//
// Adding a page: add its entry here (path with the trailing slash), its SEO
// entry in src/data/seo/<group>.ts and the .astro file. validateSEO() fails
// the build when this list and the SEO map disagree.
import { SITE } from './site';
import type { IconName } from '../lib/icons';

export type NavGroup =
  | 'Product'
  | 'Features'
  | 'Integrations'
  | 'API reference'
  | 'Use cases'
  | 'Resources'
  | 'Company'
  | 'Legal'
  | 'Utility';

/** Display order of the groups (footer columns, llms.txt sections). */
export const NAV_GROUPS: readonly NavGroup[] = [
  'Product',
  'Features',
  'Integrations',
  'API reference',
  'Use cases',
  'Resources',
  'Company',
  'Legal',
];

export interface NavItem {
  /** Route with the trailing slash ('/' and '/404' are the exceptions). */
  path: string;
  /** Short name: menus, footer, breadcrumbs, RelatedLinks. */
  label: string;
  group: NavGroup;
  /** One accurate line under the label in the header menus. */
  blurb?: string;
  icon?: IconName;
  /** Parent hub for breadcrumbs and spokesOf(); omit for top-level pages. */
  parent?: string;
  /** Label inside a dropdown when it differs from `label` (hub entries). */
  menuLabel?: string;
  /** Shorter name for a plain link in the header (TOP_LINKS), where room is tight. */
  topLabel?: string;
}

export interface Crumb {
  name: string;
  path: string;
}

export const NAV: readonly NavItem[] = [
  // Product
  { path: '/', label: 'Home', group: 'Product', icon: 'home' },
  {
    path: '/how-it-works/',
    label: 'How it works',
    group: 'Product',
    blurb: `How your agent, ${SITE.name} and your CRM work together`,
    icon: 'loop',
  },
  {
    path: '/get-started/',
    label: 'Get started',
    group: 'Product',
    blurb: 'Connect your agent and find your first leads',
    icon: 'bolt',
  },
  {
    path: '/security/',
    label: 'Security',
    group: 'Product',
    blurb: 'What we store and who can reach it',
    icon: 'shield',
  },

  // Features
  {
    path: '/features/',
    label: 'Features',
    menuLabel: 'All features',
    group: 'Features',
    blurb: `Everything ${SITE.name} does`,
    icon: 'grid',
  },
  {
    path: '/features/live-web-intelligence/',
    label: 'Live web intelligence',
    group: 'Features',
    parent: '/features/',
    blurb: 'Websites and news, read when your agent asks',
    icon: 'pulse',
  },
  {
    path: '/features/lead-sourcing/',
    label: 'Lead sourcing',
    group: 'Features',
    parent: '/features/',
    blurb: "Find companies that aren't in your CRM yet",
    icon: 'target',
  },
  {
    path: '/features/web-scraping/',
    label: 'Web scraping and crawling',
    group: 'Features',
    parent: '/features/',
    blurb: 'Scrape one page or crawl a whole website',
    icon: 'globe',
  },
  {
    path: '/features/lead-enrichment/',
    label: 'Lead enrichment',
    group: 'Features',
    parent: '/features/',
    blurb: 'Company profiles, people, work emails and phone numbers',
    icon: 'layers',
  },
  {
    path: '/features/icp-scoring/',
    label: 'ICP scoring',
    group: 'Features',
    parent: '/features/',
    blurb: 'A fit score from 0 to 100, with the reasons',
    icon: 'check-circle',
  },
  {
    path: '/features/signal-monitoring/',
    label: 'Signal monitoring',
    group: 'Features',
    parent: '/features/',
    blurb: 'Watch websites, job boards and news for changes',
    icon: 'radar',
  },
  {
    path: '/features/signal-alerts/',
    label: 'Signal alerts',
    group: 'Features',
    parent: '/features/',
    blurb: 'New signals by email, by webhook or in your agent',
    icon: 'bell',
  },
  {
    path: '/features/competitive-intelligence/',
    label: 'Competitive intelligence',
    group: 'Features',
    parent: '/features/',
    blurb: 'Research your competitors and follow their changes',
    icon: 'compass',
  },

  // Integrations
  {
    path: '/integrations/',
    label: 'Integrations',
    menuLabel: 'All integrations',
    group: 'Integrations',
    blurb: 'Connect your agent and your CRM',
    icon: 'plug',
  },
  {
    path: '/integrations/crm/',
    label: 'Your CRM',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: 'Works with any CRM your agent can reach',
    icon: 'database',
  },
  {
    path: '/integrations/claude-code/',
    label: 'Claude Code',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: `Add ${SITE.name} with one command`,
    icon: 'terminal',
  },
  {
    path: '/integrations/claude-desktop/',
    label: 'claude.ai and Claude Desktop',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: `Add ${SITE.name} as a custom connector`,
    icon: 'window',
  },
  {
    path: '/integrations/chatgpt/',
    label: 'ChatGPT',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: `Add ${SITE.name} as a custom MCP server`,
    icon: 'agent',
  },
  {
    path: '/integrations/claude-api/',
    label: 'Claude API',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: 'Use the tools from your own code',
    icon: 'code',
  },
  {
    path: '/integrations/rest-api/',
    label: 'REST and OpenAPI',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: "For agents that don't use MCP",
    icon: 'braces',
  },
  {
    path: '/tools/',
    label: 'Tool reference',
    topLabel: 'Tools',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: 'All 31 tools and 17 prompts',
    icon: 'wrench',
  },

  // API reference. The six pages of endpoints are drawn from src/data/api/.
  {
    path: '/api/',
    label: 'API reference',
    group: 'API reference',
    blurb: 'Every REST endpoint, with fields and examples',
    icon: 'braces',
  },
  {
    path: '/api/requests/',
    label: 'Requests and pagination',
    group: 'API reference',
    parent: '/api/',
    blurb: 'Keys, lists, retries and versions',
    icon: 'key',
  },
  {
    path: '/api/errors/',
    label: 'Errors and rate limits',
    group: 'API reference',
    parent: '/api/',
    blurb: 'Every error code, and the limits',
    icon: 'alert',
  },
  {
    path: '/api/companies/',
    label: 'Company search API',
    group: 'API reference',
    parent: '/api/',
    blurb: 'Find companies and search the web',
    icon: 'search',
  },
  {
    path: '/api/scraping/',
    label: 'Scrape and crawl API',
    group: 'API reference',
    parent: '/api/',
    blurb: 'Read pages, crawl websites, keep page copies',
    icon: 'globe',
  },
  {
    path: '/api/enrichment/',
    label: 'Enrichment and scoring API',
    group: 'API reference',
    parent: '/api/',
    blurb: 'Company data, ICP profiles and scores',
    icon: 'target',
  },
  {
    path: '/api/people/',
    label: 'People and email API',
    group: 'API reference',
    parent: '/api/',
    blurb: 'People, work emails and phone numbers',
    icon: 'users',
  },
  {
    path: '/api/monitoring/',
    label: 'Monitoring API',
    group: 'API reference',
    parent: '/api/',
    blurb: 'Monitors, signals, webhooks and email alerts',
    icon: 'radar',
  },
  {
    path: '/api/account/',
    label: 'Keys, usage and tools API',
    group: 'API reference',
    parent: '/api/',
    blurb: 'API keys, daily limits and tool calls',
    icon: 'wrench',
  },

  // Use cases
  {
    path: '/use-cases/',
    label: 'Use cases',
    menuLabel: 'All use cases',
    group: 'Use cases',
    blurb: `Who ${SITE.name} is for`,
    icon: 'users',
  },
  {
    path: '/use-cases/founder-led-sales/',
    label: 'Founder-led sales',
    group: 'Use cases',
    parent: '/use-cases/',
    blurb: 'A weekly routine with prompts to copy',
    icon: 'user',
  },
  {
    path: '/use-cases/gtm-engineering/',
    label: 'GTM engineering',
    group: 'Use cases',
    parent: '/use-cases/',
    blurb: 'Web data as JSON for your own workflows',
    icon: 'workflow',
  },
  {
    path: '/use-cases/agencies/',
    label: 'Agencies',
    group: 'Use cases',
    parent: '/use-cases/',
    blurb: 'A separate workspace for each client',
    icon: 'briefcase',
  },

  // Resources
  {
    path: '/blog/',
    label: 'Blog',
    group: 'Resources',
    blurb: 'Guides to finding leads with AI agents',
    icon: 'book',
  },
  {
    path: '/blog/ai-leads-to-crm/',
    label: 'Adding leads to your CRM',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Avoid duplicates and overwritten fields',
    icon: 'file',
  },
  {
    path: '/blog/source-b2b-leads-with-claude/',
    label: 'Claude for lead generation',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'A step-by-step guide',
    icon: 'file',
  },
  {
    path: '/blog/buying-signals-to-monitor/',
    label: 'Buying signals to monitor',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Eight pages to watch, and what a change can mean',
    icon: 'file',
  },
  {
    path: '/blog/safe-web-access-for-ai-agents/',
    label: 'Safe web access for AI agents',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'SSRF, robots.txt and prompt injection, with a checklist',
    icon: 'file',
  },
  {
    path: '/blog/ideal-customer-profile-template/',
    label: 'Ideal customer profile template',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'A template an AI agent can check',
    icon: 'file',
  },
  {
    path: '/blog/lead-scoring-model/',
    label: 'Lead scoring model',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'A formula you can explain',
    icon: 'file',
  },
  {
    path: '/blog/find-lookalike-companies/',
    label: 'Lookalike companies',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Find more of your best customers',
    icon: 'file',
  },
  {
    path: '/blog/trade-show-exhibitor-list-leads/',
    label: 'Trade show exhibitor lists',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'From an exhibitor page to scored leads',
    icon: 'file',
  },
  {
    path: '/blog/what-company-websites-tell-you/',
    label: 'What company websites tell you',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'A study of 30 B2B software websites',
    icon: 'file',
  },
  {
    path: '/blog/find-out-what-software-a-company-uses/',
    label: 'What software a company uses',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Seven places to look',
    icon: 'file',
  },
  {
    path: '/blog/hiring-signals-for-sales/',
    label: 'Hiring signals for sales',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'How to read a job ad',
    icon: 'file',
  },
  {
    path: '/blog/sales-call-research-checklist/',
    label: 'Pre-call research checklist',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Prepare a call in 15 minutes',
    icon: 'file',
  },
  {
    path: '/blog/sales-battlecard-template/',
    label: 'Sales battlecard template',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'One page, with a source for every claim',
    icon: 'file',
  },
  {
    path: '/blog/verified-work-email/',
    label: 'Verified work emails',
    group: 'Resources',
    parent: '/blog/',
    blurb: "What verification can and can't show",
    icon: 'file',
  },
  {
    path: '/blog/b2b-cold-email-rules/',
    label: 'Is cold email legal?',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'The US, UK, Germany and Canada compared',
    icon: 'file',
  },
  {
    path: '/blog/is-web-scraping-legal-b2b-leads/',
    label: 'Is web scraping legal?',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Courts, regulators and nine working rules',
    icon: 'file',
  },
  {
    path: '/blog/requalify-old-crm-leads/',
    label: 'Requalifying old leads',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Find the "not now" that has changed',
    icon: 'file',
  },
  {
    path: '/blog/mcp-for-sales-teams/',
    label: 'MCP for sales teams',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Explained without jargon',
    icon: 'file',
  },
  {
    path: '/blog/test-ai-sales-agent/',
    label: 'Testing an AI sales agent',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Fifteen test cases before you trust it',
    icon: 'file',
  },
  {
    path: '/blog/web-scraping-for-lead-generation/',
    label: 'Web scraping for lead generation',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Which public lists to read, and how to get every row',
    icon: 'file',
  },
  {
    path: '/blog/signal-based-selling/',
    label: 'Signal-based selling',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Six plays, a way to rank signals and a weekly routine',
    icon: 'file',
  },
  {
    path: '/blog/build-your-own-ai-sdr/',
    label: 'Build your own AI SDR',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Nine jobs, and which ones to hand to an agent',
    icon: 'file',
  },
  {
    path: '/blog/connect-claude-to-your-crm/',
    label: 'Connect Claude to your CRM',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Six steps, notes on seven CRMs and test prompts',
    icon: 'file',
  },
  {
    path: '/blog/outbound-playbook/',
    label: 'Outbound playbook',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'A weekly loop with a gift in every email',
    icon: 'file',
  },
  {
    path: '/blog/sales-signal-webhooks/',
    label: 'Sales signal webhooks',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'New signals at your own server, with the signature check',
    icon: 'file',
  },
  {
    path: '/blog/sales-signal-alerts/',
    label: 'Sales signal alerts',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'An email when a company you watch changes',
    icon: 'file',
  },
  {
    path: '/blog/claude-code-mcp-events/',
    label: 'Claude Code MCP events',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Claude starts working when a company changes',
    icon: 'file',
  },
  {
    path: '/blog/chatgpt-mcp-events/',
    label: 'ChatGPT MCP events',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'A change at a company starts a job in ChatGPT',
    icon: 'file',
  },
  {
    path: '/faq/',
    label: 'FAQ',
    group: 'Resources',
    blurb: 'Answers to common questions',
    icon: 'help',
  },

  // Company
  {
    path: '/about/',
    label: 'About',
    group: 'Company',
    blurb: `Why we're building ${SITE.name}`,
    icon: 'info',
  },

  // Legal
  { path: '/privacy/', label: 'Privacy', group: 'Legal', blurb: 'What we collect, and how to have it deleted', icon: 'lock' },
  { path: '/terms/', label: 'Terms', group: 'Legal', blurb: 'Terms for this website, your account and credits', icon: 'file' },
  { path: '/bot/', label: 'Our web crawler', group: 'Legal', blurb: 'How to keep klozqBot off your website', icon: 'globe' },

  // Utility (noindex). The first two only send people on to the app. The header links to the app itself (Nav.astro).
  { path: '/sign-in/', label: 'Sign in', group: 'Utility' },
  { path: '/create-account/', label: 'Create an account', group: 'Utility' },
  // The landing page for ads (noindex). No menu and no page links to it: an ad does.
  { path: '/find-leads/', label: 'Find leads with your AI agent', group: 'Utility' },
  { path: '/404', label: 'Page not found', group: 'Utility' },
];

const BY_PATH = new Map(NAV.map((item) => [item.path, item]));

/** The nav entry for a route; throws so a typo fails the build loudly. */
export function navItem(path: string): NavItem {
  const item = BY_PATH.get(path);
  if (!item) {
    throw new Error(`[nav] no entry for "${path}" in src/data/nav.ts (paths end with "/")`);
  }
  return item;
}

export function hasNavItem(path: string): boolean {
  return BY_PATH.has(path);
}

/** Entries of one group, in list order. */
export function groupItems(group: NavGroup): NavItem[] {
  return NAV.filter((item) => item.group === group);
}

/** The pages under a hub, in list order: what a hub page should link to. */
export function spokesOf(hubPath: string): NavItem[] {
  navItem(hubPath);
  return NAV.filter((item) => item.parent === hubPath);
}

/**
 * The breadcrumb trail for a route, Home first and the page last:
 * crumbsFor('/features/lead-sourcing/') gives Home, Features, Lead sourcing.
 */
export function crumbsFor(path: string): Crumb[] {
  const trail: Crumb[] = [];
  let item: NavItem | undefined = navItem(path);
  while (item) {
    trail.unshift({ name: item.label, path: item.path });
    item = item.parent ? navItem(item.parent) : undefined;
  }
  if (path !== '/') trail.unshift({ name: navItem('/').label, path: '/' });
  return trail;
}

/** True when `path` is `href` or below it (for menu active states). */
export function isCurrent(path: string, href: string): boolean {
  if (href === '/') return path === '/';
  return path === href || path.startsWith(href);
}

// --- menus -----------------------------------------------------------------
// The header dropdowns and the mobile menu render from MENUS and TOP_LINKS;
// the footer renders from FOOTER_COLUMNS. Paths must exist in NAV above.

export interface MenuColumn {
  title: string;
  paths: string[];
}

export interface Menu {
  /** Used for element ids: menu-<id>. */
  id: string;
  label: string;
  /** The first fills the left side; a second and a third stack on the right. */
  columns: MenuColumn[];
  /** Hub linked at the foot of the panel ("All features"). */
  hub?: string;
}

export const MENUS: readonly Menu[] = [
  {
    id: 'product',
    label: 'Product',
    columns: [
      {
        title: 'Features',
        paths: [
          '/features/live-web-intelligence/',
          '/features/lead-sourcing/',
          '/features/web-scraping/',
          '/features/lead-enrichment/',
          '/features/icp-scoring/',
          '/features/signal-monitoring/',
          '/features/signal-alerts/',
          '/features/competitive-intelligence/',
        ],
      },
      { title: 'Platform', paths: ['/get-started/', '/how-it-works/', '/security/'] },
    ],
    hub: '/features/',
  },
  {
    id: 'integrations',
    label: 'Integrations',
    columns: [
      {
        title: 'Connect your agent',
        paths: [
          '/integrations/claude-code/',
          '/integrations/claude-desktop/',
          '/integrations/chatgpt/',
          '/integrations/claude-api/',
          '/integrations/rest-api/',
        ],
      },
      { title: 'Connect your CRM', paths: ['/integrations/crm/'] },
    ],
    hub: '/integrations/',
  },
  {
    id: 'use-cases',
    label: 'Use cases',
    columns: [
      {
        title: 'Use cases',
        paths: ['/use-cases/founder-led-sales/', '/use-cases/gtm-engineering/', '/use-cases/agencies/'],
      },
    ],
    hub: '/use-cases/',
  },
];

/** Plain links after the dropdowns. */
export const TOP_LINKS: readonly string[] = ['/tools/', '/blog/', '/faq/'];

export interface FooterColumn {
  title: string;
  links: Array<{ path: string; label?: string }>;
}

/**
 * The footer card's link columns, in the order it shows them. Keep them
 * short (six links at most): the header already lists the main pages.
 * Developers holds the references: the API, the tools and the REST guide.
 */
export const FOOTER_COLUMNS: readonly [FooterColumn, FooterColumn, FooterColumn, FooterColumn] = [
  {
    title: 'Product',
    links: [
      { path: '/features/', label: 'Features' },
      { path: '/how-it-works/' },
      { path: '/get-started/' },
      { path: '/integrations/', label: 'Integrations' },
      { path: '/use-cases/', label: 'Use cases' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { path: '/api/' },
      { path: '/tools/' },
      { path: '/integrations/rest-api/' },
    ],
  },
  {
    title: 'Company',
    links: [{ path: '/about/' }, { path: '/blog/' }, { path: '/faq/' }],
  },
  {
    title: 'Legal',
    links: [{ path: '/privacy/' }, { path: '/terms/' }, { path: '/security/' }, { path: '/bot/' }],
  },
];

/** Menu or footer label for a route: the hub's menuLabel, else its label. */
export function menuLabel(path: string): string {
  const item = navItem(path);
  return item.menuLabel ?? item.label;
}

// Fail fast on a typo in the menus.
for (const menu of MENUS) {
  for (const col of menu.columns) col.paths.forEach(navItem);
  if (menu.hub) navItem(menu.hub);
}
TOP_LINKS.forEach(navItem);
for (const col of FOOTER_COLUMNS) {
  for (const link of col.links) if (link.path.endsWith('/')) navItem(link.path);
}
