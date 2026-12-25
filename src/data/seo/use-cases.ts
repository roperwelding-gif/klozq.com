// SEO entries for the Use cases hub and its three pages.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const useCasesSEO: SEOMap = {
  '/use-cases/': {
    title: 'AI prospecting use cases for founders and agencies',
    description: `Three AI prospecting use cases for founders, GTM engineers and agencies. See how each one is set up, what starts the work and what ${N} doesn't offer.`,
    primaryKeyword: 'AI prospecting',
    keywords: ['AI prospecting use cases', 'AI for sales prospecting', 'AI SDR alternative', 'agent prospecting workflows'],
    section: 'Use cases',
    linkText: 'Use cases',
    llms: `an overview of the pages on founder-led sales, GTM engineering and agencies. It shows how the three differ in workspaces, API keys and what starts the work, and lists what ${N} doesn't offer`,
    og: 'AI prospecting use cases',
    updated: '2026-12-25',
  },
  '/use-cases/founder-led-sales/': {
    title: 'Founder-led sales with an AI agent and your own CRM',
    description: 'A weekly routine for founder-led sales with Claude or another AI agent. Copy the prompts to find companies, check signals and update your CRM.',
    primaryKeyword: 'founder-led sales',
    keywords: ['founder prospecting', 'Claude for sales', 'AI prospecting for founders'],
    section: 'Founder-led sales',
    linkText: 'Founder-led sales',
    llms: 'a weekly routine for founders who do their own sales, with a prompt to copy for each step: save the ideal customer profile, find ten companies on Monday, check what changed every day, find the right person on Wednesday and update the CRM on Friday. It also says what the founder still does',
    og: 'Founder-led sales with an AI agent',
    published: '2026-12-21',
    updated: '2026-12-24',
  },
  '/use-cases/gtm-engineering/': {
    title: 'GTM engineering tools for web data, over MCP or REST',
    description: 'GTM engineering tools over one API. Find and score companies and crawl websites, then copy scripts that add leads to your CRM and get signals by webhook.',
    primaryKeyword: 'GTM engineering tools',
    keywords: ['GTM engineering', 'GTM engineer tools', 'agent workflows', 'web data API for sales'],
    section: 'GTM engineering',
    linkText: 'GTM engineering',
    llms: 'how to build your own workflows on the API: the main REST calls, a script that takes companies from a search into a CRM, crawling a website in the background, a webhook that adds new signals to a CRM as they are found, monitors kept in version control, and keys and workspaces for tests',
    og: 'GTM engineering tools for web data',
    published: '2026-12-21',
    updated: '2026-12-24',
  },
  '/use-cases/agencies/': {
    title: 'Lead generation tools for agencies with many clients',
    description: "Lead generation tools for agencies. Every client gets a separate workspace with its own profile, monitors and API keys, and leads go to that client's CRM.",
    primaryKeyword: 'lead generation tools for agencies',
    keywords: ['lead generation for agencies', 'lead generation software for agencies', 'multi-client prospecting', 'workspace per client', 'agency prospecting with Claude'],
    section: 'Agencies',
    linkText: 'Agencies',
    llms: "how an agency works for several clients: a separate workspace for each one, adding a client in four steps, which API key each agent and person gets, an example of a weekly report, what to do when a client leaves and what to tell clients about their data",
    og: 'Lead generation tools for agencies',
    published: '2026-12-21',
    updated: '2026-12-23',
  },
};
