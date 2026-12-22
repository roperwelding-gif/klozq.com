// SEO entries for the blog index and the posts. Post titles, dates and
// excerpts for listings live in src/data/posts.ts; keep the two in step.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import type { SEOMap } from './types';

export const blogSEO: SEOMap = {
  '/blog/': {
    title: 'Guides to AI agents for B2B sales and prospecting',
    description:
      'These guides to AI agents for B2B sales show how to source leads with Claude, add them to your CRM, spot buying signals and give agents safe web access.',
    primaryKeyword: 'AI agents for B2B sales',
    keywords: ['AI prospecting guides', 'MCP for sales'],
    section: 'Blog',
    linkText: 'Blog',
    llms: 'guides to finding leads with AI agents: sourcing B2B leads with Claude and MCP, adding them to a CRM, buying signals to monitor, and safe web access for agents',
    og: 'Guides to AI agents for B2B sales',
    updated: '2026-12-22',
  },
  '/blog/ai-leads-to-crm/': {
    title: 'How to push AI-sourced leads into your CRM cleanly',
    description:
      'Add AI-sourced leads to your CRM without duplicates or overwritten fields. This guide has seven rules, one prompt to copy and a list of fields to use.',
    primaryKeyword: 'AI-sourced leads',
    keywords: ['AI leads in CRM', 'CRM deduplication', 'lead field mapping', 'CRM data quality'],
    ogType: 'article',
    section: 'Blog',
    linkText: 'How to push AI-sourced leads into your CRM cleanly',
    llms: 'seven rules for adding AI-sourced leads to a CRM without duplicates or overwritten fields, one prompt with all of them, the fields to use, and when to use a connector, an automation tool or a CSV file',
    og: 'How to push AI-sourced leads into your CRM cleanly',
    updated: '2026-12-22',
  },
  '/blog/source-b2b-leads-with-claude/': {
    title: 'How to source B2B leads with Claude and MCP',
    description:
      'Source B2B leads with Claude in seven steps. Find companies, score them, look up people and add them to your CRM, with a prompt for each step.',
    primaryKeyword: 'source B2B leads with Claude',
    keywords: ['Claude prospecting', 'MCP lead generation', 'ICP scoring'],
    ogType: 'article',
    section: 'Blog',
    linkText: 'How to source B2B leads with Claude and MCP',
    llms: 'seven steps to find B2B leads with Claude over MCP, from the ideal customer profile to the CRM and monitoring, with a prompt for each, the GDPR and email rules to check, and the same steps with a spreadsheet',
    og: 'How to source B2B leads with Claude and MCP',
    updated: '2026-12-22',
  },
  '/blog/buying-signals-to-monitor/': {
    title: "Buying signals worth monitoring on a prospect's site",
    description:
      "Watch eight pages of a prospect's website for buying signals. See what a change can mean, how to set up monitoring and how to act on a signal.",
    primaryKeyword: 'buying signals',
    keywords: ['intent signals', 'hiring signals', 'pricing page changes', 'website monitoring'],
    ogType: 'article',
    section: 'Blog',
    linkText: "Buying signals worth monitoring on a prospect's website",
    llms: "eight pages of a company's website to watch for buying signals, what a change can mean and what to do next, how to set up monitoring without false alarms, and how to act on a signal",
    og: "Buying signals worth monitoring on a prospect's website",
    updated: '2026-12-22',
  },
  '/blog/safe-web-access-for-ai-agents/': {
    title: 'Safe web access for AI agents with SSRF protection',
    description:
      'Build safe web access for AI agents. This guide covers SSRF checks with example code, seven URLs to test, robots.txt rules and prompt injection.',
    primaryKeyword: 'safe web access for AI agents',
    keywords: ['SSRF protection', 'prompt injection', 'robots.txt for bots', 'untrusted content'],
    ogType: 'article',
    section: 'Blog',
    linkText: 'Safe web access for AI agents: SSRF, robots.txt and prompt injection',
    llms: 'how to protect a fetch tool against SSRF, follow robots.txt (RFC 9309) and limit prompt injection, with a checklist, example code, limits to start with and seven URLs to test',
    og: 'Safe web access for AI agents',
    updated: '2026-12-22',
  },
};
