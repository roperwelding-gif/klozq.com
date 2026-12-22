// SEO entries for the Use cases hub and its three pages.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import type { SEOMap } from './types';

export const useCasesSEO: SEOMap = {
  '/use-cases/': {
    title: 'AI prospecting use cases for teams and agencies',
    description:
      'AI prospecting use cases for three setups: a founder selling between releases, a GTM engineer building workflows and an agency with many clients.',
    primaryKeyword: 'AI prospecting use cases',
    keywords: ['AI SDR alternative', 'agent prospecting workflows'],
    section: 'Use cases',
    linkText: 'Use cases',
    llms: 'who it is for and how the setup differs (tenants, keys, how it connects, what starts the work) between founder-led sales, GTM engineering and agencies, plus when to look elsewhere',
    og: 'From one founder to many clients: who it is for.',
    updated: '2026-12-22',
  },
  '/use-cases/founder-led-sales/': {
    title: 'Founder-led sales with an AI agent and your own CRM',
    description:
      'Founder-led sales as a weekly routine: the prompts to paste into Claude, what runs on its own, and the judgment calls that always stay with you.',
    primaryKeyword: 'founder-led sales',
    keywords: ['founder prospecting', 'Claude for sales', 'AI prospecting for founders'],
    section: 'Founder-led sales',
    linkText: 'Founder-led sales',
    llms: 'a weekly routine for a founder with Claude: save the ICP once, source a batch on Monday without the companies already in the CRM, triage signals in ten minutes a day, tidy up the CRM on Friday, with the prompts to paste, what stays a human decision, and how to connect with one command',
    og: 'Sell between releases without losing the thread.',
    updated: '2026-12-22',
  },
  '/use-cases/gtm-engineering/': {
    title: 'GTM engineering with agents over MCP and REST',
    description: 'GTM engineering with agents on a hosted API: search, scraping, crawling and enrichment as clean JSON, with scoped keys and signals your jobs can poll.',
    primaryKeyword: 'GTM engineering',
    keywords: ['GTM engineer tools', 'agent workflows', 'web data API for sales'],
    section: 'GTM engineering',
    linkText: 'GTM engineering',
    llms: 'building agent workflows on the hosted API: MCP, REST tools and OpenAPI over the same operations, web data as JSON with a source, crawls that run in the background, one scoped key per agent, polling list_signals from your own scheduler (no webhooks yet), monitors applied from version control, writing to the CRM from your own code or through the agent, and a separate key or tenant for tests',
    og: 'Web data your agents and jobs can build on.',
    updated: '2026-12-22',
  },
  '/use-cases/agencies/': {
    title: 'Lead generation for agencies: one tenant per client',
    description: 'Lead generation for agencies with a tenant and keys for every client: their own ICP, monitors and signals, and results that go straight into their CRM.',
    primaryKeyword: 'lead generation for agencies',
    keywords: ['multi-client prospecting', 'tenant per client', 'agency prospecting with Claude'],
    section: 'Agencies',
    linkText: 'Agencies',
    llms: 'prospecting for several clients on the hosted service: one tenant per client (set up for you during early access) with its own ICP profile, monitors and keys; an agent per client, connected to that client CRM, so nothing mixes; what to tell clients up front (their leads are not stored in the service, email lookups go through a provider, no client login); and what to do when a client leaves',
    og: 'Every client in its own tenant.',
    updated: '2026-12-22',
  },
};
