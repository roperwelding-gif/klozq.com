// /robots.txt, generated so the Sitemap line always follows SITE_URL.
// Policy: nobody is kept out. Every crawler, fetcher and agent may read every
// page, and no crawl delay is asked for. The crawlers in src/data/crawlers.ts
// are welcomed by name as well, each with the same rule as everyone else.
// There is deliberately no public/robots.txt.
//
// The shape is the one that every parser we tried reads the same way, old ones
// included. Keep it when you change this file:
//   - The first line is a comment. Comments stand on lines of their own and
//     hold no colon, so no parser can read a rule into one.
//   - A group is its `User-agent` lines, then its rule, then one blank line.
//     Nothing stands between the names of a group: a blank line there makes
//     some parsers drop the names above it.
//   - Every group holds the one rule below and nothing else. A group with a
//     name replaces the `*` group for that crawler, so the rules must not differ.
//   - Only `User-agent`, `Allow` and `Sitemap` lines. Some parsers end a group
//     at a line they do not know, and `Crawl-delay` only slows a crawler down.
//   - The `Sitemap` line is the last line of the file. DEPLOY.md, step 6,
//     reads it with `tail -1`.
// scripts/check-seo.mjs fails the build when the built file breaks one of these.
import type { APIRoute } from 'astro';
import { CRAWLER_GROUPS, crawlerProblems, isRobotsComment } from '~/data/crawlers';
import { SITE } from '~/data/site';

/** The one rule of every group. */
const RULE = 'Allow: /';

// The name of the host, without a port: a port would bring a colon into the comment.
const host = new URL(SITE.url).hostname;

const HEADER = [
  isRobotsComment(host) ? `robots.txt of ${host}` : 'robots.txt of this website',
  'Every crawler, fetcher and agent may read every page of this website.',
  'Nothing is disallowed and no crawl delay is asked for.',
  'The crawlers named below get the same rule as everyone else.',
  'A summary of the website for language models is at /llms.txt',
];

export const GET: APIRoute = () => {
  const problems = [
    ...crawlerProblems().map((problem) => `src/data/crawlers.ts: ${problem}`),
    ...HEADER.filter((line) => !isRobotsComment(line)).map(
      (line) => `HEADER in src/pages/robots.txt.ts: the comment "${line}" may hold only plain letters, digits, spaces and , . ( ) ' / _ -`,
    ),
  ];
  if (problems.length > 0) {
    throw new Error(`robots.txt:\n  - ${problems.join('\n  - ')}`);
  }

  const lines = [...HEADER.map((line) => `# ${line}`), '', '# Everyone', 'User-agent: *', RULE, ''];
  for (const group of CRAWLER_GROUPS) {
    lines.push(`# ${group.title}`, ...group.agents.map((agent) => `User-agent: ${agent}`), RULE, '');
  }
  lines.push(`Sitemap: ${SITE.url}/sitemap.xml`, '');

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
