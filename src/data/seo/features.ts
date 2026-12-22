// SEO entries for the Features hub and its five feature pages.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const featuresSEO: SEOMap = {
  '/features/': {
    title: 'Lead intelligence platform: five jobs, side by side',
    description: `${N} is a lead intelligence platform for agents: source, enrich, monitor, research competitors and run the CRM, with the tools and limits of each job.`,
    primaryKeyword: 'lead intelligence platform',
    keywords: ['AI prospecting tools', 'sales agent tools', 'MCP tools for sales'],
    section: 'Features',
    linkText: 'Features',
    llms: 'the five jobs side by side (lead sourcing, lead enrichment, signal monitoring, competitive intelligence, the agent CRM): what to ask for, what lands on the shared record, the tools behind each, and the five built-in prompts',
    og: 'Five jobs your agent can hand off.',
    updated: '2026-12-22',
  },
  '/features/lead-sourcing/': {
    title: 'AI lead sourcing from one plain English sentence',
    description:
      `AI lead sourcing from one sentence: your agent finds the companies on the web, and ${N} skips the ones you have, then scores and shortlists the rest.`,
    primaryKeyword: 'AI lead sourcing',
    keywords: ['find companies with AI', 'capture_company', 'upsert_leads', 'prospect lists with evidence'],
    section: 'Lead sourcing',
    linkText: 'Lead sourcing',
    llms: 'the user describes the companies they want and the agent finds them on the web; then lookup_domains (skip known companies), capture_company (analyze, store, enrich, ICP-score and list in one call), upsert_leads (up to 25 people per call, matched by email, LinkedIn URL or name and company, auto-linked to accounts by domain), lists with a reason and evidence per member, and the prospect_for_icp and find_people_at_account prompts',
    og: 'Say who you want. Get a scored shortlist.',
    updated: '2026-12-22',
  },
  '/features/lead-enrichment/': {
    title: 'Lead enrichment API with sources and ICP scoring',
    description:
      'A lead enrichment API for data from websites or any provider. Every entry keeps its sources and confidence, and each ICP score explains itself.',
    primaryKeyword: 'lead enrichment API',
    keywords: ['enrich_from_website', 'work email finder', 'add_enrichment', 'ICP scoring', 'technographics'],
    section: 'Lead enrichment',
    linkText: 'Lead enrichment',
    llms: 'enrich_from_website (technologies, key pages, feeds, job boards, hiring, incumbent competitors), find_emails (a work email from a name and a company, verified or not, looked up through Findymail), add_enrichment (agent or provider data with sources, confidence and a merge policy: fill, prefer_confident, overwrite or skip), and ICP profiles with explainable scores, coverage and tiers through evaluate_icp',
    og: 'Enrichment that keeps its sources.',
    updated: '2026-12-22',
  },
  '/features/signal-monitoring/': {
    title: 'Sales signal monitoring that runs without your agent',
    description:
      'Sales signal monitoring for pages, feeds, job boards, searches and websites, on a schedule and without an agent. See what counts as a signal.',
    primaryKeyword: 'sales signal monitoring',
    keywords: ['website change monitoring', 'job board monitoring', 'watch_accounts', 'signal triage'],
    section: 'Signal monitoring',
    linkText: 'Signal monitoring',
    llms: 'page, feed, job-board, search and website monitors that run daily or weekly, pages and feeds also hourly, without an agent, and which kinds run today; the rules that keep noise down; signal types and strengths; triage with list_signals and update_signal, from an agent or from your own job (no alerts or webhooks yet); watch_accounts for up to 10 accounts at a time; current limits',
    og: 'Monitors that keep watching when your agent stops.',
    updated: '2026-12-22',
  },
  '/features/competitive-intelligence/': {
    title: 'AI competitive intelligence with sourced battlecards',
    description:
      'AI competitive intelligence with evidence: spot the competitors your prospects already use, keep sourced battlecards, and see where you win and lose.',
    primaryKeyword: 'AI competitive intelligence',
    keywords: ['competitor battlecards', 'incumbent detection', 'win/loss report', 'save_research'],
    section: 'Competitive intelligence',
    linkText: 'Competitive intelligence',
    llms: 'competitor records with detection rules (detectAs: domain, keyword, technology), incumbent detection on prospect websites, research notes and battlecards with revisions and sources (save_research), the competitor_battlecard prompt and the competitors win/loss report',
    og: 'Know who you are up against before the first call.',
    updated: '2026-12-22',
  },
  '/features/agent-crm/': {
    title: 'A CRM for AI agents: accounts, deals and reports',
    description:
      'A CRM for AI agents: fill-only writes, a status for every item, stage rules with history, lead conversion in one transaction and five built-in reports.',
    primaryKeyword: 'CRM for AI agents',
    keywords: ['convert_lead', 'save_opportunity', 'log_activity', 'get_report', 'pipeline report'],
    section: 'Agent CRM',
    linkText: 'Agent CRM',
    llms: 'the built-in CRM: accounts, contacts, leads, opportunities with stage rules and stage history, activities and timelines, convert_lead, lists, reports (pipeline, lead_funnel, competitors, pipeline_changes, signal_digest), the change log you read back with GET /v1/changes, how writes behave for agents (fill-only, per-item status, idempotency), and what is not there (a web app, webhooks, email sending, custom pipelines)',
    og: 'A CRM your agent can actually work in.',
    updated: '2026-12-22',
  },
};
