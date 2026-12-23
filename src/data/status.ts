// What the product cannot do yet, checked against its code (gtm-sales-api
// src/modules/*/tools.ts and src/modules/monitors/kinds.ts). The site describes
// the whole design, so every page that leans on an unfinished part says so.
//
// When a tool or a monitor kind is finished, take it off its list here. The
// marks in the tool reference and the sentences on the pages (stillBeingFinished
// and monitorStatus) follow by themselves. A few texts name the state in their
// own words. Each has a comment that starts with "STATUS", so this finds them:
//   grep -rn "STATUS" src
// Change them in the same commit.
import { tool } from './tools';

/** Tools in the design that the product does not offer yet. */
export const PENDING_TOOLS: readonly string[] = [
  'find_companies',
  'scrape_page',
  'map_site',
  'crawl_site',
  'get_crawl',
  'find_emails',
  'get_icp_profile',
  'watch_companies',
  'list_monitors',
  'find_lookalikes',
  'find_local_businesses',
  'find_companies_by_tech',
  'find_hiring_companies',
  'enrich_company',
  'get_search_traffic',
  'find_people',
  'find_phones',
  'ask_web',
  'research_leads',
  'get_usage',
];

type MonitorKind = 'page' | 'feed' | 'jobs' | 'search' | 'website';

/** Monitor kinds that do not run yet. They can be saved, search only while the service's own search is on. */
export const PENDING_MONITORS: readonly MonitorKind[] = ['feed', 'jobs', 'search', 'website'];

const MONITOR_KINDS: Record<MonitorKind, string> = {
  page: 'page',
  feed: 'feed',
  jobs: 'job-board',
  search: 'search',
  website: 'website',
};

export const isPending = (name: string) => PENDING_TOOLS.includes(name);

/**
 * One short sentence for a page that leans on unfinished tools, and '' once
 * they are ready:
 *   stillBeingFinished('Scraping and crawling are', ['scrape_page', 'crawl_site'])
 *   gives "Scraping and crawling are still being finished."
 * Without arguments it is about the product as a whole.
 */
export function stillBeingFinished(subject = 'Some tools are', tools?: readonly string[]): string {
  // tool() throws on a name that does not exist, so a typo fails the build.
  const pending = tools ? tools.filter((name) => isPending(tool(name).name)).length : PENDING_TOOLS.length + PENDING_MONITORS.length;
  return pending > 0 ? `${subject} still being finished.` : '';
}

/**
 * Which monitors work: "Page monitors already work. The other kinds are still
 * being finished." Empty once every kind works.
 */
export function monitorStatus(): string {
  const kinds = Object.keys(MONITOR_KINDS) as MonitorKind[];
  const running = kinds.filter((k) => !PENDING_MONITORS.includes(k));
  if (running.length === kinds.length) return '';
  if (running.length === 0) return 'Monitors are still being finished.';
  const text = new Intl.ListFormat('en-GB', { type: 'conjunction' }).format(running.map((k) => MONITOR_KINDS[k]));
  return `${text[0].toUpperCase()}${text.slice(1)} monitors already work. The other kinds are still being finished.`;
}
