// Blog post metadata for listings, the post hero and BlogPosting JSON-LD.
// The SEO entry for each post lives in src/data/seo/blog.ts (keep the title
// and the h1 in step), and the route in src/data/nav.ts.

import { FOUNDER, SITE } from './site';

/** A person who writes posts, for the byline and the BlogPosting author. Real people only. */
export interface Author {
  name: string;
  role: string;
  /**
   * Where this site says who the person is, e.g. '/about/#founder'. With one,
   * the byline links there, and BlogPosting gives it as the author's `@id`
   * and `url`.
   */
  path?: string;
  /**
   * A public page about this person elsewhere, as a full https address: a
   * profile or an author page. For an author without a `path`, BlogPosting
   * gives it as the author's `url`. With a `path`, it counts as one of the
   * profiles in `sameAs`. Real pages only; without one the key is left out.
   * Add the address to BYLINES in scripts/check-seo.mjs too, or a first name
   * in it fails the build.
   */
  url?: string;
  /** A few sentences about the person, shown at the end of their posts once it is set. */
  bio?: string | null;
  /** Their other public profiles, as full https addresses. The same rule about BYLINES applies. */
  sameAs?: readonly string[];
}

// The founder is described once, in src/data/site.ts.
const TYLER_ROPER: Author = FOUNDER;

export interface Post {
  slug: string;
  /** The h1 and the BlogPosting headline. */
  title: string;
  /** One sentence for the card on the blog index. */
  excerpt: string;
  /** The text under the h1 in the post hero: what the reader will be able to do. */
  standfirst: string;
  category: 'Guides' | 'Security';
  /** Who wrote it. Without one there is no byline, and the author is the Organization. */
  author?: Author;
  /** First publication, YYYY-MM-DD. A promise to the reader: real dates only. */
  date: string;
  /**
   * Last meaningful content change, YYYY-MM-DD. The entry of the post in
   * src/data/seo/blog.ts holds the same day as its `updated`, for the sitemap:
   * change both together, or the build fails.
   */
  updated: string;
  /** The article's word count divided by 230, rounded. Keep it in step with wordCount in the page. */
  readMinutes: number;
  /** Slugs of 2 or 3 related posts, shown at the end of the post. */
  related: string[];
}

