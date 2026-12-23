// The numbers of the study in /blog/what-company-websites-tell-you/: what an
// AI agent found on the websites of 30 B2B software companies, read with the
// product on 23 December 2026. The post has the method, the mistakes and the
// limits. The counts live here so that the post's table and the home page
// cannot drift apart.
//
// These are counts from one run on one day. Change them only for a new run,
// and give the post a new date then. Never round them up or leave out the two
// websites that could not be read.

export const WEBSITE_STUDY = {
  /** The post that reports it. */
  slug: 'what-company-websites-tell-you',
  /** The day the websites were read, YYYY-MM-DD. */
  date: '2026-12-23',
  /** Websites in the study. */
  websites: 30,
  /** Websites that could be read. Every count below is out of this number. */
  read: 28,
  /** Each fact, the number of websites the reader found it on, and what it is good for. Most common first. */
  facts: [
    ['Links to social profiles', 28, 'Finding the company elsewhere'],
    ['A description of what they do', 27, 'Sorting a list'],
    ['Phone number', 21, 'Calling the main line'],
    ['Email address', 18, 'Reaching a team, not a person'],
    ['Careers page', 14, 'Plans and tools'],
    ['Customer stories', 13, 'Who they sell to'],
    ['News or blog feed', 12, 'Following what changes'],
    ['Postal address', 10, 'Country and region'],
    ['Pricing page', 9, 'How they sell'],
    ['CRM or marketing automation tool', 7, 'Tools that touch the website'],
    ['Security or trust page', 5, 'Whether they sell to larger companies'],
    ['Founding year', 5, 'Background'],
    ['Open roles in a readable job board', 3, "What they're hiring for today"],
    ['Number of employees', 1, 'Company size'],
  ],
} as const;

export type StudyFact = (typeof WEBSITE_STUDY.facts)[number][0];

/** On how many of the websites the reader found a fact. A name that is not in the table stops the build. */
export function foundOn(fact: StudyFact): number {
  const row = WEBSITE_STUDY.facts.find(([name]) => name === fact);
  if (!row) throw new Error(`[study] no fact "${fact}" in src/data/study.ts`);
  return row[1];
}
