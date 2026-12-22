// SEO entries for the Features hub, the live web intelligence page and the five jobs built on it.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const featuresSEO: SEOMap = {
  '/features/': {
    title: 'Lead intelligence platform: five jobs, side by side',
    description: `${N} is a lead intelligence platform for agents: source, scrape and crawl, enrich, monitor and research competitors, with the tools for each job.`,
    primaryKeyword: 'lead intelligence platform',
    keywords: ['AI prospecting tools', 'sales agent tools', 'MCP tools for sales'],
    section: 'Features',
    linkText: 'Features',
    llms: 'the five jobs side by side (lead sourcing, web scraping and crawling, lead enrichment, signal monitoring, competitive intelligence): what to ask for, what comes back, the tools behind each, and the five built-in prompts; the live web intelligence all five are built on; the agent puts the results in the CRM',
    og: 'Five jobs your agent can hand off.',
    updated: '2026-12-22',
  },
  '/features/live-web-intelligence/': {
    title: 'Live web intelligence and context for AI agents',
    description:
      'Live web intelligence for AI agents: company websites, prices, open roles and news, read when your agent asks, with the link and the date to check it.',
    primaryKeyword: 'live web intelligence',
    keywords: ['live web data for AI agents', 'web context for AI agents', 'company research with Claude', 'sales call briefing'],
    section: 'Live web intelligence',
    linkText: 'Live web intelligence',
    llms: 'what the five jobs are built on: the public web, read at the moment an agent asks and handed over as context, with the address and the time; what an agent knows from its model and from the CRM, and what the web adds; what this adds to an agent that already has a web search (whole pages, whole websites, a profile of each company, what changed, the ICP profile); one complete fetch_page result; how fresh each kind of information is (read for the question, searched in an index, as of the last check of a monitor, or a copy that can be up to 30 days old); and what live does not mean',
    og: 'Know what changed before you call.',
    updated: '2026-12-22',
  },
  '/features/lead-sourcing/': {
    title: 'AI lead sourcing from one plain English sentence',
    description: `AI lead sourcing from one sentence: ${N} finds companies on the web, leaves out the ones in your CRM, and scores the rest, with a source for each one.`,
    primaryKeyword: 'AI lead sourcing',
    keywords: ['find companies with AI', 'exclude CRM companies from search', 'find_companies', 'prospect lists with evidence'],
    section: 'Lead sourcing',
    linkText: 'Lead sourcing',
    llms: 'the user describes the companies they want; the agent looks up who is already in the CRM and passes those domains along; find_companies returns new companies with a website, a description and the source, or the agent uses its own search; lists and directories can be scraped into rows; analyze_company and evaluate_icp turn a website into a scored profile; people come from public team pages, with a work email from find_emails; the prospect_for_icp and find_people_at_company prompts; the agent adds the best ones to the CRM',
    og: 'Say who you want. Get a scored shortlist.',
    updated: '2026-12-22',
  },
  '/features/web-scraping/': {
    title: 'Web scraping and crawling API for AI agents',
    description:
      'Web scraping and crawling for AI agents: open JavaScript pages, read PDFs, map or crawl a whole site, and get clean markdown with a source to cite.',
    primaryKeyword: 'web scraping and crawling',
    keywords: ['web scraping API for AI agents', 'website crawler API', 'scrape JavaScript pages', 'scrape_page', 'crawl_site'],
    section: 'Web scraping and crawling',
    linkText: 'Web scraping and crawling',
    llms: 'scrape_page (one page in a real browser: JavaScript, clicks, typing, scrolling and waiting; markdown, HTML, links, images, contact details, a screenshot or fields defined with CSS selectors; PDF and Office files), map_site (list the pages of a site), crawl_site (a whole site, a section or a list of pages, with a page limit, depth and path filters), get_crawl (progress, pages, failures), and fetch_page for plain pages; the REST calls behind them; a copy of each page kept for 30 days, so long pages can be read in parts; robots.txt always honored, LinkedIn and logins out of reach, and no AI model in the scraping',
    og: 'Read one page, or the whole website.',
    updated: '2026-12-22',
  },
  '/features/lead-enrichment/': {
    title: 'Lead enrichment API with sources and ICP scoring',
    description: 'A lead enrichment API that reads company websites and looks up work emails. Every fact comes with its source, and each ICP score explains itself.',
    primaryKeyword: 'lead enrichment API',
    keywords: ['analyze_company', 'work email finder', 'ICP scoring', 'evaluate_icp', 'technographics'],
    section: 'Lead enrichment',
    linkText: 'Lead enrichment',
    llms: 'analyze_company (technologies, key pages, feeds, job boards, open roles, contact points, competitors in use), find_emails (a work email from a name and a company, verified or not), and ICP profiles with explainable scores, coverage and tiers through evaluate_icp; the answers go to the agent, which fills the gaps in the CRM',
    og: 'Enrichment that keeps its sources.',
    updated: '2026-12-22',
  },
  '/features/signal-monitoring/': {
    title: 'Sales signal monitoring that runs without your agent',
    description:
      'Sales signal monitoring for pages, feeds, job boards, searches and websites, on a schedule and without an agent. See what counts as a signal.',
    primaryKeyword: 'sales signal monitoring',
    keywords: ['website change monitoring', 'job board monitoring', 'watch_companies', 'signal triage'],
    section: 'Signal monitoring',
    linkText: 'Signal monitoring',
    llms: 'page, feed, job-board, search and website monitors that run daily or weekly, pages and feeds also hourly, without an agent, and which kinds run today; the rules that keep noise down; signal types and strengths; triage with list_signals and update_signal, from an agent or from your own job (no alerts or webhooks yet); watch_companies for up to 10 companies at a time; current limits',
    og: 'Monitors that keep watching when your agent stops.',
    updated: '2026-12-22',
  },
  '/features/competitive-intelligence/': {
    title: 'AI competitive intelligence with sourced battlecards',
    description:
      'AI competitive intelligence with evidence: spot the competitors your prospects already use, keep sourced battlecards and watch what rivals change.',
    primaryKeyword: 'AI competitive intelligence',
    keywords: ['competitor battlecards', 'incumbent detection', 'competitor website monitoring', 'competitor pricing changes'],
    section: 'Competitive intelligence',
    linkText: 'Competitive intelligence',
    llms: 'competitors named in the ICP profile, so every company analysis says which of them a prospect already uses; scraping and crawling a competitor site, such as its pricing, documentation and changelog; monitors on their pages; and the competitor_battlecard prompt, which builds a battlecard with a source for each point',
    og: 'Know who you are up against before the first call.',
    updated: '2026-12-22',
  },
};
