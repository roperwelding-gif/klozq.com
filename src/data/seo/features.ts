// SEO entries for the Features hub and the six feature pages.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const featuresSEO: SEOMap = {
  '/features/': {
    title: 'Lead intelligence software features, with examples',
    description: `${N} is lead intelligence software for AI agents. See its six features, what you get from each one and an example of what to ask your agent.`,
    primaryKeyword: 'lead intelligence software',
    keywords: ['lead intelligence platform', 'AI prospecting tools', 'sales agent tools', 'MCP tools for sales'],
    section: 'Features',
    linkText: 'Features',
    llms: 'the six features (live web intelligence, lead sourcing, web scraping and crawling, lead enrichment, signal monitoring and competitive intelligence) with an example question for each',
    og: 'Lead intelligence software features',
    updated: '2026-12-23',
  },
  '/features/live-web-intelligence/': {
    title: 'Live web data for AI agents, with sources and dates',
    description: `Live web data for AI agents. ${N} reads company websites, prices, open roles and news when your agent asks, and adds the link and the date to each answer.`,
    primaryKeyword: 'live web data for AI agents',
    keywords: ['live web intelligence', 'web context for AI agents', 'company research with Claude', 'sales call briefing'],
    section: 'Live web intelligence',
    linkText: 'Live web intelligence',
    llms: 'what an agent gets when it reads a page or a company website, example questions, how this compares with a web search, and how current pages, search results, signals and page copies are',
    og: 'Live web data for AI agents',
    updated: '2026-12-23',
  },
  '/features/lead-sourcing/': {
    title: 'AI lead sourcing for companies not in your CRM',
    description: `AI lead sourcing from the web. ${N} finds companies by description, technology, job ad or place that aren't in your CRM yet, and scores each one.`,
    primaryKeyword: 'AI lead sourcing',
    keywords: ['AI prospect list building', 'find companies with AI', 'exclude CRM companies from search', 'find_companies', 'lookalike companies', 'local business leads', 'companies by technology'],
    section: 'Lead sourcing',
    linkText: 'Lead sourcing',
    llms: 'how an agent finds new companies and adds them to a CRM, where leads can come from (a web search, companies like a customer, Google Maps, the technology on a website, job ads, a research job with its own columns, exhibitor lists, directories, customer pages, files or the search of the agent itself), what you get for each company, and the limits',
    og: 'AI lead sourcing from the web',
    updated: '2026-12-23',
  },
  '/features/web-scraping/': {
    title: 'Web scraping API for AI agents, with a site crawler',
    description: `A web scraping API for AI agents. ${N} opens JavaScript pages and PDFs, crawls whole websites and returns clean text, rows of data or screenshots.`,
    primaryKeyword: 'web scraping API for AI agents',
    keywords: ['web scraping and crawling', 'website crawler API', 'scrape JavaScript pages', 'scrape_page', 'crawl_site'],
    section: 'Web scraping and crawling',
    linkText: 'Web scraping and crawling',
    llms: 'everything an agent can do with one page (JavaScript, clicks, files, its own fields, nine formats) and with a whole website, the settings of a crawl, the MCP tools and REST endpoints with two examples, and the pages that are never read',
    og: 'Web scraping API for AI agents',
    updated: '2026-12-23',
  },
  '/features/lead-enrichment/': {
    title: 'Lead enrichment API with work emails and fit scores',
    description:
      'A lead enrichment API that turns a website into a company profile, finds people, work emails and company size, and gives each lead a fit score.',
    primaryKeyword: 'lead enrichment API',
    keywords: ['analyze_company', 'work email finder', 'find people by job title', 'company size data', 'ICP scoring', 'evaluate_icp', 'technographics'],
    section: 'Lead enrichment',
    linkText: 'Lead enrichment',
    llms: 'what a company profile contains, how people, work emails, phone numbers, company size, revenue, funding and search traffic are looked up, how the fit score, its tiers and its coverage work, and one API call with its answer',
    og: 'Lead enrichment API for companies and people',
    updated: '2026-12-23',
  },
  '/features/signal-monitoring/': {
    title: 'Sales signal monitoring for websites, jobs and news',
    description: `Sales signal monitoring for company websites, job boards and news. ${N} checks them on a schedule, and your agent can ask what's new at any time.`,
    primaryKeyword: 'sales signal monitoring',
    keywords: ['sales signals', 'signal-based selling tools', 'website change monitoring', 'job board monitoring', 'watch_companies', 'signal triage'],
    section: 'Signal monitoring',
    linkText: 'Signal monitoring',
    llms: 'the five kinds of monitors and how often they run, watching up to ten companies at once, how false alarms are avoided, the types of signals, and the limits',
    og: 'Sales signal monitoring on a schedule',
    updated: '2026-12-23',
  },
  '/features/competitive-intelligence/': {
    title: 'AI competitive intelligence and sales battlecards',
    description: `AI competitive intelligence for sales. ${N} shows which competitors a company seems to use, follows what they change and helps you build battlecards.`,
    primaryKeyword: 'AI competitive intelligence',
    keywords: ['competitor battlecards', 'incumbent detection', 'competitor website monitoring', 'competitor pricing changes'],
    section: 'Competitive intelligence',
    linkText: 'Competitive intelligence',
    llms: "how to see which of your competitors a company already uses, how to follow a competitor's prices, release notes and customers, and how an agent builds a battlecard with sources",
    og: 'AI competitive intelligence for sales teams',
    updated: '2026-12-23',
  },
};
