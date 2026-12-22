// SEO entries for the blog index and the posts. Post titles, dates and
// excerpts for listings live in src/data/posts.ts; keep the two in step.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import type { SEOMap } from './types';

export const blogSEO: SEOMap = {
  '/blog/': {
    title: 'AI agents for B2B sales: guides, patterns and notes',
    description:
      'Practical writing on AI agents for B2B sales: sourcing leads with Claude and MCP, buying signals worth watching, agent-native CRMs and safe web access.',
    primaryKeyword: 'AI agents for B2B sales',
    keywords: ['AI prospecting guides', 'MCP for sales'],
    section: 'Blog',
    linkText: 'Blog',
    llms: 'guides and patterns for agent-led prospecting: agent-native CRMs, sourcing B2B leads with Claude and MCP, buying signals worth monitoring, and safe web access for agents, with a question-by-question starting point',
    og: 'Practical notes on AI agents for B2B sales',
    updated: '2026-12-21',
  },
  '/blog/agent-native-crm/': {
    title: 'What is an agent-native CRM? A plain definition',
    description:
      'An agent-native CRM is a CRM whose main user is an AI agent. The eight traits that set one apart, and seven tests to run before you believe a vendor.',
    primaryKeyword: 'agent-native CRM',
    keywords: ['AI-native CRM', 'CRM for agents', 'MCP CRM'],
    ogType: 'article',
    section: 'Blog',
    linkText: 'What is an agent-native CRM?',
    llms: 'defines an agent-native CRM by eight traits (tools instead of screens, fill-only writes with per-item results, a source on every fact, harmless repeats, limited keys, small results, untrusted web content, work without the agent), gives seven tests for evaluating one, and says when a CRM built for people is better',
    og: 'What is an agent-native CRM?',
    updated: '2026-12-21',
  },
  '/blog/source-b2b-leads-with-claude/': {
    title: 'How to source B2B leads with Claude and MCP',
    description:
      'How to source B2B leads with Claude in seven steps, with the prompts to paste: write the ICP, skip known companies, score the rest, keep the evidence.',
    primaryKeyword: 'source B2B leads with Claude',
    keywords: ['Claude prospecting', 'MCP lead generation', 'ICP scoring'],
    ogType: 'article',
    section: 'Blog',
    linkText: 'How to source B2B leads with Claude and MCP',
    llms: 'a seven-step sourcing loop with Claude over MCP and the prompts for it: ICP profile, candidates, lookup_domains, capture_company, people without guessed emails, a list with evidence per member, monitoring and triage; plus consent and compliance basics and the same loop with a spreadsheet',
    og: 'How to source B2B leads with Claude and MCP',
    updated: '2026-12-21',
  },
  '/blog/buying-signals-to-monitor/': {
    title: "Buying signals worth monitoring on a prospect's site",
    description:
      "Eight buying signals to spot on a prospect's website, from pricing edits to new trust pages: what each can mean, what to do next and how to skip noise.",
    primaryKeyword: 'buying signals',
    keywords: ['intent signals', 'hiring signals', 'pricing page changes', 'website monitoring'],
    ogType: 'article',
    section: 'Blog',
    linkText: "Buying signals worth monitoring on a prospect's website",
    llms: 'eight pages to watch for buying signals (pricing, careers and job boards, team and leadership, newsroom and funding, changelog, technology, integrations and partners, trust and security), what a change on each can mean and what to do next, how signals combine, and how to monitor without noise',
    og: "Buying signals worth watching on a prospect's website",
    updated: '2026-12-21',
  },
  '/blog/safe-web-access-for-ai-agents/': {
    title: 'Safe web access for AI agents: SSRF and robots.txt',
    description:
      'Safe web access for AI agents: check every hop, obey robots.txt and contain prompt injection. With seven test URLs to try and a twelve-point checklist.',
    primaryKeyword: 'safe web access for AI agents',
    keywords: ['SSRF protection', 'prompt injection', 'robots.txt for bots', 'untrusted content'],
    ogType: 'article',
    section: 'Blog',
    linkText: 'Safe web access for AI agents: SSRF, robots.txt and prompt injection',
    llms: 'how a fetch tool is turned against internal networks (cloud metadata, disguised private addresses, DNS rebinding, redirects), what RFC 9309 asks of crawlers, how to contain prompt injection from fetched pages, seven URLs a fetcher should refuse and a twelve-point checklist of defenses',
    og: 'Safe web access for AI agents: a checklist',
    updated: '2026-12-21',
  },
};
