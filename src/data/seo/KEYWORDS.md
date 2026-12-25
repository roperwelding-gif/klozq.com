# Keyword map

One primary keyword per indexable page. No two pages target the same primary
term, and `validateSEO()` in `index.ts` fails a strict build when they do, when
a primary keyword is missing, or when a page's title does not contain it. The
postbuild guard (`scripts/check-seo.mjs`) fails when the page's `h1` does not
contain it.

- **Primary keyword**: the one term the page is written to rank for. It
  appears in the `<title>` and in the page's `h1` (both checked by the build),
  in the meta description where it fits, and in the first paragraph where it
  reads naturally. The first paragraph is the hero lead, or the standfirst of
  a post. Set it as `primaryKeyword` in the page's entry in
  `src/data/seo/<group>.ts`.
- **Supporting terms**: related phrases the page should cover where they are
  useful to the reader (the `keywords` field). They are documentation only;
  no `<meta name="keywords">` tag is rendered.
- **Intent**: what the searcher wants. Write for that, not for the term.
- **Tier**: how hard the first page of results looked on the day it was
  checked (see below).

Brand terms below are written with the current product name; in the SEO
files they are built from `SITE.name`, so a rename carries through.

## How the terms were chosen

No search volumes or difficulty scores are recorded here: none are known, so
none are invented. What is recorded is what a live web search showed on
**2026-12-23** for each term:

1. Do other companies publish a page whose title or address is this exact
   phrase? That is the sign that people search for it.
2. Who holds the first page of results? That decides the tier.
3. Is the result a product page, a guide, a list or a help page? The page
   here has to be the same kind of answer.

Tiers:

| Tier | The results were held by | What to expect |
|---|---|---|
| A | Directories, help pages, community posts and small vendors | The first terms a new site can win. Start here |
| B | Specialist vendors, each with a page on the exact phrase | Reachable once the site has links and the page is the better answer |
| C | Large brands, or many strong specialists | A long shot as a head term. The page targets it for relevance and for the longer searches around it |
| Brand | Nobody else: the term names the product | Ranks once the page is indexed. No demand until the name is known |
| Reference | The vendor's own documentation, or nobody | A page for people who already use the product or the named client |

The tiers are a judgment from one search per term, not a measurement. On the
same day a search limited to this domain returned no pages, so the site was
not in that index yet and nothing here has a ranking. When real data exists
(Search Console impressions and positions), add it next to the term with its
source and date, and move terms between tiers on that evidence.

Check again on or after **2027-01-22**. A change to a title or an `h1` needs
about 30 days before it shows in search results.

## Product and core pages

| Route | Primary keyword | Tier | Supporting terms | Intent | Seen in the results |
|---|---|---|---|---|---|
| `/` | lead intelligence for AI agents | B | GTM sales software, lead intelligence API, MCP server for sales, web scraping for AI agents | Understand what the product is and whether it fits | The head term "lead intelligence software" belongs to G2, ZoomInfo and Reply. The form with "for AI agents" is a niche |
| `/how-it-works/` | how klozq works | Brand | agent tool loop, MCP architecture, data provenance, MCP server next to a CRM | Evaluate the mechanism before trying it | |
| `/get-started/` | get started with klozq | Brand | MCP server setup, sales agent quickstart, first scored lead, connect Claude | Go from a new account to the first scored lead, or judge the effort | |
| `/security/` | klozq security | Brand | tenant isolation, API key hashing, SSRF protection, robots.txt compliance, data minimization | Security review before adoption | |
| `/about/` | about klozq | Brand | agent-first software, lead intelligence, open beta | Why it exists and where it stands now | |
| `/faq/` | klozq FAQ | Brand | hosted service, MCP clients, data access, pricing, robots.txt | Quick answers before committing | |
| `/privacy/` | klozq privacy policy | Brand | (none) | Legal reference | |
| `/terms/` | klozq terms of use | Brand | (none) | Legal reference | |
| `/bot/` | klozqBot | Brand | (none) | A website owner who found the crawler in their logs | |

`/sign-in/`, `/create-account/`, `/find-leads/` (the landing page for ads) and `/404` are noindex and target nothing.

## Features

