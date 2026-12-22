// SEO entries for the Use cases hub and its three pages.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const useCasesSEO: SEOMap = {
  '/use-cases/': {
    title: 'AI prospecting use cases for teams and agencies',
    description:
      'AI prospecting use cases for three setups: a founder selling between releases, a GTM engineer building workflows and an agency with many clients.',
    primaryKeyword: 'AI prospecting use cases',
    keywords: ['AI SDR alternative', 'agent prospecting workflows'],
    section: 'Use cases',
    linkText: 'Use cases',
    llms: 'who it is for and how the setup differs (tenants, stacks, keys, what starts the work) between founder-led sales, GTM engineering and agencies, plus when to look elsewhere',
    og: 'From one founder to many clients: who it is for.',
    updated: '2026-12-21',
  },
  '/use-cases/founder-led-sales/': {
    title: 'Founder-led sales with an AI agent and a real CRM',
    description:
      'Founder-led sales as a weekly routine: the prompts to paste into Claude, what runs on its own, and the judgment calls that always stay with you.',
    primaryKeyword: 'founder-led sales',
    keywords: ['founder prospecting', 'Claude for sales', 'lightweight CRM'],
    section: 'Founder-led sales',
    linkText: 'Founder-led sales',
    llms: 'a weekly routine for a founder with Claude: save the ICP once, source a batch on Monday, triage signals in ten minutes a day, settle the pipeline on Friday, with the prompts to paste and what stays a human decision',
    og: 'Sell between releases without losing the thread.',
    updated: '2026-12-21',
  },
  '/use-cases/gtm-engineering/': {
    title: 'GTM engineering with agents, MCP and your own data',
    description:
      'GTM engineering with agents: a status for every written item, idempotent retries, scoped keys, EventBridge events and monitors kept in version control.',
    primaryKeyword: 'GTM engineering',
    keywords: ['GTM engineer tools', 'EventBridge events', 'agent workflows'],
    section: 'GTM engineering',
    linkText: 'GTM engineering',
    llms: 'building agent workflows on a self-hosted API: MCP, REST tools and OpenAPI over the same operations, a status for every written item, Idempotency-Key, one scoped key per agent, thin EventBridge events for your own rules, monitors applied from version control, and separate CDK stages for dev and prod',
    og: 'Agent workflows on infrastructure you own.',
    updated: '2026-12-21',
  },
  '/use-cases/agencies/': {
    title: 'Lead generation for agencies: one tenant per client',
    description: `Lead generation for agencies on one ${N} install: a tenant and keys per client, evidence on every lead, and a clean way to offboard a client.`,
    primaryKeyword: 'lead generation for agencies',
    keywords: ['multi-client prospecting', 'tenant per client', 'agency CRM'],
    section: 'Agencies',
    linkText: 'Agencies',
    llms: 'prospecting for several clients on one install: one tenant per client, keys per client and per agent, shortlists that keep a reason and evidence for each company, offboarding steps, and what to tell clients up front (no roles inside a tenant yet, no email finding, one AWS bill)',
    og: 'Every client in its own tenant.',
    updated: '2026-12-21',
  },
};
