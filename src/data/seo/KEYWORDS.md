# Keyword map

One primary keyword per indexable page. No two pages target the same primary
term, and `validateSEO()` in `index.ts` fails a strict build when they do, when
a primary keyword is missing, or when a page's title does not contain it.

- **Primary keyword**: the one term the page is written to rank for. It
  appears naturally in the `<title>` and in the page's `h1`, and early in the
  first paragraph. Set it as `primaryKeyword` in the page's entry in
  `src/data/seo/<group>.ts`.
- **Supporting terms**: related phrases the page should cover where they are
  useful to the reader (the `keywords` field). They are documentation only;
  no `<meta name="keywords">` tag is rendered.
- **Intent**: what the searcher wants. Write for that, not for the term.

No search volumes or difficulty scores are recorded here: none are known, so
none are invented. When real data exists (Search Console impressions after
launch), add it with its source and date.

Brand terms below are written with the current product name; in the SEO
files they are built from `SITE.name`, so a rename carries through.

## Product and core pages

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/` | lead intelligence for AI agents | GTM sales software, lead intelligence API, MCP server for sales, web scraping for AI agents | Understand what the product is and whether it fits |
| `/how-it-works/` | how klozq works | agent tool loop, MCP architecture, data provenance, MCP server next to a CRM | Evaluate the mechanism before trying it |
| `/get-started/` | get started with klozq | MCP server setup, sales agent quickstart, ICP scoring, API key scopes | Go from an API key to the first scored lead, or judge the effort |
| `/security/` | klozq security | tenant isolation, API key hashing, SSRF protection, robots.txt compliance, data minimization | Security review before adoption |
| `/about/` | about klozq | agent-first software, lead intelligence, open beta | Why it exists and where it stands now |
| `/faq/` | klozq FAQ | hosted service, MCP clients, data access, pricing, robots.txt | Quick answers before committing |
| `/privacy/` | klozq privacy policy | (none) | Legal reference |
| `/terms/` | klozq terms of use | (none) | Legal reference |
| `/bot/` | klozqBot | (none) | A website owner who found the crawler in their logs |

`/sign-in/`, `/create-account/` and `/404` are noindex and target nothing.

## Features

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/features/` | lead intelligence platform | AI prospecting tools, sales agent tools, MCP tools for sales | Compare capabilities |
| `/features/live-web-intelligence/` | live web intelligence | live web data for AI agents, web context for AI agents, company research with Claude, sales call briefing | Understand what live web data gives an agent, and how fresh it is |
| `/features/lead-sourcing/` | AI lead sourcing | find companies with AI, exclude CRM companies from search, find_companies, prospect lists with evidence | Find new companies with an agent |
| `/features/web-scraping/` | web scraping and crawling | web scraping API for AI agents, website crawler API, scrape JavaScript pages, scrape_page, crawl_site | Read pages and whole sites from an agent |
| `/features/lead-enrichment/` | lead enrichment API | analyze_company, work email finder, ICP scoring, evaluate_icp, technographics | Enrich and score companies and people from code |
| `/features/signal-monitoring/` | sales signal monitoring | website change monitoring, job board monitoring, watch_companies, signal triage | Watch companies for timing signals |
| `/features/competitive-intelligence/` | AI competitive intelligence | competitor battlecards, incumbent detection, competitor website monitoring, competitor pricing changes | Track competitors and incumbents |

