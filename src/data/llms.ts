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
import { SITE } from './site';
import { PENDING_MONITORS, PENDING_TOOLS, monitorStatus } from './status';

const N = SITE.name;
const list = new Intl.ListFormat('en-GB', { type: 'conjunction' });
const unfinished = PENDING_TOOLS.length > 0 || PENDING_MONITORS.length > 0;

export const LLMS = {
  summary: `${N} is a lead-intelligence API with a built-in CRM, made for AI agents. Claude connects over MCP; any other agent harness connects over MCP or REST. It is a hosted service that runs on AWS: there is nothing to install, and agents connect with an API key. Status: early access, in active development.${unfinished ? ' This file describes the full design; some of the tools and monitor kinds in it are still being finished.' : ''}`,

  principle: `The agent brings the reasoning. ${N} brings the hands and the memory: safe web access, durable storage with provenance, monitoring that runs without the agent, and CRM workflows and reports.`,

  status: [
    'Early access, in active development. Not generally available.',
    PENDING_TOOLS.length > 0 ? `Tools still being finished: ${list.format(PENDING_TOOLS)}.` : '',
    monitorStatus(),
  ]
    .filter(Boolean)
    .join(' '),

  whatItDoes: [
    'Source leads: the user says who they are looking for and the agent searches the web for them, with its own search or with find_companies, which returns only new companies; lookup_domains skips the ones already stored; capture_company analyzes a website, then stores, enriches, ICP-scores and optionally lists the company in one call; upsert_leads adds people, who auto-link to their company account by domain; lists keep a reason and evidence for each member.',
    'Enrich: enrich_from_website reads technologies, key pages, feeds, job boards, hiring and incumbent competitors from a website; find_emails looks up a work email through Findymail from a name and a company and says whether it was verified; add_enrichment stores data from the agent or a provider with sources, confidence and a merge policy; ICP profiles score accounts and leads, and evaluate_icp explains a score.',
    'Monitor: page, feed, job-board, search and website monitors run daily or weekly, pages and feeds also hourly, even when no agent is running (a dispatcher checks for due monitors every 10 minutes); changes become signals such as funding, leadership change, hiring, pricing change, product launch and tech change, triaged with list_signals and update_signal; watch_accounts sets up monitors for up to 10 accounts at a time.',
    'Competitive research: competitor records with detection rules, incumbent detection on prospect websites, research notes and battlecards with revisions and sources (save_research), and a competitors win/loss report.',
    'CRM: accounts, contacts, leads, opportunities with stage rules and stage history, activities and timelines, lead conversion (convert_lead), and reports through get_report: pipeline, lead_funnel, competitors, pipeline_changes and signal_digest.',
    'Storage: one multi-tenant DynamoDB table with sources on records, enrichment history and a change log you can read back (GET /v1/changes); page snapshots in S3. Agent writes are fill-only by default, and every result reports what happened to each item (created, updated, unchanged, conflict, suppressed and so on).',
    'Interfaces: 37 MCP tools and 5 prompts (prospect_for_icp, find_people_at_account, account_deep_dive, competitor_battlecard, triage_signals). A key only sees the tools its scopes allow. REST tools (GET /v1/tools, POST /v1/tools/{name}) and OpenAPI documents (/v1/openapi.json, /v1/openapi-tools.json) serve any other framework.',
    `Connects to Claude Code, to claude.ai and Claude Desktop through a custom connector, and to any agent framework through REST tools and OpenAPI. The MCP connector in the Claude Messages API is a beta at Anthropic, and using a ${N} key as its token is untested.`,
    `Built serverless on AWS and run by ${N}: API Gateway HTTP API, one Lambda for REST and MCP, one DynamoDB table, S3, SQS and scheduled monitor workers. Each customer is a separate tenant. The agent's model is billed by its own provider.`,
    'Security: the tenant always comes from the verified API key; keys are random 256-bit secrets stored only as SHA-256 hashes, compared in constant time, scoped (read, write, web, delete, admin) and expiring (180 days by default); web fetches reach public http(s) on standard ports only, with DNS checked before every connection and redirect, size and time caps, and robots.txt always honored.',
  ],

  whatItDoesNot: [
    `No self-hosting: ${N} runs the service, and you connect with an API key. No published pricing yet.`,
    'No JavaScript rendering: pages are fetched as HTML.',
    'No guessed email addresses and no sending: find_emails looks an address up and says whether it was verified. Website analysis reports the addresses a site publishes as mailto links or in its structured data, and picks only role addresses such as sales@ out of page text. A stored page snapshot keeps the page as it was.',
    'No LinkedIn: it is blocked by name, even behind a redirect. Nothing behind a login either: the fetcher never signs in and sends no cookies.',
    'No server-side LLM calls: the agent does the thinking.',
    'No OAuth for MCP clients yet: clients send an API key header today.',
    `web_search is listed only while ${N}'s own search is switched on; without it, agents use their own search.`,
  ],
} as const;
