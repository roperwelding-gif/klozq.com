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
      'Lead intelligence for AI agents: safe web access, sourced records, monitoring and a built-in CRM. Hosted for you: connect over MCP or REST with an API key.',
    primaryKeyword: 'lead intelligence for AI agents',
    keywords: ['lead intelligence API', 'MCP server for sales', 'AI agent CRM', 'CRM API for AI agents'],
    section: 'Lead intelligence API',
    linkText: 'Home',
    llms: `what ${N} is: a lead-intelligence API with a built-in CRM for AI agents; the five jobs it does, how agents connect with an API key, the security model, and what the hosted service runs for you`,
    og: 'Lead intelligence for AI agents',
    updated: '2026-12-22',
  },
  '/how-it-works/': {
    title: `How ${N} works: the agent loop and the data model`,
    description: `How ${N} works, end to end: the loop your agent runs, the path of one request, where sources are kept, fill-only writes and monitoring without an agent.`,
    primaryKeyword: `how ${N} works`,
    keywords: ['agent tool loop', 'MCP architecture', 'data provenance', 'fill-only upserts'],
    section: 'How it works',
    linkText: 'How it works',
    llms: 'who does what (the agent reasons; the server fetches, stores, scores and watches, with no LLM calls), the eight-step tool loop, the request path through API Gateway and one Lambda, the data model (sources, enrichment history, change log), what is kept and for how long, a worked example of fill-only writes with per-item results, scheduled monitoring, how web text is cleaned and wrapped as untrusted, and the limits',
    og: `The agent reasons. ${N} fetches, stores and watches.`,
    updated: '2026-12-22',
  },
  '/get-started/': {
    title: `Get started with ${N}: from API key to first scored lead`,
    description: `Get started with ${N}: nothing to install. Connect Claude Code or your own agent with an API key, describe your ideal customer and score your first leads.`,
    primaryKeyword: `get started with ${N}`,
    keywords: ['MCP server setup', 'sales agent quickstart', 'ICP scoring', 'API key scopes'],
    section: 'Get started',
    linkText: 'Get started',
    llms: 'the first hour, step by step: the API key and the two addresses you get with early access, checking the key, a narrower key for the agent, connecting Claude Code or a REST client, saving an ICP profile, scoring and storing the first companies, adding people as leads, a first monitor, key presets and revoking keys, and what is not there yet',
    og: 'From an API key to your first scored lead.',
    updated: '2026-12-22',
  },
};
