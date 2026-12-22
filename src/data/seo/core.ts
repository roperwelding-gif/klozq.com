// SEO entries for home, how it works and get started. Keys are routes with the trailing slash
// ('/' and '/404' excepted). Titles are written WITHOUT the " · {SITE.name}"
// suffix: the build adds it to titles that do not name the product. The rules
// for every field are in types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const coreSEO: SEOMap = {
  '/': {
    title: 'Lead intelligence for AI agents, with a built-in CRM',
    description:
      'Lead intelligence for AI agents: safe web access, sourced records, monitoring and a built-in CRM. It works over MCP or REST, with an API key.',
    primaryKeyword: 'lead intelligence for AI agents',
    keywords: ['lead intelligence API', 'MCP server for sales', 'AI agent CRM', 'CRM API for AI agents'],
    section: 'Lead intelligence API',
    linkText: 'Home',
    llms: `what ${N} is: a lead-intelligence API with a built-in CRM for AI agents; the five jobs it does, how agents connect with an API key, and the security model`,
    og: 'Lead intelligence for AI agents',
    updated: '2026-12-21',
  },
  '/how-it-works/': {
    title: `How ${N} works: the agent loop and the data model`,
    description: `How ${N} works, end to end: the loop your agent runs, the path of one request, where sources are kept, fill-only writes and monitoring without an agent.`,
    primaryKeyword: `how ${N} works`,
    keywords: ['agent tool loop', 'MCP architecture', 'data provenance', 'fill-only upserts'],
    section: 'How it works',
    linkText: 'How it works',
    llms: 'who does what (the agent reasons; the server fetches, stores, scores and watches, with no LLM calls), the eight-step tool loop, the request path through API Gateway and one Lambda, the data model (sources, enrichment history, change log, events), a worked example of fill-only writes with per-item results, scheduled monitoring, how web text is cleaned and wrapped as untrusted, and the limits',
    og: `The agent reasons. ${N} fetches, stores and watches.`,
    updated: '2026-12-21',
  },
  '/get-started/': {
    title: `Get started with ${N}: from API key to first lead`,
    description: `Get started with ${N}: connect Claude Code or your own agent with an API key, describe your ideal customer, then score and save the first companies.`,
    primaryKeyword: `get started with ${N}`,
    keywords: ['MCP server setup', 'sales agent quickstart', 'ICP scoring', 'API key scopes'],
    section: 'Get started',
    linkText: 'Get started',
    llms: 'the first session, step by step: the API key and the MCP address you get with early access, connecting Claude Code or a REST client, saving an ICP profile, scoring and storing the first companies, narrower keys for each agent, and what to do next',
    og: 'From an API key to your first scored lead.',
    updated: '2026-12-22',
  },
};