## Integrations and reference

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/integrations/` | MCP server for sales | MCP integrations, remote MCP server, agent framework integration | Check that their agent can connect |
| `/integrations/crm/` | push leads to any CRM | CRM integration, HubSpot and Claude, Salesforce and Claude, exclude CRM contacts from search, MCP and CRM | Check that their CRM works with it |
| `/integrations/claude-code/` | Claude Code lead generation | claude mcp add, .mcp.json, Claude Code MCP server, slash command prompts | Set up Claude Code |
| `/integrations/claude-desktop/` | Claude custom connector | claude.ai connector, Claude Desktop MCP, remote MCP connector | Set up claude.ai or Claude Desktop |
| `/integrations/claude-api/` | Claude API MCP connector | Messages API mcp_servers, mcp_toolset, Anthropic SDK MCP | Call it from their own code |
| `/integrations/rest-api/` | OpenAPI tools for AI agents | REST tools, function calling, openapi-tools.json, agent framework | Use it without MCP |
| `/tools/` | MCP tools reference | MCP tool list, API key scopes, MCP prompts | Look up a tool |

## API reference

The nine pages under `/api/` are reference pages: a developer looks something
up there. Each endpoint page owns the "... API" term of its subject, and the
feature page of the same subject owns the term a buyer searches for.

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/api/` | klozq API reference | REST API documentation, API endpoints, API docs | Find the endpoint for a job, or judge the API before building on it |
| `/api/requests/` | API requests and pagination | idempotency key, cursor pagination, If-Match and ETag, Bearer API key | Learn the rules that every call shares |
| `/api/errors/` | API error codes | API rate limits, HTTP status codes, retry-after, error handling | Look up an error or a limit while building |
| `/api/companies/` | company search API | find companies API, lookalike companies, web search API, local business search | Look up a call that finds companies |
| `/api/scraping/` | scrape and crawl API | web scraping API, crawl API, page snapshots, markdown from a web page | Look up a call that reads pages or sites |
| `/api/enrichment/` | ICP scoring API | company enrichment API, ideal customer profile, lead scoring API, firmographics | Look up a call that enriches or scores |
| `/api/people/` | email finder API | people search API, email verification API, phone lookup API, contact data API | Look up a call that finds people or contact details |
| `/api/monitoring/` | website monitoring API | page change monitoring, buying signals API, job board monitoring, signal triage | Look up a call for monitors or signals |
| `/api/account/` | API keys and usage | usage API, manage API keys, tools over REST, OpenAPI file | Look up usage, keys, the tool calls or the OpenAPI files |

## Use cases

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/use-cases/` | AI prospecting use cases | AI SDR alternative, agent prospecting workflows | See who it is for |
| `/use-cases/founder-led-sales/` | founder-led sales | founder prospecting, Claude for sales, AI prospecting for founders | Sell while building |
| `/use-cases/gtm-engineering/` | GTM engineering | GTM engineer tools, agent workflows, web data API for sales | Build agent workflows over the API and MCP |
| `/use-cases/agencies/` | lead generation for agencies | multi-client prospecting, workspace per client, agency prospecting with Claude | Prospect for several clients safely |

## Blog

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/blog/` | AI agents for B2B sales | AI prospecting guides, MCP for sales | Browse the writing |
| `/blog/ai-leads-to-crm/` | AI-sourced leads | AI leads in CRM, CRM deduplication, lead field mapping, CRM data quality | How-to (informational) |
| `/blog/source-b2b-leads-with-claude/` | source B2B leads with Claude | Claude prospecting, MCP lead generation, ICP scoring | How-to (informational) |
| `/blog/buying-signals-to-monitor/` | buying signals | intent signals, hiring signals, pricing page changes, website monitoring | Which signals matter (informational) |
| `/blog/safe-web-access-for-ai-agents/` | safe web access for AI agents | SSRF protection, prompt injection, robots.txt for bots, untrusted content | Security how-to (informational) |
| `/blog/ideal-customer-profile-template/` | ideal customer profile | ICP template, ICP examples, ideal customer profile for AI agents | How-to with a template (informational) |
| `/blog/lead-scoring-model/` | lead scoring model | lead scoring formula, fit score, score coverage, lead scoring example | How-to (informational) |
| `/blog/find-lookalike-companies/` | find lookalike companies | companies like my customers, lookalike audience B2B, similar companies search | How-to (informational) |
| `/blog/trade-show-exhibitor-list-leads/` | trade show exhibitor list | exhibitor list scraping, trade show lead generation, event leads | How-to (informational) |
| `/blog/what-company-websites-tell-you/` | company websites | company website research, prospect research, sales research study | Original data (informational) |
| `/blog/find-out-what-software-a-company-uses/` | what software a company uses | technographics, website technology lookup, find a company tech stack | How-to (informational) |
| `/blog/hiring-signals-for-sales/` | hiring signals for sales | job ads as sales signals, job posting intent data, job board monitoring | How-to (informational) |
| `/blog/sales-call-research-checklist/` | sales call research checklist | sales call preparation, pre-call research, sales call briefing | Checklist (informational) |
| `/blog/sales-battlecard-template/` | sales battlecard template | competitor battlecard, battlecard example, competitive selling | Template (informational) |
| `/blog/verified-work-email/` | verified work email | email verification, catch-all domain, email bounce rate | Explainer (informational) |
| `/blog/b2b-cold-email-rules/` | B2B cold email rules | cold email laws, CAN-SPAM B2B, PECR corporate subscribers, UWG cold email, CASL | Legal overview (informational) |
| `/blog/is-web-scraping-legal-b2b-leads/` | is web scraping legal | web scraping GDPR, hiQ v. LinkedIn, scraping terms of service | Legal overview (informational) |
| `/blog/requalify-old-crm-leads/` | requalify old leads | re-engage old leads, CRM lead reactivation, closed-lost leads | How-to (informational) |
| `/blog/mcp-for-sales-teams/` | MCP means for sales teams | Model Context Protocol for sales, MCP and CRM, MCP vendor questions | Explainer (informational) |
| `/blog/test-ai-sales-agent/` | test an AI sales agent | AI SDR evaluation, agent permissions, prompt injection test | Checklist (informational) |

