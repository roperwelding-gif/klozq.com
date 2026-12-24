// SEO entries for home, how it works and get started. Keys are routes with the trailing slash
// ('/' and '/404' excepted). Titles are written WITHOUT the " · {SITE.name}"
// suffix: the build adds it to titles that do not name the product. The rules
// for every field are in types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const coreSEO: SEOMap = {
  '/': {
    title: 'Lead intelligence for AI agents with an API and MCP',
    description:
      'GTM sales software with lead intelligence for AI agents. Claude or any other agent finds, researches, scores and watches leads for you, over MCP or REST.',
    primaryKeyword: 'lead intelligence for AI agents',
    keywords: ['GTM sales software', 'lead intelligence API', 'MCP server for sales', 'web scraping for AI agents'],
    section: 'Lead intelligence API',
    linkText: 'Home',
    llms: `what ${N} is and does, how it works with the CRM you already use, how agents connect, and what is stored`,
    og: 'Lead intelligence for AI agents',
    updated: '2026-12-24',
  },
  '/how-it-works/': {
    title: `How ${N} works with your AI agent and your own CRM`,
    description: `How ${N} works in eight steps, from describing your ideal customer to watching companies for changes, how it reads websites and what it stores.`,
    primaryKeyword: `how ${N} works`,
    keywords: ['agent tool loop', 'MCP architecture', 'data provenance', 'MCP server next to a CRM'],
    section: 'How it works',
    linkText: 'How it works',
    llms: `how the agent, ${N} and the CRM work together in eight steps with the tools for each step, the three ways web pages are read, monitoring, what is stored and for how long, and the limits today`,
    og: `How ${N} works`,
    published: '2026-12-21',
    updated: '2026-12-24',
  },
  '/get-started/': {
    title: `Get started with ${N} and find your first B2B leads`,
    description: `Set up ${N} in eight steps. Connect Claude or another AI agent, describe your ideal customer, find companies that fit and add the first leads to your CRM.`,
    primaryKeyword: `get started with ${N}`,
    keywords: ['MCP server setup', 'sales agent quickstart', 'first scored lead', 'connect Claude'],
    section: 'Get started',
    linkText: 'Get started',
    llms: 'the setup in eight steps with the commands and prompts to use, from making an account and connecting Claude or another agent to adding the first leads to your CRM and watching a page, and what is missing or limited during the beta',
    og: `Get started with ${N}`,
    published: '2026-12-21',
    updated: '2026-12-24',
  },
};