| Route | Primary keyword | Tier | Supporting terms | Intent | Seen in the results |
|---|---|---|---|---|---|
| `/features/` | lead intelligence software | C | lead intelligence platform, AI prospecting tools, sales agent tools, MCP tools for sales | Compare capabilities | A G2 category page, ZoomInfo, Reply, Guideflow. "Software" is the common word; "platform" was rare |
| `/features/live-web-intelligence/` | live web data for AI agents | B | live web intelligence, web context for AI agents, company research with Claude, sales call briefing | Understand what live web data gives an agent, and how fresh it is | Oxylabs, Firecrawl, Bright Data, posts on dev.to and HackerNoon |
| `/features/lead-sourcing/` | AI lead sourcing | C | AI prospect list building, find companies with AI, exclude CRM companies from search, find_companies, lookalike companies, local business leads, companies by technology | Find new companies with an agent | Guides to "AI lead generation" from IBM, Salesforce and HubSpot. "AI prospect list building" is held by Artisan, Cleverly, Apollo, lemlist and ColdIQ |
| `/features/web-scraping/` | web scraping API for AI agents | C | web scraping and crawling, website crawler API, scrape JavaScript pages, scrape_page, crawl_site | Read pages and whole sites from an agent | ScrapingBee, ZenRows, Scrapfly, ScraperAPI |
| `/features/lead-enrichment/` | lead enrichment API | C | analyze_company, work email finder, find people by job title, company size data, technographics | Enrich companies and people from code | Hunter, Cognism, Apollo, Crustdata, Reply |
| `/features/icp-scoring/` | ICP scoring | A | ICP fit score, account scoring, ICP scoring tool, score companies against an ICP, evaluate_icp | See how accounts are scored against an ideal customer profile | Guides from Tomba, CUFinder, Understory and Miniloop, and help pages from Keyplay, Snitcher, Reply and RollWorks. The same search returns medical pages, where ICP means intracranial pressure |
| `/features/signal-monitoring/` | sales signal monitoring | A | sales signals, signal-based selling tools, website change monitoring, job board monitoring, watch_companies, signal triage | Watch companies for timing signals | Letterdrop with a page on the exact phrase, a ClickUp template, Salesmotion |
| `/features/signal-alerts/` | buying signal alerts | C | signal alerts by email, signal webhook, signed webhooks, MCP events, website change alerts, save_alerts | Hear about a change at a company without asking for it | Checked on 2026-12-24. Zapier with several templates, one on the exact phrase, UnifyGTM with a guide, Similarweb, ZoomInfo, Salesloft, Apollo and Mixmax. Posts on signal webhooks and on alerts for sales belong to the blog |
| `/features/competitive-intelligence/` | AI competitive intelligence | C | competitor battlecards, incumbent detection, competitor website monitoring, competitor pricing changes | Track competitors and incumbents | Semrush, Glean, Meltwater, Klue, AlphaSense |

## Integrations and reference

| Route | Primary keyword | Tier | Supporting terms | Intent | Seen in the results |
|---|---|---|---|---|---|
| `/integrations/` | MCP server for sales | B | MCP servers for sales, sales MCP server, MCP integrations, remote MCP server, agent framework integration | Check that their agent can connect | Microsoft Dynamics documentation, Glean, Mixmax, and lists from Salesforge, Saleshandy, Crustdata, FullEnrich and Amplemarket |
| `/integrations/crm/` | push leads to any CRM | A | connect Claude to your CRM, CRM integration, HubSpot and Claude, HubSpot and ChatGPT, Salesforce and Claude, exclude CRM contacts from search, MCP and CRM | Check that their CRM works with it | Help pages of single tools. "Connect Claude to your CRM" is tier B: ZoomInfo has a page on it, and HubSpot ranks |
| `/integrations/claude-code/` | Claude Code lead generation | B | claude mcp add, .mcp.json, Claude Code MCP server, slash command prompts | Set up Claude Code | Salesforge with a page on the exact phrase, MindStudio, SourceForge |
| `/integrations/claude-desktop/` | Claude custom connector | Reference | claude.ai connector, Claude Desktop MCP, remote MCP connector | Set up claude.ai or Claude Desktop | Anthropic's own help pages |
| `/integrations/chatgpt/` | ChatGPT MCP server | B | ChatGPT custom MCP server, MCP server for ChatGPT, ChatGPT plugin for sales, ChatGPT lead generation | Set up ChatGPT | On 2026-12-25: OpenAI's documentation, setup pages of Zapier, Composio, Auth0 and Vercel, and for sales Mixmax, Highspot, Nutshell and Amplemarket |
| `/integrations/claude-api/` | Claude API MCP connector | Reference | Messages API mcp_servers, mcp_toolset, Anthropic SDK MCP | Call it from their own code | Anthropic's own documentation |
| `/integrations/rest-api/` | OpenAPI tools for AI agents | Reference | REST tools, function calling, openapi-tools.json, agent framework | Use it without MCP | Platform documentation from Microsoft, Google, Cloudflare, Oracle and Docker |
| `/tools/` | lead generation MCP server | A | MCP tools reference, MCP tool list, API key scopes, MCP prompts | See what the server can do, or look up a tool | Listings on Apify, Glama, Smithery and mcpservers.org, and posts on dev.to. No vendor page led |

## API reference