export const POSTS: readonly Post[] = [
  {
    slug: 'outbound-playbook',
    title: 'Steal my outbound playbook, hon',
    excerpt: 'The weekly loop that finds our own users: seven steps, the email, the prompt and what one send costs.',
    standfirst:
      `How I use ${SITE.name} to find ${SITE.name}'s own users, once a week. You get the steps, the email, the prompt and what one send costs. Written in fluent San Francisco by a guy from Baltimore.`,
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-25',
    updated: '2026-12-25',
    readMinutes: 5,
    related: ['find-lookalike-companies', 'signal-based-selling', 'b2b-cold-email-rules'],
  },
  {
    slug: 'sales-signal-alerts',
    title: 'How to get sales signal alerts in your inbox',
    excerpt: 'Turn on the email, choose what it holds and act on an alert while the news is fresh.',
    standfirst:
      'Use this guide to get sales signal alerts by email, keep them short and act on one while the news is fresh. It also says why an alert may not arrive.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-24',
    updated: '2026-12-25',
    readMinutes: 5,
    related: ['signal-based-selling', 'buying-signals-to-monitor', 'sales-signal-webhooks'],
  },
  {
    slug: 'claude-code-mcp-events',
    title: 'How to use Claude Code MCP events for sales signals',
    excerpt: 'Claude starts working when a company you watch changes. The setup, three jobs to copy and the limits.',
    standfirst:
      'Use this guide to set up Claude Code MCP events, so Claude starts working when a company you watch changes. It has three jobs to copy, rules for safe use and the limits of the beta.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-24',
    updated: '2026-12-25',
    readMinutes: 5,
    related: ['chatgpt-mcp-events', 'sales-signal-alerts', 'mcp-for-sales-teams'],
  },
  {
    slug: 'chatgpt-mcp-events',
    title: 'How to use ChatGPT MCP events for sales signals',
    excerpt: 'A change at a company you watch starts a job in ChatGPT. Plans, admin settings, prompts and limits.',
    standfirst:
      'Use this guide to set up ChatGPT MCP events, so a change at a company you watch starts a job in ChatGPT. It covers plans, admin settings, two jobs for a sales team and the limits.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-24',
    updated: '2026-12-25',
    readMinutes: 5,
    related: ['claude-code-mcp-events', 'sales-signal-alerts', 'mcp-for-sales-teams'],
  },
  {
    slug: 'sales-signal-webhooks',
    title: 'How to set up sales signal webhooks, step by step',
    excerpt: 'What a request holds, a signature check in Node and Python, and what happens when your server is down.',
    standfirst:
      'Use this guide to set up sales signal webhooks that send each new signal to your own server, Zapier, Make or n8n. It has code to check the signature, which we tested with altered requests.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-24',
    updated: '2026-12-25',
    readMinutes: 7,
    related: ['sales-signal-alerts', 'signal-based-selling', 'safe-web-access-for-ai-agents'],
  },
  {
    slug: 'web-scraping-for-lead-generation',
    title: 'Web scraping for lead generation from public lists',
    excerpt: 'Seven kinds of public lists, four ways to read them and five things that break a scrape.',
    standfirst:
      'Use this guide to web scraping for lead generation when your leads are on a public list, such as a member directory. It covers where to look, how to get every row and what to do with the rows.',
    category: 'Guides',
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 4,
    related: ['trade-show-exhibitor-list-leads', 'is-web-scraping-legal-b2b-leads', 'ai-leads-to-crm'],
  },
  {
    slug: 'signal-based-selling',
    title: 'Signal-based selling, with six plays to copy',
    excerpt: 'What counts as a signal, six plays with a period each, and one sitting a week.',
    standfirst:
      'Use this guide to start signal-based selling with a short watch list. It has six plays to copy, a way to rank signals and a routine for one sitting a week.',
    category: 'Guides',
    date: '2026-12-23',
    updated: '2026-12-25',
    readMinutes: 4,
    related: ['buying-signals-to-monitor', 'hiring-signals-for-sales', 'lead-scoring-model'],
  },
  {
    slug: 'build-your-own-ai-sdr',
    title: 'How to build your own AI SDR, one job at a time',
    excerpt: 'Nine jobs, five parts to connect, instructions to copy and four stages.',
    standfirst:
      'Use this guide to build your own AI SDR from an agent, a research tool and your CRM. It shows which jobs to hand over, in which order, and which to keep.',
    category: 'Guides',
    date: '2026-12-23',
    updated: '2026-12-25',
    readMinutes: 4,
    related: ['test-ai-sales-agent', 'connect-claude-to-your-crm', 'mcp-for-sales-teams'],
  },
  {
    slug: 'connect-claude-to-your-crm',
    title: 'How to connect Claude to your CRM, with notes on seven CRMs',
    excerpt: 'Six steps, notes on seven CRMs, safe permissions and three prompts to test with.',
    standfirst:
      'Use this guide to connect Claude to your CRM and to test the connection before it changes a record. It has notes on seven CRMs and routes for the others.',
    category: 'Guides',
    date: '2026-12-23',
    updated: '2026-12-24',
    readMinutes: 4,
    related: ['ai-leads-to-crm', 'mcp-for-sales-teams', 'test-ai-sales-agent'],
  },
  {
    slug: 'ideal-customer-profile-template',
    title: 'An ideal customer profile template an AI agent can check',
    excerpt: 'A template, vague and precise examples, and a test on ten companies you know.',
    standfirst:
      'Use this ideal customer profile template to turn "we sell to mid-market software companies" into a profile you can check. A person or an AI agent can hold it against a real company and get the same answer.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 5,
    related: ['lead-scoring-model', 'find-lookalike-companies', 'source-b2b-leads-with-claude'],
  },
  {
    slug: 'lead-scoring-model',
    title: 'How to build a lead scoring model you can explain',
    excerpt: 'One formula, a rule for missing data and a test on deals you have closed.',
    standfirst:
      'Use this guide to build a lead scoring model with a formula that fits on one line. It also answers the question every salesperson asks: "Why is this one an 82?"',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 5,
    related: ['ideal-customer-profile-template', 'buying-signals-to-monitor', 'requalify-old-crm-leads'],
  },
  {
    slug: 'find-lookalike-companies',
    title: 'How to find lookalike companies of your best customers',
    excerpt: 'Copy the reason your best customers bought, then search for it in five ways.',
    standfirst:
      "Use this guide to find companies that will buy for the same reason as your best customer, which isn't the same as companies that look like it.",
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 4,
    related: ['ideal-customer-profile-template', 'hiring-signals-for-sales', 'source-b2b-leads-with-claude'],
  },
  {
    slug: 'trade-show-exhibitor-list-leads',
    title: 'How to turn a trade show exhibitor list into leads',
    excerpt: 'Seven steps from a public exhibitor page to the companies worth meeting.',
    standfirst:
      'Use this guide to go from a public trade show exhibitor list to the companies worth meeting. You get there before everyone else at the show writes to them.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 5,
    related: ['web-scraping-for-lead-generation', 'is-web-scraping-legal-b2b-leads', 'ai-leads-to-crm'],
  },
  {
    slug: 'what-company-websites-tell-you',
    title: 'What sales prospect research found on 30 company websites',
    excerpt: 'A small study of what an AI agent finds on a website, and what it misses.',
    standfirst:
      "Use this study of sales prospect research to decide which facts to look for on a prospect's website, and which to ask about instead.",
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 6,
    related: ['sales-call-research-checklist', 'find-out-what-software-a-company-uses', 'test-ai-sales-agent'],
  },
  {
    slug: 'find-out-what-software-a-company-uses',
    title: 'How to find out what software a company uses',
    excerpt: 'Seven public places to look, and how far to trust each one.',
    standfirst:
      'Use this guide to find out what software a company uses before you call, and to know how sure you can be.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 4,
    related: ['what-company-websites-tell-you', 'sales-battlecard-template', 'hiring-signals-for-sales'],
  },
  {
    slug: 'hiring-signals-for-sales',
    title: 'Hiring signals for sales and how to read a job ad',
    excerpt: 'Read a job ad line by line, spot six false signals and write about the right thing.',
    standfirst:
      'Use this guide to get more out of a job ad than "they\'re hiring", and to tell a real signal from an ad that\'s been online for a year.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-24',
    readMinutes: 5,
    related: ['buying-signals-to-monitor', 'signal-based-selling', 'what-company-websites-tell-you'],
  },
  {
    slug: 'sales-call-research-checklist',
    title: 'A 15-minute pre-call research checklist for sales calls',
    excerpt: 'A checklist, a one-page brief and a way to turn facts into questions.',
    standfirst:
      'Use this pre-call research checklist to prepare a sales call in 15 minutes and to walk in with three good questions instead of ten facts.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 5,
    related: ['what-company-websites-tell-you', 'hiring-signals-for-sales', 'sales-battlecard-template'],
  },
  {
    slug: 'sales-battlecard-template',
    title: 'Sales battlecard template with a source for every claim',
    excerpt: 'One page about a competitor that your team can trust in the middle of a call.',
    standfirst:
      'Use this sales battlecard template to give your team one page about a competitor that they can trust in the middle of a call.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 4,
    related: ['find-out-what-software-a-company-uses', 'buying-signals-to-monitor', 'sales-call-research-checklist'],
  },
  {
    slug: 'verified-work-email',
    title: "What a verified work email tells you, and what it doesn't",
    excerpt: 'How verification works, where it fails and what to do with each result.',
    standfirst:
      'Use this guide to understand the label "verified" on an email address, and to decide what to do with the addresses that don\'t have it.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-25',
    readMinutes: 5,
    related: ['b2b-cold-email-rules', 'requalify-old-crm-leads', 'ai-leads-to-crm'],
  },
  {
    slug: 'b2b-cold-email-rules',
    title: 'Is cold email legal in the US, UK, Germany and Canada?',
    excerpt: 'Four countries compared, with links to the laws and a checklist.',
    standfirst:
      "Whether cold email is legal depends on where the recipient is. Use this overview to see what differs between four countries before you write to someone you don't know.",
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-25',
    readMinutes: 5,
    related: ['verified-work-email', 'is-web-scraping-legal-b2b-leads', 'ai-leads-to-crm'],
  },
  {
    slug: 'is-web-scraping-legal-b2b-leads',
    title: 'Is web scraping legal for B2B leads?',
    excerpt: 'What courts and regulators have said, and nine rules to work by.',
    standfirst:
      "Often, yes, but it depends on four things: what you collect, how you get to it, what the website's terms say and where the people live. This guide takes them one by one.",
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 5,
    related: ['web-scraping-for-lead-generation', 'b2b-cold-email-rules', 'trade-show-exhibitor-list-leads'],
  },
  {
    slug: 'requalify-old-crm-leads',
    title: 'How to requalify and re-engage old leads in your CRM',
    excerpt: 'Seven steps to find the leads whose "not now" may have changed.',
    standfirst:
      'Use this guide to re-engage old leads in your CRM. You find the ones that said "not now" and might say something else today, without calling 2,000 companies.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 5,
    related: ['lead-scoring-model', 'ai-leads-to-crm', 'buying-signals-to-monitor'],
  },
  {
    slug: 'mcp-for-sales-teams',
    title: 'MCP for sales teams, explained without jargon',
    excerpt: "What changes in a normal week, what MCP can't do and ten questions for a vendor.",
    standfirst:
      'This guide explains MCP for sales teams. Use it to understand what it means when a vendor says "we have an MCP server", and to decide whether you need one.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-25',
    readMinutes: 5,
    related: ['test-ai-sales-agent', 'connect-claude-to-your-crm', 'build-your-own-ai-sdr'],
  },
  {
    slug: 'test-ai-sales-agent',
    title: 'How to test an AI sales agent before it touches your CRM',
    excerpt: 'Fifteen test cases to run while the agent can still do no harm.',
    standfirst:
      'Use these 15 test cases to test an AI sales agent while it can still do no harm. They show what it does with your CRM on a bad day.',
    category: 'Guides',
    author: TYLER_ROPER,
    date: '2026-12-23',
    updated: '2026-12-23',
    readMinutes: 5,
    related: ['build-your-own-ai-sdr', 'mcp-for-sales-teams', 'ai-leads-to-crm'],
  },
  {
    slug: 'ai-leads-to-crm',
    title: 'How to avoid duplicate leads when AI adds them to your CRM',
    excerpt: 'Seven rules against duplicates and overwritten fields, with a prompt to copy.',
    standfirst:
      'Use these seven rules to avoid duplicate leads and overwritten fields when an AI agent adds leads to your CRM. You can copy all of them as one prompt.',
    category: 'Guides',
    date: '2026-12-22',
    updated: '2026-12-23',
    readMinutes: 4,
    related: ['connect-claude-to-your-crm', 'source-b2b-leads-with-claude', 'buying-signals-to-monitor'],
  },
  {
    slug: 'source-b2b-leads-with-claude',
    title: 'How to use Claude for lead generation with MCP',
    excerpt: 'Seven steps from an ideal customer profile to scored leads, each with a prompt.',
    standfirst:
      'Follow these seven steps to use Claude for lead generation. You find companies that fit your business, score them and add the good ones to your CRM. Every step has a prompt to copy.',
    category: 'Guides',
    date: '2026-12-21',
    updated: '2026-12-24',
    readMinutes: 5,
    related: ['ai-leads-to-crm', 'connect-claude-to-your-crm', 'buying-signals-to-monitor'],
  },
  {
    slug: 'buying-signals-to-monitor',
    title: "Buying signals worth monitoring on a prospect's website",
    excerpt: 'Eight pages to watch, what a change can mean and what to do next.',
    standfirst:
      "Use this guide to choose which pages of a prospect's website to watch, which changes to ignore and how to act on a signal.",
    category: 'Guides',
    date: '2026-12-21',
    updated: '2026-12-23',
    readMinutes: 4,
    related: ['signal-based-selling', 'source-b2b-leads-with-claude', 'ai-leads-to-crm'],
  },
  {
    slug: 'safe-web-access-for-ai-agents',
    title: 'SSRF protection for AI agents, plus robots.txt and prompt injection',
    excerpt: 'Keep a fetch tool out of your internal network and limit prompt injection.',
    standfirst:
      'Build a fetch tool with SSRF protection that stays out of your internal network, follows robots.txt and limits what a hostile page can do.',
    category: 'Security',
    date: '2026-12-21',
    updated: '2026-12-23',
    readMinutes: 5,
    related: ['ai-leads-to-crm', 'buying-signals-to-monitor'],
  },
];

const BY_SLUG = new Map(POSTS.map((p) => [p.slug, p]));

/** A post by slug; throws so a typo fails the build. */
export function post(slug: string): Post {
  const p = BY_SLUG.get(slug);
  if (!p) throw new Error(`[posts] unknown post "${slug}" (see src/data/posts.ts)`);
  return p;
}

export const postPath = (slug: string) => `/blog/${slug}/`;

/** Newest first, for listings. */
export function postsByDate(): Post[] {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

for (const p of POSTS) {
  for (const r of p.related) if (!BY_SLUG.has(r)) throw new Error(`[posts] ${p.slug} relates to unknown post ${r}`);
}
