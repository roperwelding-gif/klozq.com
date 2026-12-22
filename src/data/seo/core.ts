// SEO entries for home, how it works and get started. Keys are routes with the trailing slash
// ('/' and '/404' excepted). Titles are written WITHOUT the " · {SITE.name}"
// suffix: the build adds it to titles that do not name the product. The rules
// for every field are in types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const coreSEO: SEOMap = {
  '/': {
    title: 'Lead intelligence for AI agents: a GTM API and MCP',
    description:
      'Lead intelligence for AI agents: GTM sales software as an API and an MCP server. Find, scrape, enrich, score and watch leads from Claude or any agent.',
    primaryKeyword: 'lead intelligence for AI agents',
    keywords: ['GTM sales software', 'lead intelligence API', 'MCP server for sales', 'web scraping for AI agents'],
    section: 'Lead intelligence API',
    linkText: 'Home',
    llms: `what ${N} is: GTM sales software for AI agents, an API and an MCP server in one; the live web intelligence and context it gives an agent, the five jobs it does, how it works next to the CRM you already use, what ${N} keeps and what it does not, the security model, and what the hosted service runs for you`,
    og: 'Lead intelligence for AI agents',
    updated: '2026-12-22',
  },
  '/how-it-works/': {
    title: `How ${N} works: your agent, the web and your own CRM`,
    description: `How ${N} works, end to end: the loop your agent runs, the path of one request, what is kept and what is not, and monitoring while no agent is connected.`,
    primaryKeyword: `how ${N} works`,
    keywords: ['agent tool loop', 'MCP architecture', 'data provenance', 'MCP server next to a CRM'],
    section: 'How it works',
    linkText: 'How it works',
    llms: 'who does what (the agent reasons and carries; the server searches, scrapes, crawls, scores and watches, with no LLM calls; the CRM keeps the leads), the loop step by step, the request path through API Gateway and one Lambda, what is stored and for how long (ICP profiles, monitors, signals, page copies) and what is not (the companies, people and emails it finds), how plain pages and pages that need a browser are read, scheduled monitoring, how web text is cleaned and wrapped as untrusted, and the limits',
    og: `Your agent thinks. ${N} works the web.`,
    updated: '2026-12-22',
  },
  '/get-started/': {
    title: `Get started with ${N}: from API key to first scored lead`,
    description: `Get started with ${N}: nothing to install. Connect Claude Code or your own agent with an API key, describe your ideal customer and score your first leads.`,
    primaryKeyword: `get started with ${N}`,
    keywords: ['MCP server setup', 'sales agent quickstart', 'ICP scoring', 'API key scopes'],
    section: 'Get started',
    linkText: 'Get started',
    llms: 'the first hour, step by step: the API key and the two addresses you get with early access, checking the key, a narrower key for the agent, connecting Claude Code or a REST client next to your CRM, saving an ICP profile, finding and scoring the first companies without the ones in your CRM, adding people with a work email, putting the best in the CRM, a first monitor, key presets and revoking keys, and what is not there yet',
    og: 'From an API key to your first scored lead.',
    updated: '2026-12-22',
  },
};