The nine pages under `/api/` are reference pages: a developer looks something
up there. Each endpoint page owns the "... API" term of its subject, and the
feature page of the same subject owns the term a buyer searches for.

| Route | Primary keyword | Tier | Supporting terms | Intent | Seen in the results |
|---|---|---|---|---|---|
| `/api/` | lead generation API | B | klozq API reference, REST API documentation, API endpoints, API docs | Find the endpoint for a job, or judge the API before building on it | Crustdata, Tomba and Prospeo with pages on the exact phrase, Reply, ColdIQ |
| `/api/requests/` | API requests and pagination | Reference | idempotency key, cursor pagination, If-Match and ETag, Bearer API key | Learn the rules that every call shares | |
| `/api/errors/` | API error codes | Reference | API rate limits, HTTP status codes, retry-after, error handling | Look up an error or a limit while building | |
| `/api/companies/` | company search API | B | find companies API, lookalike companies, web search API, local business search | Look up a call that finds companies | Bright Data, People Data Labs, CompanyEnrich |
| `/api/scraping/` | web crawler API | C | scrape and crawl API, crawl API, page snapshots, markdown from a web page | Look up a call that reads pages or sites | Apify, Scrapfly, Cloudflare, ZenRows, Eden AI |
| `/api/enrichment/` | lead scoring API | B | ICP scoring API, company enrichment API, ideal customer profile, firmographics | Look up a call that enriches or scores | HubSpot and Oracle documentation, Apify actors, Scorly |
| `/api/people/` | email finder API | C | people search API, email verification API, phone lookup API, contact data API | Look up a call that finds people or contact details | ZeroBounce, Hunter, Snov.io, Findymail, Tomba, Anymail Finder, and lists from Firecrawl and Reply |
| `/api/monitoring/` | website change monitoring API | A | website monitoring API, page change monitoring, buying signals API, job board monitoring, signal triage | Look up a call for monitors or signals | Apify actors, a Firecrawl product page, Oxylabs. "Website monitoring API" alone is mixed up with uptime monitoring |
| `/api/account/` | API keys and usage | Reference | usage API, manage API keys, tools over REST, OpenAPI file | Look up usage, keys, the tool calls or the OpenAPI files | |

## Use cases

| Route | Primary keyword | Tier | Supporting terms | Intent | Seen in the results |
|---|---|---|---|---|---|
| `/use-cases/` | AI prospecting | C | AI prospecting use cases, AI for sales prospecting, AI SDR alternative, agent prospecting workflows | See who it is for | Salesforce, IBM, ZoomInfo, HubSpot, Pipedrive, Apollo |
| `/use-cases/founder-led-sales/` | founder-led sales | C | founder prospecting, Claude for sales, AI prospecting for founders | Sell while building | Salesforce, HubSpot, Pipedrive. "AI for founder-led sales" was less crowded |
| `/use-cases/gtm-engineering/` | GTM engineering tools | B | GTM engineering, GTM engineer tools, agent workflows, web data API for sales | Build agent workflows over the API and MCP | Lists from ZoomInfo, Factors, ZenABM and Metaflow |
| `/use-cases/agencies/` | lead generation tools for agencies | B | lead generation for agencies, lead generation software for agencies, multi-client prospecting, workspace per client, agency prospecting with Claude | Prospect for several clients safely | Lists from Swydo, Pipeline CRM and Woodpecker. The form with "software" is held by Salesforce, Zendesk and Capterra |

## Blog

