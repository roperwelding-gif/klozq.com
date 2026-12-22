// Every route on the site, with its menu label, group and parent hub. One
// list feeds the header menus, the footer columns, breadcrumbs, hub pages
// (spokesOf), RelatedLinks cards and the section headings of /llms.txt.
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
  'Use cases',
  'Resources',
  'Company',
  'Legal',
];

export interface NavItem {
  /** Route with the trailing slash ('/' and '/404' are the exceptions). */
  path: string;
  /** Short name: menus, footer, breadcrumbs, RelatedLinks card titles. */
  label: string;
  group: NavGroup;
  /** One accurate line under the label in menus and RelatedLinks cards. */
  blurb?: string;
  icon?: IconName;
  /** Parent hub for breadcrumbs and spokesOf(); omit for top-level pages. */
  parent?: string;
  /** Label inside a dropdown when it differs from `label` (hub entries). */
  menuLabel?: string;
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
    blurb: 'Your agent, the web and your CRM, step by step',
    icon: 'loop',
  },
  {
    path: '/get-started/',
    label: 'Get started',
    group: 'Product',
    blurb: 'From your API key to the first scored lead',
    icon: 'bolt',
  },
  {
    path: '/security/',
    label: 'Security',
    group: 'Product',
    blurb: 'Tenant isolation, scoped keys and safe web fetching',
    icon: 'shield',
  },

  // Features
  {
    path: '/features/',
    label: 'Features',
    menuLabel: 'All features',
    group: 'Features',
    blurb: `Every job ${SITE.name} does for your agent`,
    icon: 'grid',
  },
  // Not a job: what the five jobs below are built on. The hub presents it that way.
  {
    path: '/features/live-web-intelligence/',
    label: 'Live web intelligence',
    group: 'Features',
    parent: '/features/',
    blurb: 'What the web says now, with the link and the date',
    icon: 'pulse',
  },
  {
    path: '/features/lead-sourcing/',
    label: 'Lead sourcing',
    group: 'Features',
    parent: '/features/',
    blurb: 'New companies only, without the ones in your CRM',
    icon: 'target',
  },
  {
    path: '/features/web-scraping/',
    label: 'Web scraping and crawling',
    group: 'Features',
    parent: '/features/',
    blurb: 'One page or a whole website, JavaScript included',
    icon: 'globe',
  },
  {
    path: '/features/lead-enrichment/',
    label: 'Lead enrichment',
    group: 'Features',
    parent: '/features/',
    blurb: 'Company profiles, work emails and a score with reasons',
    icon: 'layers',
  },
  {
    path: '/features/signal-monitoring/',
    label: 'Signal monitoring',
    group: 'Features',
    parent: '/features/',
    blurb: 'Monitors that run on a schedule and raise signals',
    icon: 'radar',
  },
  {
    path: '/features/competitive-intelligence/',
    label: 'Competitive intelligence',
    group: 'Features',
    parent: '/features/',
    blurb: 'Who your prospects use, and what your rivals change',
    icon: 'compass',
  },

  // Integrations
  {
    path: '/integrations/',
    label: 'Integrations',
    menuLabel: 'All integrations',
    group: 'Integrations',
    blurb: 'Connect any agent over MCP or REST, and any CRM',
    icon: 'plug',
  },
  {
    path: '/integrations/crm/',
    label: 'Your CRM',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: 'Any CRM your agent can reach, with nothing to sync',
    icon: 'database',
  },
  {
    path: '/integrations/claude-code/',
    label: 'Claude Code',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: 'One command, then the prompts appear as slash commands',
    icon: 'terminal',
  },
  {
    path: '/integrations/claude-desktop/',
    label: 'claude.ai and Claude Desktop',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: 'A custom connector with your API key in a header',
    icon: 'window',
  },
  {
    path: '/integrations/claude-api/',
    label: 'Claude API',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: 'The Messages API MCP connector, from your own code',
    icon: 'code',
  },
  {
    path: '/integrations/rest-api/',
    label: 'REST and OpenAPI',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: 'REST tools and OpenAPI documents for any framework',
    icon: 'braces',
  },
  {
    path: '/tools/',
    label: 'Tool reference',
    group: 'Integrations',
    parent: '/integrations/',
    blurb: '19 MCP tools and 5 prompts, grouped by job',
    icon: 'wrench',
  },

  // Use cases
  {
    path: '/use-cases/',
    label: 'Use cases',
    menuLabel: 'All use cases',
    group: 'Use cases',
    blurb: 'Three setups, from one founder to many clients',
    icon: 'users',
  },
  {
    path: '/use-cases/founder-led-sales/',
    label: 'Founder-led sales',
    group: 'Use cases',
    parent: '/use-cases/',
    blurb: 'Prospect between product work without losing context',
    icon: 'user',
  },
  {
    path: '/use-cases/gtm-engineering/',
    label: 'GTM engineering',
    group: 'Use cases',
    parent: '/use-cases/',
    blurb: 'Web data as clean JSON, for agents and your own code',
    icon: 'workflow',
  },
  {
    path: '/use-cases/agencies/',
    label: 'Agencies',
    group: 'Use cases',
    parent: '/use-cases/',
    blurb: 'One tenant per client, one key per agent',
    icon: 'briefcase',
  },

  // Resources
  {
    path: '/blog/',
    label: 'Blog',
    group: 'Resources',
    blurb: 'Guides and patterns for agent-led prospecting',
    icon: 'book',
  },
  {
    path: '/blog/ai-leads-to-crm/',
    label: 'How to push AI-sourced leads into your CRM cleanly',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'No duplicates, no overwritten fields, a source on every lead',
    icon: 'file',
  },
  {
    path: '/blog/source-b2b-leads-with-claude/',
    label: 'How to source B2B leads with Claude and MCP',
    group: 'Resources',
    parent: '/blog/',
    blurb: 'A step-by-step sourcing loop that keeps its evidence',
    icon: 'file',
  },
  {
    path: '/blog/buying-signals-to-monitor/',
    label: "Buying signals worth monitoring on a prospect's website",
    group: 'Resources',
    parent: '/blog/',
    blurb: 'Eight pages to watch, and what a change on each can mean',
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
    path: '/faq/',
    label: 'FAQ',
    group: 'Resources',
    blurb: 'Hosting, agents, data and status, answered',
    icon: 'help',
  },

  // Company
  {
    path: '/about/',
    label: 'About',
    group: 'Company',
    blurb: `Why ${SITE.name} exists and how it is built`,
    icon: 'info',
  },
  {
    path: '/early-access/',
    label: 'Early access',
    group: 'Company',
    blurb: 'Request a spot in the early release',
    icon: 'key',
  },

  // Legal
  { path: '/privacy/', label: 'Privacy', group: 'Legal', blurb: 'What this website collects, and who can reach your data', icon: 'lock' },
  { path: '/terms/', label: 'Terms', group: 'Legal', blurb: 'Terms for this website and early access', icon: 'file' },
  { path: '/bot/', label: 'Our web crawler', group: 'Legal', blurb: 'Who klozqBot is, and how to keep it off a site', icon: 'globe' },

  // Utility (noindex, never linked from menus)
  { path: '/thanks/', label: 'Thanks', group: 'Utility' },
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
          '/features/signal-monitoring/',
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
          '/integrations/claude-api/',
          '/integrations/rest-api/',
        ],
      },
      { title: 'Connect your CRM', paths: ['/integrations/crm/'] },
      { title: 'Reference', paths: ['/tools/'] },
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
export const TOP_LINKS: readonly string[] = ['/blog/', '/faq/'];

export interface FooterColumn {
  title: string;
  links: Array<{ path: string; label?: string }>;
}

/**
 * The footer card's link columns, in the order it shows them: Footer.astro
 * places the early access pill between the second and the third. Keep them
 * short (six links at most): the header already lists every page.
 */
export const FOOTER_COLUMNS: readonly [FooterColumn, FooterColumn, FooterColumn] = [
  {
    title: 'Product',
    links: [
      { path: '/features/', label: 'Features' },
      { path: '/how-it-works/' },
      { path: '/get-started/' },
      { path: '/integrations/', label: 'Integrations' },
      { path: '/tools/' },
      { path: '/use-cases/', label: 'Use cases' },
    ],
  },
  {
    title: 'Company',
    links: [
      { path: '/about/' },
      { path: '/blog/' },
      { path: '/faq/' },
      { path: '/early-access/' },
      { path: '/llms.txt', label: 'llms.txt' },
    ],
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
