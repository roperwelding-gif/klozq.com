// Narrative blocks for /llms.txt. The per-page lines come from the SEO map
// (`linkText` and `llms` in src/data/seo/*.ts) and the section headings from
// src/data/nav.ts; everything not tied to one route lives here.
//
// Keep these true to the product docs and to the pages that cover them. When
// a feature, a limit or the status changes, change it here in the same commit.
// What is still unfinished comes from src/data/status.ts.
//
// Shape rule (llmstxt.org): these blocks render BEFORE the first H2 as bold
// lead-ins and bullets. H2 sections hold link lists only; scripts/check-seo.mjs
// enforces it, so never add prose that needs a heading here.
import { BETA, SITE } from './site';
import { PENDING_MONITORS, PENDING_TOOLS, monitorStatus } from './status';

const N = SITE.name;
const list = new Intl.ListFormat('en-GB', { type: 'conjunction' });
const unfinished = PENDING_TOOLS.length > 0 || PENDING_MONITORS.length > 0;

export const LLMS = {
  summary: `${N} is GTM sales software for AI agents: a lead-intelligence API and an MCP server in one, which works next to any CRM. It feeds agents live web intelligence and context: what the web says when they ask, with the source and the date. Claude connects over MCP; any other agent harness connects over MCP or REST. It is a hosted service that runs on AWS: there is nothing to install, and agents connect with an API key. ${SITE.stage}, and it is in active development.${unfinished ? ' This file describes the full design; some of the tools and monitor kinds in it are still being finished.' : ''}`,

  principle: `Your agent does the thinking. ${N} works the web: it searches, scrapes, crawls, enriches, scores and watches. Your CRM keeps the leads: the agent carries them there, so ${N} does not store them.`,

  status: [
    `${SITE.stage}, and it is in active development. Not generally available. ${BETA.now} People join the waitlist with their email address, and get an invite by email when more spots open.`,
    PENDING_TOOLS.length > 0 ? `Tools still being finished: ${list.format(PENDING_TOOLS)}.` : '',
    monitorStatus(),
  ]
    .filter(Boolean)
    .join(' '),

  whatItDoes: [
    `Live web intelligence and context, which the five jobs below are built on: an agent asks, ${N} reads the public web at that moment and returns clean text or a company profile, with the address and the time. The agent uses it next to what its model learned and what is in the CRM. Not everything is live: web_search runs on a search index, signals are as fresh as the last check of their monitor, and read_snapshot returns a copy that can be up to 30 days old, with the time it was read.`,
    'Source leads: the user says who they are looking for. The agent looks up who is already in the CRM and passes those domains along; find_companies returns new companies with a website, a description and the source. Without it, agents use their own search. Lists and directories on the web can be scraped into rows.',
    'Scrape and crawl: fetch_page reads a plain page quickly; scrape_page opens one in a real browser, so JavaScript runs, and can click, type, scroll and wait first; it returns markdown, HTML, links, images, contact details, a screenshot or fields defined with CSS selectors, and reads PDF and Office files; map_site lists the pages of a site; crawl_site reads a whole site, a section or a list of pages in the background, with a page limit, depth and path filters, and get_crawl returns the progress and the pages.',
    'Enrich and score: analyze_company turns a website into a profile (technologies, key pages, feeds, job board, open roles, contact points, competitors in use); find_emails looks up a work email through Findymail from a name and a company and says whether it was verified; evaluate_icp scores companies and people against an ICP profile and explains each score.',
    'Monitor: page, feed, job-board, search and website monitors run daily or weekly, pages and feeds also hourly, even when no agent is running (a dispatcher checks for due monitors every 10 minutes); changes become signals such as funding, leadership change, hiring, pricing change, product launch and tech change, read with list_signals and marked as handled with update_signal; watch_companies sets up monitors for up to 10 companies at a time.',
    'Competitive research: competitors named in the ICP profile are recognized on prospect websites; a competitor site can be scraped, crawled and monitored; the competitor_battlecard prompt builds a battlecard with a source for each point.',
    `Your CRM: ${N} has no CRM of its own and works next to any. The same agent is connected to both: it checks who is already in the CRM, asks ${N} for the ones who are not, and writes the good ones into the CRM with the score, the reason and the source. ${N} never connects to the CRM and never sees its login. Claude has connectors for HubSpot, Salesforce, Pipedrive, Zoho CRM, Attio, Close and monday.com, and Zapier and Make reach most others; code can use the API of any CRM; a CSV file works everywhere.`,
    `What is kept: ICP profiles, monitors, signals (90 days), copies of the pages it read (30 days) and hashed API keys. What is not kept: the companies, people and emails ${N} finds. They go to the agent.`,
    'Interfaces: 19 MCP tools and 5 prompts (prospect_for_icp, find_people_at_company, company_deep_dive, competitor_battlecard, triage_signals). A key only sees the tools its scopes allow. REST tools (GET /v1/tools, POST /v1/tools/{name}) and OpenAPI documents (/v1/openapi.json, /v1/openapi-tools.json) serve any other framework.',
    `Connects to Claude Code, to claude.ai and Claude Desktop through a custom connector, and to any agent framework through REST tools and OpenAPI. The MCP connector in the Claude Messages API is a beta at Anthropic, and using a ${N} key as its token is untested.`,
    `Built serverless on AWS and run by ${N}. Each tenant is kept apart. The agent's model is billed by its own provider.`,
    'Security: the tenant always comes from the verified API key; keys are random 256-bit secrets stored only as SHA-256 hashes, compared in constant time, scoped (read, write, web, admin) and expiring (180 days by default); web fetches reach public http(s) on standard ports only, with DNS checked before every connection and redirect, size and time caps, and robots.txt always honored. Scraping, mapping and crawling go through Firecrawl, a company in the United States, outside the network that holds the stored data. Its record of a request can include the content of the page.',
  ],

  whatItDoesNot: [
    `No self-hosting: ${N} runs the service, and you connect with an API key. No published pricing yet.`,
    'No CRM of its own, and no copy of your leads: no contact database, deals, pipeline or activity log.',
    'No guessed email addresses and no sending: find_emails looks an address up and says whether it was verified. Website analysis reports the addresses a site publishes as mailto links or in its structured data, and picks only role addresses such as sales@ out of page text.',
    'No LinkedIn: it is blocked by name, even behind a redirect. Nothing behind a login either: no passwords and no cookies.',
    'No way around a refusal: robots.txt is always honored, and a page that answers with a bot check counts as a no.',
    'No server-side LLM calls: the agent does the thinking, and scraping returns the page itself, not a summary of it.',
    'No OAuth for MCP clients yet: clients send an API key header today. No webhooks yet: agents and jobs ask for new signals.',
    `find_companies and web_search are listed only while ${N}'s own search is switched on; without them, agents use their own search.`,
  ],
} as const;