| Route | Primary keyword | Tier | Supporting terms | Intent | Seen in the results |
|---|---|---|---|---|---|
| `/blog/` | AI agents for B2B sales | C | AI prospecting guides, MCP for sales | Browse the writing | SAP, BCG, HubSpot, McKinsey, ClickUp. An index page rarely ranks for it |
| `/blog/ai-leads-to-crm/` | avoid duplicate leads | A | duplicate leads in CRM, AI-sourced leads, CRM deduplication, lead field mapping, CRM data quality | How-to (informational) | Zoho help and community pages, Zapier, Apollo, a Cognito Forms help page |
| `/blog/source-b2b-leads-with-claude/` | Claude for lead generation | B | source B2B leads with Claude, Claude for sales prospecting, Claude prospecting, MCP lead generation, score leads with Claude | How-to (informational) | ColdIQ with a page on the exact phrase, Geekflare, Composio, MarketBetter, SyncGTM |
| `/blog/buying-signals-to-monitor/` | buying signals | C | intent signals, hiring signals, pricing page changes, website monitoring | Which signals matter (informational) | Salesforce, ZoomInfo, Highspot, Forrester, Crunchbase |
| `/blog/safe-web-access-for-ai-agents/` | SSRF protection for AI agents | A | safe web access for AI agents, SSRF protection, prompt injection, robots.txt for bots, untrusted content | Security how-to (informational) | A package page on docs.rs, agent.ceo with a page on the exact phrase, posts on dev.to |
| `/blog/ideal-customer-profile-template/` | ideal customer profile template | C | ideal customer profile, ICP template, ICP examples, ideal customer profile for AI agents | Template (informational) | HubSpot, Asana, Qualtrics, G2, Pipedrive, ClickUp |
| `/blog/lead-scoring-model/` | lead scoring model | C | lead scoring formula, fit score, score coverage, lead scoring example | How-to (informational) | ZoomInfo, Clearbit, Leadfeeder, Dealfront, Cognism |
| `/blog/find-lookalike-companies/` | find lookalike companies | B | companies like my customers, lookalike audience B2B, similar companies search | How-to (informational) | Apify actors, Coresignal, Leadfeeder, Apollo, Hunter, Surfe, Clay |
| `/blog/trade-show-exhibitor-list-leads/` | trade show exhibitor list | A | exhibitor list scraping, trade show lead generation, event leads | How-to (informational) | An Apify actor, a Fiverr listing, two Apollo guides, Cvent, organizers' PDF files |
| `/blog/what-company-websites-tell-you/` | sales prospect research | B | prospect research, company website research, AI company research, sales research study | Original data (informational) | ZoomInfo, Nutshell, Cirrus Insight with a page on the exact phrase, HubSpot, CloudTalk |
| `/blog/find-out-what-software-a-company-uses/` | what software a company uses | B | find a company's tech stack, technographics, website technology lookup | How-to (informational) | Wappalyzer, Bloomberry, TheirStack, Coresignal, Crustdata, Databar |
| `/blog/hiring-signals-for-sales/` | hiring signals for sales | B | job ads as sales signals, job posting intent data, job board monitoring | How-to (informational) | Salesgear, Tomba, Prospeo and CUFinder with posts on the exact phrase, Autobound, Letterdrop |
| `/blog/sales-call-research-checklist/` | pre-call research checklist | B | sales call research checklist, pre-call research, pre-call planning, sales call preparation, sales call briefing | Checklist (informational) | Prospeo with a page on the exact phrase, Tomba, Salesgear. Salesforce and HubSpot rank for "pre-call planning" |
| `/blog/sales-battlecard-template/` | sales battlecard template | C | competitor battlecard, battlecard example, competitive selling | Template (informational) | Gong, HubSpot, ClickUp, Pipedrive, Visme, Apollo |
| `/blog/verified-work-email/` | verified work email | A | what a verified email means, email verification, catch-all domain, email bounce rate | Explainer (informational) | Help pages from Apollo, Snov.io, NeverBounce, Clay and Dropcontact. No guide on the exact phrase |
| `/blog/b2b-cold-email-rules/` | is cold email legal | B | B2B cold email rules, cold email laws, is cold emailing illegal, CAN-SPAM B2B, PECR corporate subscribers, UWG cold email, CASL | Legal overview (informational) | GMass, Woodpecker, Hunter, Mailmeteor, Salesmate |
| `/blog/is-web-scraping-legal-b2b-leads/` | is web scraping legal | C | web scraping GDPR, hiQ v. LinkedIn, scraping terms of service | Legal overview (informational) | Apify, ScrapingBee, Zyte, Imperva, DataDome, iubenda |
| `/blog/requalify-old-crm-leads/` | re-engage old leads | B | requalify old leads, CRM lead reactivation, closed-lost leads | How-to (informational) | LeadFuze with a page on the exact phrase, Beamer, GTMnow, ActiveCampaign |
| `/blog/mcp-for-sales-teams/` | MCP for sales teams | B | what MCP means for sales teams, Model Context Protocol for sales, MCP and CRM, MCP vendor questions | Explainer (informational) | Salesgear with a page on the exact phrase, Outdoo, Close, Ringover |
| `/blog/test-ai-sales-agent/` | test an AI sales agent | B | how to evaluate AI sales agents, AI SDR evaluation, agent permissions, prompt injection test | Checklist (informational) | Microsoft Dynamics and Salesforce pages about testing their own agents, Salesmate, Zoom, Fin. No guide for an agent you built yourself |
| `/blog/web-scraping-for-lead-generation/` | web scraping for lead generation | B | lead scraping, scrape leads from a website, B2B lead scraper, web scraping for sales leads | How-to (informational) | ScrapingBee, Apify, Zyte, Octoparse, HasData and Nanonets each have a guide on the exact phrase |
| `/blog/signal-based-selling/` | signal-based selling | C | signal based selling, sales triggers, trigger events in sales, signal-based selling playbook, signal-led outbound | Explainer with a method (informational) | Cognism, Apollo, Salesloft, ZoomInfo, G2, Salesgear, Salesmotion, Letterdrop |
| `/blog/build-your-own-ai-sdr/` | build your own AI SDR | A | AI SDR, build an AI SDR, DIY AI SDR, AI sales development agent, AI SDR with Claude | How-to (informational) | A workshop recap from ElevenLabs, JustCall, a Replit guide, a post in the Make community, Medium, Fiverr listings |
| `/blog/connect-claude-to-your-crm/` | connect Claude to your CRM | B | Claude CRM integration, Claude HubSpot connector, Claude Salesforce connector, Claude Pipedrive connector, CRM connector for Claude | How-to (informational) | ZoomInfo with a page on the exact phrase, HubSpot, listings in Claude's own directory, Capsule, a LeadSquared help page |
| `/blog/outbound-playbook/` | outbound playbook | C | outbound sales playbook, cold email playbook, founder-led outbound, AI outbound | How-to (informational), told as a joke | On 2026-12-25: Cognism, Surfe, ClickUp, Apollo, Mailshake, Insightly, HockeyStack, Highspot, Zeliq, Prospeo |
| `/blog/sales-signal-webhooks/` | sales signal webhooks | A | signal webhook, webhook signature check, Standard Webhooks, buying signal API | How-to (informational) | On 2026-12-24: Similarweb's API guide, a Docker image from GetSales, Zoho's SalesSignals documentation, a Firmable help page, Autobound |
| `/blog/sales-signal-alerts/` | sales signal alerts | B | sales alerts, buying signal alerts, sales trigger alerts, account alerts by email | How-to (informational) | On 2026-12-24: Similarweb, 6sense, Apollo, Salesmotion, Revenue Grid, Clearbit, a ClickUp template, Letterdrop, Autobound |
| `/blog/claude-code-mcp-events/` | Claude Code MCP events | A | MCP events, Claude Code event subscription, MCP event subscriptions, Claude Code automation | How-to (informational) | On 2026-12-24: Anthropic's changelog and documentation, mcp.so, NextDev, wmedia, ToolNavs |
| `/blog/chatgpt-mcp-events/` | ChatGPT MCP events | B | ChatGPT event-triggered tasks, ChatGPT events, ChatGPT for sales | How-to (informational) | On 2026-12-24: OpenAI's documentation, WorkOS, Chatbase, mixed-news, SmartScope, explainx, Digital Applied |

