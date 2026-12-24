// What the demo on the home page shows (src/components/CompanyDemo.astro): the
// sample profiles a visitor can choose, the example that stands there until
// the first answer, and the shape of an answer.

/**
 * The sample profiles. A visitor has no ICP profile, so the product scores the
 * company against each of these, and the visitor picks the one to look at. They
 * are made up. The product's code has their criteria, with the same ids and
 * words (src/modules/demo/profiles.ts in the GTM-API repository). Every profile
 * here needs one there: README.md, "The demo on the home page".
 */
export const DEMO_PROFILES = [
  {
    id: 'software',
    name: 'B2B software',
    description: 'Software companies with 20 to 500 people in North America or Europe that raised money and are hiring.',
  },
  {
    id: 'agencies',
    name: 'Marketing agencies',
    description: 'Marketing and advertising agencies with 10 to 200 people in North America or Europe.',
  },
  {
    id: 'fintech',
    name: 'Fintech',
    description: 'Financial technology companies with 10 to 1,000 people that raised a seed round or more.',
  },
] as const;

/** A score as the API returns it. `match` is null when nothing is known for the criterion. */
export interface DemoScore {
  score: number;
  tier: 'A' | 'B' | 'C' | 'D' | 'insufficient_data';
  coverage: number;
  criteria: Array<{ name: string; weight: number; match: number | null; reason: string }>;
}

/** The facts of the company card, in this order. An answer fills them by `id`. */
export type DemoFact = 'industry' | 'employees' | 'location' | 'founded' | 'funding' | 'jobs';

/**
 * The example: the invented company of the API reference
 * (src/data/api/enrichment.ts), so keep the two alike. Its scores are what the
 * product's own scoring gives for these facts and the three samples, with the
 * reasons as src/scripts/demo.ts words them.
 */
export const DEMO_EXAMPLE = {
  name: 'Fernlight Freight',
  domain: 'fernlight.example',
  description: 'Dock planning software for carriers',
  facts: [
    { id: 'industry', label: 'Industry', value: 'Software Development' },
    { id: 'employees', label: 'Employees', value: '51 to 200' },
    { id: 'location', label: 'Location', value: 'Utrecht, Netherlands' },
    { id: 'founded', label: 'Founded', value: '2019' },
    { id: 'funding', label: 'Funding', value: 'Series A' },
    { id: 'jobs', label: 'Open jobs', value: '3' },
  ] satisfies Array<{ id: DemoFact; label: string; value: string }>,
  technologies: ['HubSpot'],
  pages: ['Pricing', 'Careers'],
  sources: ['fernlight.example', '/pricing', '/careers'],
  read: 'Read on 22 Dec 2026, 09:30. Size, industry and funding come from data providers.',
  /** One per sample profile, in their order. */
  scores: [
    {
      score: 89,
      tier: 'A',
      coverage: 1,
      criteria: [
        { name: 'industry', weight: 30, match: 1, reason: 'Industry "Software Development" matches "Software"' },
        { name: 'size', weight: 25, match: 1, reason: 'Employee range 51-200 (midpoint 125.5), inside 20 to 500' },
        { name: 'location', weight: 15, match: 1, reason: 'Netherlands is targeted' },
        { name: 'funding', weight: 10, match: 1, reason: 'Funding stage Series A is targeted' },
        { name: 'hiring', weight: 10, match: 0.6, reason: '3 open jobs (target 5)' },
        { name: 'keywords', weight: 10, match: 0.3333, reason: '1 of 3 keywords found: software' },
      ],
    },
    {
      score: 50,
      tier: 'C',
      coverage: 1,
      criteria: [
        { name: 'industry', weight: 35, match: 0, reason: 'Industry "Software Development" is not a target industry' },
        { name: 'size', weight: 25, match: 1, reason: 'Employee range 51-200 (midpoint 125.5), inside 10 to 200' },
        { name: 'location', weight: 15, match: 1, reason: 'Netherlands is targeted' },
        { name: 'hiring', weight: 10, match: 1, reason: '3 open jobs (target 2)' },
        { name: 'keywords', weight: 15, match: 0, reason: '0 of 5 keywords found' },
      ],
    },
    {
      score: 46,
      tier: 'C',
      coverage: 1,
      criteria: [
        { name: 'industry', weight: 35, match: 0, reason: 'Industry "Software Development" is not a target industry' },
        { name: 'size', weight: 20, match: 1, reason: 'Employee range 51-200 (midpoint 125.5), inside 10 to 1000' },
        { name: 'funding', weight: 20, match: 1, reason: 'Funding stage Series A is targeted' },
        { name: 'hiring', weight: 10, match: 0.6, reason: '3 open jobs (target 5)' },
        { name: 'keywords', weight: 15, match: 0, reason: '0 of 5 keywords found' },
      ],
    },
  ] satisfies DemoScore[],
};

/** The answer of the API (DESIGN §20 of the product's code), as far as the page uses it. */
export interface DemoAnswer {
  company: {
    domain: string;
    name: string;
    website?: string;
    description?: string;
    industry?: string;
    /** One of eight, from `1-10` to `10001+`. */
    employeeRange?: string;
    /** In place of employeeRange, when only the number is known. */
    employeeCount?: number;
    /** A code of two letters where the product could map it, else as it was found. */
    country?: string;
    city?: string;
    foundedYear?: number;
    fundingStage?: string;
    technologies: string[];
    keyPages: Array<{ kind: string; url: string }>;
    openJobs?: number;
  };
  /** The pages that were read, each with when. Empty with `unread`. */
  sources: Array<{ url: string; title?: string; retrievedAt: string }>;
  /** Why the website was not read, while it is there. */
  unread?: 'robots' | 'bot_check' | 'status';
  /** What became of the question to the data providers. */
  lookup: 'done' | 'not_found' | 'failed' | 'off';
  /** One per sample profile. */
  scores: Array<DemoScore & { profile: { id: string; name: string; description: string } }>;
  retrievedAt: string;
}