## Overlaps to keep apart

- `/features/live-web-intelligence/` (live web intelligence) and
  `/features/web-scraping/` (web scraping and crawling): the first says what an
  agent can look up and how current it is; the second says how a page is read. Keep formats, options and REST calls off the
  first.
- `/features/live-web-intelligence/` and `/` (lead intelligence for AI agents):
  the home page says what the product is and has one section on this. Keep "lead
  intelligence" out of the new page's title, h1 and first paragraph.
- `/features/signal-monitoring/` (sales signal monitoring, product intent) and
  `/blog/buying-signals-to-monitor/` (buying signals, informational): the post
  explains which signals matter and links to the feature page for the how.
- `/integrations/crm/` (push leads to any CRM, product intent) and
  `/blog/ai-leads-to-crm/` (AI-sourced leads, how-to): the page says how klozq
  works next to any CRM; the post teaches a clean handoff with any tool.
- `/features/web-scraping/` (web scraping and crawling, product) and
  `/blog/safe-web-access-for-ai-agents/` (safe web access for AI agents): the
  page lists what can be read; the post explains what can go wrong.
- `/security/` (klozq security) and `/blog/safe-web-access-for-ai-agents/`
  (safe web access for AI agents): the post covers the problem in general;
  the security page documents what this product does.
- `/integrations/` (MCP server for sales) versus the four guides: the hub
  compares the options; each guide owns its client name.
- `/` (lead intelligence for AI agents) and `/features/` (lead intelligence
  platform): the home page says what the product is; the hub lists the
  features. Keep "for AI agents" out of the hub's title.
- `/integrations/claude-code/` (Claude Code lead generation, setup) and
  `/blog/source-b2b-leads-with-claude/` (source B2B leads with Claude, how-to):
  the guide connects the client, the post teaches the loop.
- `/blog/hiring-signals-for-sales/` (hiring signals for sales) and
  `/blog/buying-signals-to-monitor/` (buying signals): the first reads one job
  ad in detail; the second compares eight kinds of page. Keep "buying signals"
  out of the first one's title.
- `/blog/lead-scoring-model/` (lead scoring model, how-to) and
  `/features/lead-enrichment/` (lead enrichment API, product): the post gives a
  formula for any spreadsheet; the page shows the built-in score.
- `/blog/is-web-scraping-legal-b2b-leads/` (is web scraping legal) and
  `/features/web-scraping/` (web scraping and crawling, product): the post
  covers the law; the page covers what can be read.
- `/blog/mcp-for-sales-teams/` (MCP means for sales teams, explainer) and
  `/integrations/` (MCP server for sales, product): the post explains MCP to
  someone who hasn't used it; the hub compares ways to connect.
- `/blog/sales-battlecard-template/` (sales battlecard template) and
  `/features/competitive-intelligence/` (AI competitive intelligence): the post
  is a template to fill in; the page shows how an agent keeps it current.
- `/api/` (klozq API reference), `/integrations/rest-api/` (OpenAPI tools for
  AI agents) and `/tools/` (MCP tools reference): the guide shows how an agent
  uses the tools over REST; the tool reference lists the tools; the API
  reference describes every REST endpoint with its fields. Keep "OpenAPI
  tools" and "MCP tools" out of the titles under `/api/`.
- `/api/scraping/` (scrape and crawl API, reference) and
  `/features/web-scraping/` (web scraping and crawling, product): the feature
  page says what can be read; the reference lists the fields of each call.
  Keep "web scraping and crawling" out of the reference page's title and h1.
- `/api/enrichment/` (ICP scoring API, reference) and
  `/features/lead-enrichment/` (lead enrichment API, product): the feature page
  owns "lead enrichment API". The reference page leads with ICP scoring and
  says "company enrichment" for the rest.
- `/api/monitoring/` (website monitoring API, reference) and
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