## Changes on 2026-12-23

Twenty pages got a new primary keyword. No URL changed, so no redirect was
needed. The reason is the same each time: the new phrase is one that other
companies publish pages for, and the old one was not.

| Route | Was | Now | Why |
|---|---|---|---|
| `/features/` | lead intelligence platform | lead intelligence software | "Software" is the word in the results and the name of the G2 category |
| `/features/live-web-intelligence/` | live web intelligence | live web data for AI agents | Nobody published on the old phrase. The menu label keeps the feature's name |
| `/features/web-scraping/` | web scraping and crawling | web scraping API for AI agents | The old phrase names a topic. The new one names a product |
| `/tools/` | MCP tools reference | lead generation MCP server | The results are directory listings, the closest thing to this page |
| `/api/` | klozq API reference | lead generation API | The brand term is still in the title, and the page now carries a term people search without the name |
| `/api/scraping/` | scrape and crawl API | web crawler API | The phrase vendors use |
| `/api/enrichment/` | ICP scoring API | lead scoring API | More pages on the exact phrase. "ICP" alone is shared with a medical term |
| `/api/monitoring/` | website monitoring API | website change monitoring API | The old phrase also means uptime monitoring |
| `/use-cases/` | AI prospecting use cases | AI prospecting | "Use cases" is a label, not a search. Title and `h1` did not change |
| `/use-cases/gtm-engineering/` | GTM engineering | GTM engineering tools | The page offers tools. The bare term asks for a definition |
| `/use-cases/agencies/` | lead generation for agencies | lead generation tools for agencies | The old phrase returned advice on how an agency wins its own clients |
| `/blog/ideal-customer-profile-template/` | ideal customer profile | ideal customer profile template | The post is a template, and the address already says so |
| `/blog/what-company-websites-tell-you/` | company websites | sales prospect research | The old phrase matches no search |
| `/blog/sales-call-research-checklist/` | sales call research checklist | pre-call research checklist | The phrase in the results |
| `/blog/b2b-cold-email-rules/` | B2B cold email rules | is cold email legal | People ask it as a question |
| `/blog/requalify-old-crm-leads/` | requalify old leads | re-engage old leads | The phrase in the results. "Requalify" stays in the title |
| `/blog/mcp-for-sales-teams/` | MCP means for sales teams | MCP for sales teams | The old one was a piece of the title, not a phrase |
| `/blog/ai-leads-to-crm/` | AI-sourced leads | avoid duplicate leads | The post's rules answer "how to avoid duplicate leads in a CRM" |
| `/blog/source-b2b-leads-with-claude/` | source B2B leads with Claude | Claude for lead generation | The phrase in the results |
| `/blog/safe-web-access-for-ai-agents/` | safe web access for AI agents | SSRF protection for AI agents | The post's most concrete part, and a tier A term |

