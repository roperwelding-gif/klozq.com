// SEO entries for the blog index and the posts. Post titles, dates and
// excerpts for listings live in src/data/posts.ts; keep the two in step.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import type { SEOMap } from './types';

export const blogSEO: SEOMap = {
  '/blog/': {
    title: 'AI agents for B2B sales: guides, patterns and notes',
    description:
      'Practical writing on AI agents for B2B sales: sourcing leads with Claude and MCP, buying signals worth watching, clean CRM handoffs and safe web access.',
    primaryKeyword: 'AI agents for B2B sales',
    keywords: ['AI prospecting guides', 'MCP for sales'],
    section: 'Blog',
    linkText: 'Blog',
    llms: 'guides and patterns for agent-led prospecting: pushing AI-sourced leads into a CRM, sourcing B2B leads with Claude and MCP, buying signals worth monitoring, and safe web access for agents, with a question-by-question starting point',
    og: 'Practical notes on AI agents for B2B sales',
    updated: '2026-12-22',
  },
  '/blog/ai-leads-to-crm/': {
    title: 'How to push AI-sourced leads into your CRM cleanly',
    description:
      'AI-sourced leads can ruin a CRM in one afternoon. Seven rules that keep out duplicates, overwritten fields and names nobody on the team can explain.',
    primaryKeyword: 'AI-sourced leads',
    keywords: ['AI leads in CRM', 'CRM deduplication', 'lead field mapping', 'CRM data quality'],
    ogType: 'article',
    section: 'Blog',
    linkText: 'How to push AI-sourced leads into your CRM cleanly',
    llms: 'seven rules for getting leads an agent found into an existing CRM: check the CRM first and leave out who is there, match on domain and email, fill only empty fields, send the reason and the source along, say whether an email was verified, respect owners and opt-outs, and start with ten; with prompts to paste, a field map, and connectors, automation tools and CSV files compared',
    og: 'Push AI-sourced leads into your CRM cleanly',
    updated: '2026-12-22',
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
    llms: 'a seven-step sourcing loop with Claude over MCP and the prompts for it: ICP profile, the companies already in the CRM, new candidates, scores with reasons, people without guessed emails, the handoff to the CRM with evidence, monitoring and triage; plus consent and compliance basics and the same loop with a spreadsheet',
    og: 'How to source B2B leads with Claude and MCP',
    updated: '2026-12-22',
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
    updated: '2026-12-22',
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
    updated: '2026-12-22',
  },
};
