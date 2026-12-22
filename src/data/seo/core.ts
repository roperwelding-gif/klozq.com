// SEO entries for home, how it works and self-hosting. Keys are routes with the trailing slash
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
      'Lead intelligence for AI agents: safe web access, sourced records, monitoring and a built-in CRM. It works over MCP or REST, in your own AWS account.',
    primaryKeyword: 'lead intelligence for AI agents',
    keywords: ['lead intelligence API', 'MCP server for sales', 'AI agent CRM', 'self-hosted CRM on AWS'],
    section: 'Lead intelligence API',
    linkText: 'Home',
    llms: `what ${N} is: a lead-intelligence API with a built-in CRM for AI agents; the five jobs it does, how agents connect, the security model and self-hosting on AWS`,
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
  '/self-hosting/': {
    title: 'Self-hosted lead intelligence on AWS with the CDK',
    description:
      'Self-hosted lead intelligence in your own AWS account: the exact CDK commands, settings, API keys, updates, teardown and what drives the AWS bill.',
    primaryKeyword: 'self-hosted lead intelligence',
    keywords: ['deploy with AWS CDK', 'serverless CRM on AWS', 'DynamoDB single table', 'API Gateway HTTP API'],
    section: 'Self-hosting',
    linkText: 'Self-hosting',
    llms: 'deploying in your own AWS account with the AWS CDK: what the stack creates, prerequisites, a local dev server, exact commands from bootstrap to the first API key and a smoke test, key presets, optional Brave web search, the main context settings, updates, teardown and what production stages keep, operations (logs, alarms, backups, retention) and what drives the usage-based AWS cost',
    og: 'Your AWS account. Your data. One CDK deploy.',
    updated: '2026-12-21',
  },
};