## Pages added on 2026-12-23

Five pages from the list of pages to add were written. Each one is in the
tables above, with its tier from the same day's search.

| Route | Primary keyword | Linked from |
|---|---|---|
| `/features/icp-scoring/` | ICP scoring | The header menu, the home page, `/features/`, `/features/lead-enrichment/`, `/get-started/` and four posts |
| `/blog/web-scraping-for-lead-generation/` | web scraping for lead generation | `/features/web-scraping/` and two posts |
| `/blog/signal-based-selling/` | signal-based selling | `/features/signal-monitoring/` and two posts |
| `/blog/build-your-own-ai-sdr/` | build your own AI SDR | Two posts |
| `/blog/connect-claude-to-your-crm/` | connect Claude to your CRM | `/integrations/crm/`, `/integrations/claude-desktop/` and four posts |

ICP scoring became the seventh feature page. It owns how the fit score works,
and `/features/lead-enrichment/` now has one paragraph and a link.

The guide on connecting Claude to a CRM states facts about other products. Its
sources are listed at its end, with the date they were read. Read them again
before changing a step, and at the next check of this map.

## Pages added on 2026-12-24

Posts about the ways a new signal reaches people and other software. Their
terms were searched on 2026-12-24.

| Route | Primary keyword | Linked from |
|---|---|---|
| `/blog/sales-signal-webhooks/` | sales signal webhooks | `/blog/sales-signal-alerts/` |
| `/blog/sales-signal-alerts/` | sales signal alerts | `/blog/hiring-signals-for-sales/` and `/blog/sales-signal-webhooks/` |
| `/blog/claude-code-mcp-events/` | Claude Code MCP events | `/blog/sales-signal-webhooks/` and `/blog/sales-signal-alerts/` |
| `/blog/chatgpt-mcp-events/` | ChatGPT MCP events | `/blog/claude-code-mcp-events/` |

A post that states facts about other products lists its sources at the end,
with the date they were read. Read them again before changing a step. The
post on email alerts only covers klozq, so it lists none.

## Pages added on 2026-12-25

`/integrations/chatgpt/` (ChatGPT MCP server) is the guide for ChatGPT, next to
the ones for Claude. The header menu, `/integrations/`, `/integrations/crm/`,
`/get-started/`, `/features/signal-alerts/`, the home page and the post on
ChatGPT link to it. It prints the names of OpenAI's menus and plans, so read
their help pages again before changing a step, and at the next check of this map.

`/blog/outbound-playbook/` (outbound playbook) is the founder's own weekly
routine, in the founder's own voice and told as a joke. The blog index links to it. It is
the one page that prints what single calls cost, with the date, so read it again
when the prices of the product change.

## Pages to add

Terms that other companies publish pages for, and that no page here answers.
None of these pages exists yet.

| Target keyword | Kind of page | Seen in the results on 2026-12-23 | Before writing it |
|---|---|---|---|
| best MCP servers for sales | Comparison | Lists from Salesforge, Saleshandy, Crustdata, FullEnrich, Amplemarket | It names other vendors. The owner decides, and every claim needs a source |
| Google Maps leads, companies by technology | Guides | Not checked | Wait until the tools behind them are finished (`src/data/status.ts`) |

## Overlaps to keep apart

- `/blog/outbound-playbook/` (outbound playbook) and
  `/blog/signal-based-selling/` (signal-based selling, which also supports
  "signal-based selling playbook"): the first is one founder's routine with a
  gift in every email; the second is the method, with six plays. Keep "signal"
  out of the first one's title and h1.
- `/features/live-web-intelligence/` (live web data for AI agents) and
  `/features/web-scraping/` (web scraping API for AI agents): the first says
  what an agent can look up and how current it is; the second says how a page
  is read. Keep formats, options and REST calls off the first.
- `/features/live-web-intelligence/` and `/` (lead intelligence for AI agents):
  the home page says what the product is and has one section on this. Keep "lead
  intelligence" out of the feature page's title, h1 and first paragraph.
- `/features/signal-monitoring/` (sales signal monitoring, product intent) and
  `/blog/buying-signals-to-monitor/` (buying signals, informational): the post
  explains which signals matter and links to the feature page for the how.
