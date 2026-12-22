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
| `/` | lead intelligence for AI agents | lead intelligence API, MCP server for sales, AI agent CRM, CRM API for AI agents | Understand what the product is and whether it fits |
| `/how-it-works/` | how klozq works | agent tool loop, MCP architecture, data provenance, fill-only upserts | Evaluate the mechanism before trying it |
| `/get-started/` | get started with klozq | MCP server setup, sales agent quickstart, ICP scoring, API key scopes | Go from an API key to the first scored lead, or judge the effort |
| `/security/` | klozq security | tenant isolation, API key hashing, SSRF protection, robots.txt compliance, privacy erase | Security review before adoption |
| `/about/` | about klozq | agent-first software, lead intelligence, early access | Why it exists and where it stands now |
| `/faq/` | klozq FAQ | hosted service, MCP clients, data access, pricing, robots.txt, multi-tenant | Quick answers before committing |
| `/early-access/` | klozq early access | request access, early release | Ask for access |
| `/privacy/` | klozq privacy policy | (none) | Legal reference |
| `/terms/` | klozq terms of use | (none) | Legal reference |

`/thanks/` and `/404` are noindex and target nothing.

## Features

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/features/` | lead intelligence platform | AI prospecting tools, sales agent tools, MCP tools for sales | Compare capabilities |
| `/features/lead-sourcing/` | AI lead sourcing | find companies with AI, capture_company, upsert_leads, prospect lists with evidence | Find new accounts with an agent |
| `/features/lead-enrichment/` | lead enrichment API | enrich_from_website, add_enrichment, ICP scoring, evaluate_icp, technographics | Enrich and score records programmatically |
| `/features/signal-monitoring/` | sales signal monitoring | website change monitoring, job board monitoring, watch_accounts, signal triage | Watch accounts for timing signals |
| `/features/competitive-intelligence/` | AI competitive intelligence | competitor battlecards, incumbent detection, win/loss report, save_research | Track competitors and incumbents |
| `/features/agent-crm/` | CRM for AI agents | convert_lead, save_opportunity, log_activity, get_report, pipeline report | A CRM an agent can operate |

## Integrations and reference

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/integrations/` | MCP server for sales | MCP integrations, remote MCP server, agent framework integration | Check that their agent can connect |
| `/integrations/claude-code/` | Claude Code lead generation | claude mcp add, .mcp.json, Claude Code MCP server, slash command prompts | Set up Claude Code |
| `/integrations/claude-desktop/` | Claude custom connector | claude.ai connector, Claude Desktop MCP, remote MCP connector | Set up claude.ai or Claude Desktop |
| `/integrations/claude-api/` | Claude API MCP connector | Messages API mcp_servers, mcp_toolset, Anthropic SDK MCP | Call it from their own code |
| `/integrations/rest-api/` | OpenAPI tools for AI agents | REST tools, function calling, openapi-tools.json, agent framework | Use it without MCP |
| `/tools/` | MCP tools reference | MCP tool list, API key scopes, MCP prompts | Look up a tool |

## Use cases

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/use-cases/` | AI prospecting use cases | AI SDR alternative, agent prospecting workflows | See who it is for |
| `/use-cases/founder-led-sales/` | founder-led sales | founder prospecting, Claude for sales, lightweight CRM | Sell while building |
| `/use-cases/gtm-engineering/` | GTM engineering | GTM engineer tools, agent workflows, CRM change log API | Build agent workflows over the API and MCP |
| `/use-cases/agencies/` | lead generation for agencies | multi-client prospecting, tenant per client, agency CRM | Prospect for several clients safely |

## Blog

| Route | Primary keyword | Supporting terms | Intent |
|---|---|---|---|
| `/blog/` | AI agents for B2B sales | AI prospecting guides, MCP for sales | Browse the writing |
| `/blog/agent-native-crm/` | agent-native CRM | AI-native CRM, CRM for agents, MCP CRM | Definition (informational) |
| `/blog/source-b2b-leads-with-claude/` | source B2B leads with Claude | Claude prospecting, MCP lead generation, ICP scoring | How-to (informational) |
| `/blog/buying-signals-to-monitor/` | buying signals | intent signals, hiring signals, pricing page changes, website monitoring | Which signals matter (informational) |
| `/blog/safe-web-access-for-ai-agents/` | safe web access for AI agents | SSRF protection, prompt injection, robots.txt for bots, untrusted content | Security how-to (informational) |

## Overlaps to keep apart

- `/features/signal-monitoring/` (sales signal monitoring, product intent) and
  `/blog/buying-signals-to-monitor/` (buying signals, informational): the post
  explains which signals matter and links to the feature page for the how.
- `/features/agent-crm/` (CRM for AI agents) and `/blog/agent-native-crm/`
  (agent-native CRM): the post defines the category; the feature page sells
  the product. Each links to the other.
- `/security/` (klozq security) and `/blog/safe-web-access-for-ai-agents/`
  (safe web access for AI agents): the post covers the problem in general;
  the security page documents what this product does.
- `/integrations/` (MCP server for sales) versus the four guides: the hub
  compares the options; each guide owns its client name.
- `/` (lead intelligence for AI agents) and `/features/` (lead intelligence
  platform): the home page says what the product is; the hub compares the five
  jobs. Keep "for AI agents" out of the hub's title.
- `/integrations/claude-code/` (Claude Code lead generation, setup) and
  `/blog/source-b2b-leads-with-claude/` (source B2B leads with Claude, how-to):
  the guide connects the client, the post teaches the loop.
