// What the product cannot do yet, checked against its code (gtm-sales-api
// src/modules/*/tools.ts and src/modules/monitors/kinds.ts). The site describes
// the whole design, so every page that leans on an unfinished part says so.
//
// When a tool or a monitor kind is finished, take it off its list here: the
// marks in the tool reference and the monitor sentence follow by themselves.
// Other pages describe the state in their own words. Each of those places has a
// comment that starts with "STATUS", so this finds them all:
//   grep -rn "STATUS" src
// Change them in the same commit.
import { tool } from './tools';

/** Tools in the design that the product does not offer yet. */
export const PENDING_TOOLS: readonly string[] = [
  'capture_company',
  'enrich_from_website',
  'watch_accounts',
  'convert_lead',
  'erase_person',
];

type MonitorKind = 'page' | 'feed' | 'jobs' | 'search' | 'website';

/** Monitor kinds that can be saved but do not run yet. */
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
 * Which monitors run today, as two sentences: "Page monitors run today. Feed,
 * job-board, search and website monitors can be saved, but they do not run
 * yet." Empty once every kind runs.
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
  return [
    running.length > 0 ? `${name(running)} monitors run today.` : '',
    `${name(pending)} monitors can be saved, but they do not run yet.`,
  ]
    .filter(Boolean)
    .join(' ');
}

// A typo fails the build.
PENDING_TOOLS.forEach(tool);
