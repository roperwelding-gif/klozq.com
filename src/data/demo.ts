// What the demo on the home page shows (src/components/CompanyDemo.astro): the
// sample profiles a visitor can choose, the shape of an answer, and the example
// that stands there until the first one. src/lib/demo-words.ts puts both the
// example and an answer into words.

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

export interface DemoCriterion {
  name: string;
  weight: number;
  /** 0 to 1, or null when nothing is known for it. */
  match: number | null;
  /** Written for agents, such as `Country NL is targeted`. */
  reason: string;
}

/** The score against one sample profile. */
export interface DemoScore {
  profile: { id: string };
  score: number;
  tier: 'A' | 'B' | 'C' | 'D' | 'insufficient_data';
  criteria: DemoCriterion[];
}

/** The answer of the API (DESIGN §20 of the product's code), as far as the page uses it. */
export interface DemoAnswer {
  company: {
    domain: string;
    name: string;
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
    /** In dollars, all rounds together. */
    fundingTotal?: number;
    openJobs?: number;
  };
  /** The pages that were read, each with when. Empty with `unread`. */
  sources: Array<{ url: string; title?: string; retrievedAt: string }>;
  /** Why the website was not read, while it is there. */
  unread?: 'robots' | 'bot_check' | 'status';
  /** What became of the question to the data providers. */
  lookup: 'done' | 'not_found' | 'failed' | 'off';
  /** One per sample profile. */
  scores: DemoScore[];
  retrievedAt: string;
}

/**
 * The example: the invented company of the API reference
 * (src/data/api/enrichment.ts), so keep the two alike. It has the shape of an
 * answer, and its scores are what the product's own scoring gives for these
 * facts and the three samples.
 */
export const DEMO_EXAMPLE: DemoAnswer = {
  company: {
    domain: 'fernlight.example',
    name: 'Fernlight Freight',
    industry: 'Software Development',
    employeeRange: '51-200',
    country: 'NL',
    city: 'Utrecht',
    foundedYear: 2019,
    fundingStage: 'series_a',
    openJobs: 3,
  },
  sources: [
    { url: 'https://fernlight.example/', retrievedAt: '2026-12-24T09:30:00Z' },
    { url: 'https://fernlight.example/careers', retrievedAt: '2026-12-24T09:30:00Z' },
    { url: 'https://fernlight.example/about', retrievedAt: '2026-12-24T09:30:00Z' },
  ],
  lookup: 'done',
  scores: [
    {
      profile: { id: 'software' },
      score: 89,
      tier: 'A',
      criteria: [
        { name: 'industry', weight: 30, match: 1, reason: 'Industry "Software Development" matches "Software"' },
        { name: 'size', weight: 25, match: 1, reason: 'Employee range 51-200 (midpoint 125.5), inside 20 to 500' },
        { name: 'location', weight: 15, match: 1, reason: 'Country NL is targeted' },
        { name: 'funding', weight: 10, match: 1, reason: 'Funding stage series_a is targeted' },
        { name: 'hiring', weight: 10, match: 0.6, reason: '3 open jobs (target 5)' },
        { name: 'keywords', weight: 10, match: 0.3333, reason: '1 of 3 keywords found: software' },
      ],
    },
    {
      profile: { id: 'agencies' },
      score: 50,
      tier: 'C',
      criteria: [
        { name: 'industry', weight: 35, match: 0, reason: 'Industry "Software Development" is not a target industry' },
        { name: 'size', weight: 25, match: 1, reason: 'Employee range 51-200 (midpoint 125.5), inside 10 to 200' },
        { name: 'location', weight: 15, match: 1, reason: 'Country NL is targeted' },
        { name: 'hiring', weight: 10, match: 1, reason: '3 open jobs (target 2)' },
        { name: 'keywords', weight: 15, match: 0, reason: '0 of 5 keywords found' },
      ],
    },
    {
      profile: { id: 'fintech' },
      score: 46,
      tier: 'C',
      criteria: [
        { name: 'industry', weight: 35, match: 0, reason: 'Industry "Software Development" is not a target industry' },
        { name: 'size', weight: 20, match: 1, reason: 'Employee range 51-200 (midpoint 125.5), inside 10 to 1000' },
        { name: 'funding', weight: 20, match: 1, reason: 'Funding stage series_a is targeted' },
        { name: 'hiring', weight: 10, match: 0.6, reason: '3 open jobs (target 5)' },
        { name: 'keywords', weight: 15, match: 0, reason: '0 of 5 keywords found' },
      ],
    },
  ],
  retrievedAt: '2026-12-24T09:30:00Z',
};
