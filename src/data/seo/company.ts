// SEO entries for company, FAQ, form, legal and utility pages. Keys are routes with the trailing slash
// ('/' and '/404' excepted). Titles are written WITHOUT the " · {SITE.name}"
// suffix: the build adds it to titles that do not name the product. The rules
// for every field are in types.ts.
import { BETA, SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const companySEO: SEOMap = {
  '/faq/': {
    title: `${N} FAQ: hosting, AI agents, your data and the beta`,
    description: `Straight answers about ${N}: who runs it, who can see your data, which agents it works with, what you need to start, and what it does not do yet.`,
    primaryKeyword: `${N} FAQ`,
    keywords: ['hosted service', 'MCP clients', 'data access', 'pricing', 'robots.txt', 'multi-tenant'],
    section: 'FAQ',
    linkText: 'FAQ',
    llms: `25 short answers: whether you need a list of companies (no: describe them and the agent finds them), whether ${N} is a CRM (no: your agent puts the leads in yours), which CRMs it works with (any your agent can reach), what ${N} stores (not the leads), hosting (a hosted service that runs on AWS, nothing to install, not offered for your own AWS account), what you need to start, price (none published yet), supported agents, no server-side LLM calls, when ${N} searches the web itself, what is stored and who can reach it, separate workspaces for several clients, deleting it, robots.txt, LinkedIn, email finding, scraping JavaScript pages and crawling whole sites, how fresh the information is, how to get in, and what is not finished yet`,
    og: 'Short answers about hosting, agents, data and cost.',
    updated: '2026-12-22',
  },
  '/about/': {
    title: `About ${N}: why AI agents need hands on the open web`,
    description: `Why ${N} exists: AI agents reason well, but they cannot browse safely or watch the web. Read the rules we build by, what we leave out and where it is now.`,
    primaryKeyword: `about ${N}`,
    keywords: ['agent-first software', 'lead intelligence', 'invite-only beta'],
    section: 'About',
    linkText: 'About',
    llms: `why ${N} exists (agents reason but cannot browse safely, nobody watches the web between sessions, a CRM is easy to flood with bad leads), the five rules it is built by, what it leaves out, and where it stands: a hosted service on AWS that opens as an invite-only beta, with no published price yet`,
    og: 'Agents can think. They need hands on the web.',
    updated: '2026-12-22',
  },
  '/beta/': {
    title: `${N} beta waitlist: get in line for the next spots`,
    description: `Join the ${N} beta waitlist with your email, and we'll invite you when more spots open. See what an invite gets you, and whether the beta suits you.`,
    primaryKeyword: `${N} beta`,
    keywords: ['beta waitlist', 'invite-only beta', 'join the waitlist'],
    section: SITE.status,
    linkText: 'Beta waitlist',
    llms: `${BETA.now} People join the waitlist with their email address, and get an invite by email when more spots open; no spot and no date is promised. The page says what an invite gets you (a workspace of your own, a first admin API key, one address for MCP and one for REST, a plain list of what is ready, and a direct line to the people who build it), who the beta suits and who had better wait, what happens after joining, and what to have ready (an agent that speaks MCP or REST, your ideal customer, a safe place for the key, your rules for personal data). Nothing to install, and no AWS account needed`,
    og: `${BETA.headline}. Join the waitlist.`,
    updated: '2026-12-22',
  },
  '/privacy/': {
    title: `${N} privacy policy: what this website collects and why`,
    description:
      'What this website collects, in plain words: the waitlist form, visit counts if you accept cookies, who handles it, how long, and your choices.',
    primaryKeyword: `${N} privacy policy`,
    section: 'Legal',
    linkText: 'Privacy policy',
    llms: `what this website collects (the email address you type into the waitlist form, the request data needed to deliver it and to serve pages, and Google Analytics only after a visitor accepts cookies), who handles it (Web3Forms, Render and Google), how long it is kept and your choices. The policy covers the website only. One section says how the hosted service treats data: the companies, people and emails it finds go to the agent and are not kept; ICP profiles, monitors, signals and page copies are, for a limited time; which other companies are involved; and you are responsible for having a lawful reason to use personal data`,
    og: 'What this website collects, and what it does not.',
    updated: '2026-12-22',
  },
  '/terms/': {
    title: `${N} terms of use for this website and for the beta`,
    description: `The ${N} terms of use in plain words: what this website is, what the beta does and does not promise, fair use, trademarks and limits on liability.`,
    primaryKeyword: `${N} terms of use`,
    section: 'Legal',
    linkText: 'Terms of use',
    llms: 'terms for using this website and for the beta: a hosted service still in development, provided as is, with no promises on spots, dates or availability; what you are responsible for (your keys, which websites your agents read, what goes into your CRM, whom you contact); fair use, trademarks, links, liability and changes',
    og: 'Terms for the website and the beta.',
    updated: '2026-12-22',
  },
  '/bot/': {
    title: 'klozqBot: who our web crawler is, and how to stop it',
    description:
      'Seen klozqBot in your server logs? Read what our web crawler does, how it follows robots.txt, and the two lines that keep it off your site for good.',
    primaryKeyword: 'klozqBot',
    section: 'Our web crawler',
    linkText: 'klozqBot, our web crawler',
    llms: 'for website owners: what klozqBot is (the crawler of this service, which opens public pages on request or to see whether a page changed), its user agent, how to block it in robots.txt, how it behaves (robots.txt before every page, slow, no logins, no way around a bot check), what happens to a page it reads, and that pages which need a browser are opened by Firecrawl as FirecrawlAgent',
    og: 'Who klozqBot is, and how to stop it.',
    updated: '2026-12-22',
  },
  '/thanks/': {
    title: `You're on the ${N} beta waitlist: what happens next`,
    description: `Your email is on its way to the ${N} beta waitlist. See what to line up while you wait: the agent to connect first, your CRM and your ideal customer.`,
    section: SITE.status,
    og: "You're on the waitlist.",
    noindex: true,
  },
  '/404': {
    title: 'Page not found: that address is not on this site',
    description: `The page you asked for does not exist or has moved. Start from the home page, browse the features, or read how ${N} lets AI agents work the open web.`,
    section: 'Not found',
    og: 'That page is not here.',
    noindex: true,
  },
};
