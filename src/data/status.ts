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
import { SITE } from './site';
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
 * Which monitors run today, in a few sentences: "Page monitors run today. Feed,
 * job-board and website monitors can be saved, but they do not run yet." Search
 * monitors get a sentence of their own. Empty once every kind runs.
 */
export function monitorStatus(): string {
  const kinds = Object.keys(MONITOR_KINDS) as MonitorKind[];
  const pending = kinds.filter((k) => PENDING_MONITORS.includes(k));
  if (pending.length === 0) return '';
  const list = new Intl.ListFormat('en-GB', { type: 'conjunction' });
  const name = (some: MonitorKind[]) => {
    const text = list.format(some.map((k) => MONITOR_KINDS[k]));
    return `${text[0].toUpperCase()}${text.slice(1)}`;
  };
  const running = kinds.filter((k) => !pending.includes(k));
  const savable = pending.filter((k) => k !== 'search');
  return [
    running.length > 0 ? `${name(running)} monitors run today.` : '',
    savable.length > 0 ? `${name(savable)} monitors can be saved, but they do not run yet.` : '',
    // The API refuses to save one (SEARCH_NOT_CONFIGURED) while the service's own search is off.
    pending.includes('search')
      ? `Search monitors do not run yet${savable.length > 0 ? ' either' : ''}, and can be saved only while ${SITE.name}'s own search is switched on.`
      : '',
  ]
    .filter(Boolean)
    .join(' ');
}

// A typo fails the build.
PENDING_TOOLS.forEach(tool);