- `/integrations/crm/` (push leads to any CRM, product intent) and
  `/blog/ai-leads-to-crm/` (avoid duplicate leads, how-to): the page says how
  klozq works next to any CRM; the post teaches the rules against duplicates
  with any tool. Keep "push leads" out of the post's title and h1.
- `/features/web-scraping/` (web scraping API for AI agents, product) and
  `/blog/safe-web-access-for-ai-agents/` (SSRF protection for AI agents): the
  page lists what can be read; the post explains what can go wrong.
- `/security/` (klozq security) and `/blog/safe-web-access-for-ai-agents/`
  (SSRF protection for AI agents): the post covers the problem in general;
  the security page documents what this product does.
- `/integrations/` (MCP server for sales) versus the five guides: the hub
  compares the options; each guide owns its client name.
- `/integrations/` (MCP server for sales) and `/tools/` (lead generation MCP
  server): two ways to ask for nearly the same thing. The hub answers how to
  connect; the tool reference answers what the server can do. Keep each phrase
  out of the other page's title and h1.
- `/` (lead intelligence for AI agents) and `/features/` (lead intelligence
  software): the home page says what the product is; the hub lists the
  features. Keep "for AI agents" out of the hub's title.
- `/integrations/claude-code/` (Claude Code lead generation, setup) and
  `/blog/source-b2b-leads-with-claude/` (Claude for lead generation, how-to):
  the guide connects the client, the post teaches the loop. Keep "Claude Code"
  out of the post's title and h1.
- `/blog/hiring-signals-for-sales/` (hiring signals for sales) and
  `/blog/buying-signals-to-monitor/` (buying signals): the first reads one job
  ad in detail; the second compares eight kinds of page. Keep "buying signals"
  out of the first one's title.
- `/blog/lead-scoring-model/` (lead scoring model, how-to),
  `/features/icp-scoring/` (ICP scoring, product) and `/api/enrichment/` (lead
  scoring API, reference): the post gives a formula for any spreadsheet; the
  feature page shows the built-in score; the reference lists the calls. Keep
  "model" out of the feature page's and the reference page's titles, and "API"
  out of the post's.
- `/features/icp-scoring/` (ICP scoring) and `/features/lead-enrichment/` (lead
  enrichment API): the first owns the profile, the calculation, the weights,
  the tiers and the coverage. The second collects the facts, and gives the
  score one paragraph and a link.
- `/features/icp-scoring/` (ICP scoring, product) and
  `/blog/ideal-customer-profile-template/` (ideal customer profile template):
  the post teaches how to write a profile; the page says what a saved profile
  contains and how it is scored.
- `/blog/web-scraping-for-lead-generation/` (web scraping for lead generation),
  `/blog/trade-show-exhibitor-list-leads/` (trade show exhibitor list) and
  `/blog/is-web-scraping-legal-b2b-leads/` (is web scraping legal): the first
  compares the kinds of public lists and the ways to read them; the second
  works through one kind; the third covers the law. Each links to the other
  two for the rest.
- `/blog/web-scraping-for-lead-generation/` (how-to) and
  `/features/web-scraping/` (web scraping API for AI agents, product): the post
  is about choosing a list and getting every row with any tool. Keep "API" out
  of the post's title.
- `/blog/signal-based-selling/` (signal-based selling, the method),
  `/blog/buying-signals-to-monitor/` (buying signals, which pages to watch),
  `/blog/hiring-signals-for-sales/` (hiring signals for sales, one kind of
  signal) and `/features/signal-monitoring/` (sales signal monitoring,
  product): the method post says what to do when a signal arrives and links to
  the other three. Keep "monitoring" out of its title.
- `/blog/connect-claude-to-your-crm/` (connect Claude to your CRM, setup),
  `/integrations/crm/` (push leads to any CRM, product) and
  `/blog/ai-leads-to-crm/` (avoid duplicate leads): the first connects a CRM to
  Claude and tests it, without this product; the second says what the product
  adds; the third has the rules against duplicates.
- `/blog/connect-claude-to-your-crm/` and `/integrations/claude-desktop/`
  (Claude custom connector): the post adds a CRM from the directory; the guide
  adds this product as a custom connector.
- `/blog/build-your-own-ai-sdr/` (build your own AI SDR, how to build) and
  `/blog/test-ai-sales-agent/` (test an AI sales agent, how to check): the
  first chooses the parts and the order; the second has the test cases. Keep
  "test" out of the first one's title.
- `/blog/build-your-own-ai-sdr/` and `/use-cases/founder-led-sales/`
  (founder-led sales): the post is about building an agent with any tools; the
  page is a weekly routine with this product.
- `/blog/is-web-scraping-legal-b2b-leads/` (is web scraping legal) and
  `/features/web-scraping/` (web scraping API for AI agents, product): the post
  covers the law; the page covers what can be read.
