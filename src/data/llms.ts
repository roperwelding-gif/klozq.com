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
import { APP_HOST } from '../lib/app';
import { SITE } from './site';
import { PENDING_MONITORS, PENDING_TOOLS, monitorStatus } from './status';

const N = SITE.name;
const list = new Intl.ListFormat('en-GB', { type: 'conjunction' });
const unfinished = PENDING_TOOLS.length > 0 || PENDING_MONITORS.length > 0;

export const LLMS = {
  summary: `${N} is GTM sales software with an API and an MCP server for AI agents. It gives agents live web intelligence and context, so they can find, research, score and watch leads. It works with any CRM. Claude connects over MCP, and other agents connect over MCP or REST. It is a hosted service, so there is nothing to install.${unfinished ? ' Some of the tools and monitors described here are still being finished.' : ''}`,

  principle: `The agent checks who is already in the CRM, asks ${N} for companies that are not, and adds the ones the user wants. ${N} does not connect to the CRM and does not store the leads it finds.`,

  status: [
    `${SITE.stage} and is in active development. Anybody can make an account in the app at ${APP_HOST}, without an invitation. A person signs in with a code sent by email, makes API keys there, buys credits and sees the usage. A new account has no credits.`,
    PENDING_TOOLS.length > 0 ? `Tools still being finished: ${list.format(PENDING_TOOLS)}.` : '',
    monitorStatus(),
  ]
    .filter(Boolean)
    .join(' '),

  whatItDoes: [
    `Live web intelligence. When an agent asks, ${N} reads the public web and returns clean text or a company profile, with the address and the time. Some results are older. web_search and find_companies use a search index, and the answers of ask_web and research_leads come from one. Signals are as fresh as the last check of their monitor, and run_monitor starts a new check. read_snapshot returns a copy that can be up to 30 days old. The list of pages from map_site is not live, and some pages can be missing. People, emails, phone numbers and company facts come from data providers, so they can be older than the website.`,
    'Lead sourcing. The user describes the companies they want. The agent passes along the domains that are already in the CRM, and find_companies returns new companies with a website, a description and a source. find_lookalikes finds companies like one the user knows, find_local_businesses lists businesses on Google Maps by category and place, find_companies_by_tech lists companies whose website uses a technology, and find_hiring_companies finds companies with a job ad for a role on Google Jobs. find_companies_by_signal finds up to 50 companies that fit a description and are hiring or just raised money, with their size, place and what was noticed. Lists and directories on the web can be scraped into rows. Agents can also use their own search.',
    'Search and research. web_search searches the web and returns the title, the link and a short text for each result. ask_web answers one question with its sources. research_leads researches a list of up to 50 companies in a few minutes, with columns the user chooses and the sources of each row. research_custom researches one question and returns the answer in a form the user describes as a JSON Schema.',
    'Scraping and crawling. fetch_page reads a page without a browser. scrape_page opens a page in a real browser and can click, type, scroll and wait before it reads the page. It returns markdown, HTML, links, images, contact details, a screenshot or fields defined with CSS selectors, and it reads PDF and Office files. map_site lists the pages it can find on a site. crawl_site reads a whole site, a section or a list of pages in the background, with a page limit and filters for depth and path. get_crawl returns the progress and a list of the pages, and read_snapshot returns their text. check_image says whether an image, such as a profile photo, looks real or like one a machine made or changed.',
    'Enrichment. analyze_company turns a website into a profile with technologies, key pages, feeds, job board, open roles, contact points and the competitors in use. enrich_company looks up the number of employees, the industry, the revenue (an estimate) and the funding of up to 25 companies. get_search_traffic estimates visits from Google and ad spend. get_search_keywords lists the keywords a website is found with on Google, with searches a month, rank and cost per click. compare_search_keywords returns the keywords that 2 to 5 websites all rank for. find_linkedin_page finds the link to the LinkedIn page of up to 25 companies by their domain, and read_linkedin_company returns what such a page says. save_icp_profile creates or changes an ideal customer profile (ICP), with criteria such as industry, size, location and roles, and get_icp_profile returns one. evaluate_icp scores up to 25 companies and people against a profile, from 0 to 100, and gives a tier and the reasons.',
    'People and contact details. find_people finds people by job title at a company, up to three per company, or up to 25 people who fit a description. find_emails looks up a work email from a name and a company, and says whether it was verified. find_phones looks up phone numbers of people in the United States. enrich_contact looks up the work email, the mobile number or both for up to 10 people. It takes the link to a LinkedIn profile or an email the user has. read_linkedin_profile returns the public part of the LinkedIn profile of a person, with headline, jobs and skills. read_linkedin_posts returns up to 20 of the latest LinkedIn posts of a company or a person, with their text and reactions. People who asked not to be returned are left out of the answers of all six tools.',
    "Data providers. People, emails, phone numbers, size, industry, similar companies, revenue and funding come from data providers. So do local businesses, technologies, job ads, companies by signal, search traffic, search keywords, answers, research jobs and the check of an image. Contact details by LinkedIn link, and the text of public LinkedIn pages, profiles and posts, come from a data provider that reads them. Some data providers can keep what they get, such as a question, a research task or a person's LinkedIn link. One of them can use what it gets to improve its service.",
    'Monitoring. Page, feed, job-board, search and website monitors run daily or weekly, and pages and feeds can run hourly. They run without an agent. A dispatcher looks for due monitors every 10 minutes. save_monitor creates, changes, pauses or removes a monitor. list_monitors returns the monitors with their schedule and how the last run went, and run_monitor runs one right away. Changes become signals such as funding, leadership change, hiring, pricing change, product launch and tech change. Agents read them with list_signals and mark them as handled with update_signal. watch_companies sets up monitors for up to 10 companies at a time.',
    "Competitive research. Competitors named in the ICP profile are recognized on the websites of other companies. An agent can scrape, crawl and monitor a competitor's site. The competitor_battlecard prompt builds a battlecard with a source for each point.",
    `CRM. ${N} has no CRM of its own and works with any CRM the agent can reach. Claude has connectors for HubSpot, Salesforce, Pipedrive, Zoho CRM, Attio, Close and monday.com. Zapier and Make reach most others. Code can use the API of any CRM, and most CRMs can import a CSV file. The agent writes the score, the reason and the source into the CRM. ${N} never sees the CRM's login.`,
    `Storage. ${N} keeps ICP profiles, monitors, signals for 90 days, copies of the pages it read for 30 days, and API keys as hashes. For an account it keeps the email address, the name of the company, the credits that are left and what was bought. It also keeps daily usage counts for 13 months and request logs for 30 days. It does not keep the companies, people, emails and phone numbers it finds. The security page has the full list.`,
    'Interfaces. There are 40 MCP tools and 5 prompts (prospect_for_icp, find_people_at_company, company_deep_dive, competitor_battlecard, triage_signals). A key only sees the tools its scopes allow. get_usage shows every key what is left of the daily limits. The same tools are available over REST (GET /v1/tools, POST /v1/tools/{name}). There are two OpenAPI documents. /v1/openapi-tools.json has one operation per tool, and /v1/openapi.json describes the full REST API.',
    // STATUS: drop the second sentence once the claude.ai connector is tested against the live service (see src/pages/integrations/index.astro).
    `Connections. ${N} connects to Claude Code, to claude.ai and Claude Desktop through a custom connector, and to other agents over MCP, REST or OpenAPI. The custom connector for claude.ai and Claude Desktop has not been tested end to end yet. The MCP connector in the Claude Messages API is a beta at Anthropic, and using a ${N} key as its token is untested.`,
    `Hosting. ${N} is serverless, hosted in the cloud and operated by its makers. Each workspace is kept apart. Calls that use a paid data source cost credits, which people buy in the app in packs of 20, 50, 100 or 150 dollars. One dollar buys 1,000 credits, and credits do not expire. A payment company sells them and takes the payment. The app lists what each call costs, and this website does not. Pages read without a browser, scoring and page monitors cost no credits. The agent's model is billed by its own provider.`,
    `Security. The workspace (called a tenant in the API) always comes from the verified API key. Keys are random 256-bit secrets, stored only as SHA-256 hashes and compared in constant time. They have scopes (read, write, web, admin) and expire after 180 days by default. ${N}'s own web requests go to public http(s) addresses on standard ports only. DNS is checked before every connection and redirect, responses have limits on size and time, and robots.txt is always followed. Scraping, mapping, crawling and any other page that needs a browser go through a scraping service, a company in the United States. That happens outside the network that holds the stored data. Its record of a request can include the content of the page.`,
  ],

  whatItDoesNot: [
    `You cannot host ${N} yourself.`,
    'It has no contact database, deals, pipeline or activity log, and keeps no copy of the leads.',
    'It does not guess email addresses and does not send email. find_emails looks an address up. Website analysis reports the addresses a site publishes as mailto links or in its structured data, and picks only role addresses such as sales@ out of page text.',
    `Its own page reader does not open LinkedIn, even behind a redirect, or anything behind a login. It uses no passwords and no cookies. scrape_page never opens LinkedIn, Instagram, TikTok or X. A people or company lookup can return a link to a LinkedIn profile, which comes from a data provider. find_linkedin_page returns the link to the LinkedIn page of a company and the name on it. Only find_linkedin_page, read_linkedin_company, read_linkedin_profile and read_linkedin_posts return text from LinkedIn. A data provider reads the public page, ${N} stores none of it, and people who asked not to be returned are left out.`,
    'It does not know the revenue or the funding of every company. Small ones often have none on record. It has no phone numbers of people outside the United States.',
    'It always follows robots.txt and stops when a page answers with a bot check.',
    'It uses no AI model to read, analyze or score pages and companies, and leaves the reasoning to the agent. The exceptions are ask_web and research_leads, whose answers are written by an AI model at a research provider, and research_custom and check_image, which use one at a data provider.',
    'MCP clients cannot use OAuth yet and send an API key in a header. There are no webhooks yet, so agents and jobs ask for new signals.',
    'A tool is listed only while the data source behind it is switched on. Without find_companies and web_search, agents use their own search.',
  ],

  // What /robots.txt and the "Fair use" clause of /terms/ say. scripts/check-seo.mjs
  // fails the build when robots.txt keeps a crawler out, so this stays true.
  crawlers: 'Every crawler and agent may read every page of this website, and robots.txt blocks none of them. You can read the website, link to it and quote it, as the terms say.',
} as const;