- `/blog/is-web-scraping-legal-b2b-leads/` (is web scraping legal) and
  `/blog/b2b-cold-email-rules/` (is cold email legal): one legal question per
  post. The first is about collecting data, the second about writing to people.
- `/blog/mcp-for-sales-teams/` (MCP for sales teams, explainer) and
  `/integrations/` (MCP server for sales, product): the post explains MCP to
  someone who hasn't used it; the hub compares ways to connect. Keep "server"
  out of the post's title.
- `/blog/sales-battlecard-template/` (sales battlecard template) and
  `/features/competitive-intelligence/` (AI competitive intelligence): the post
  is a template to fill in; the page shows how an agent keeps it current.
- `/blog/sales-call-research-checklist/` (pre-call research checklist) and
  `/blog/what-company-websites-tell-you/` (sales prospect research): the
  checklist says what to do in 15 minutes; the study reports what an agent
  found on 30 websites. Keep "checklist" out of the study's title.
- `/blog/requalify-old-crm-leads/` (re-engage old leads) and
  `/blog/ai-leads-to-crm/` (avoid duplicate leads): the first is about records
  that are already in the CRM, the second about records on their way in.
- `/use-cases/` (AI prospecting) and `/features/lead-sourcing/` (AI lead
  sourcing): the hub says who the product is for; the feature page shows an
  agent finding companies.
- `/use-cases/agencies/` (lead generation tools for agencies), `/api/` (lead
  generation API) and `/tools/` (lead generation MCP server): three terms that
  start the same way. Each page keeps its own ending out of the other two
  titles.
- `/api/` (lead generation API), `/integrations/rest-api/` (OpenAPI tools for
  AI agents) and `/tools/` (lead generation MCP server): the guide shows how an
  agent uses the tools over REST; the tool reference lists the tools; the API
  reference describes every REST endpoint with its fields. Keep "OpenAPI
  tools" and "MCP server" out of the titles under `/api/`.
- `/api/scraping/` (web crawler API, reference) and
  `/features/web-scraping/` (web scraping API for AI agents, product): the
  feature page says what can be read; the reference lists the fields of each
  call. Keep "web scraping API" out of the reference page's title and h1.
- `/api/enrichment/` (lead scoring API, reference) and
  `/features/lead-enrichment/` (lead enrichment API, product): the feature page
  owns "lead enrichment API". The reference page leads with scoring and
  says "company enrichment" for the rest.
- `/api/monitoring/` (website change monitoring API, reference) and
  `/features/signal-monitoring/` (sales signal monitoring, product): the
  feature page explains signals to a seller; the reference lists the calls for
  monitors and signals.
- `/api/companies/` (company search API, reference) and
  `/features/lead-sourcing/` (AI lead sourcing, product): the feature page
  shows an agent finding companies; the reference lists the calls behind it.
- `/api/people/` (email finder API, reference) and
  `/blog/verified-work-email/` (verified work email, explainer): the post
  explains what verification means; the reference lists the fields of the
  lookup. Keep "verified work email" out of the reference page's title.
- `/api/errors/` (API error codes) and `/api/requests/` (API requests and
  pagination): codes and limits live on the first. The second names a code
  only where one of its rules answers with it.
- `/features/signal-monitoring/` (sales signal monitoring, product) and
  `/blog/sales-signal-webhooks/` (sales signal webhooks, how-to): the page says
  what can be watched; the post says how a signal reaches your own server. Keep
  "monitoring" out of the post's title and h1.
- `/features/signal-monitoring/` and `/blog/sales-signal-alerts/` (sales signal
  alerts, how-to): the post is about the email and what to do with it. The two
  posts on alerts and webhooks link to each other and don't repeat the other's
  setup.
- `/features/signal-alerts/` (buying signal alerts, product) and the four posts of
  2026-12-24: the page says which ways there are, how they differ and what the
  limits are. Each post is the how-to for one way. Keep "sales signal alerts" and
  "sales signal webhooks" out of the page's title and h1.
- `/integrations/claude-code/` and `/blog/claude-code-mcp-events/` (Claude Code
  MCP events, how-to): the page connects Claude Code, the post starts from there
  and only covers events.
- `/integrations/chatgpt/` (ChatGPT MCP server) and `/blog/chatgpt-mcp-events/`
  (ChatGPT MCP events, how-to): the page connects ChatGPT, the post is about
  events. Keep "for sales" out of the page's title and h1, because the hub has
  "MCP server for sales".
- `/blog/claude-code-mcp-events/` and `/blog/chatgpt-mcp-events/` (ChatGPT MCP
  events, how-to): one post per app, because the plans, the setup and the limits
  differ. Keep the name of the app in both titles.
