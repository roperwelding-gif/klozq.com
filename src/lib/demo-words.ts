// The words on the card of the demo on the home page. The page is built with
// them for the example (src/components/CompanyDemo.astro), and the browser uses
// them for an answer (src/scripts/demo.ts), so the two always read alike.
//
// The API gives a reason for every criterion, written for agents
// (src/modules/icp/score.ts in the product's code). lostTo() reads the numbers
// out of those reasons. When their wording changes there, change it here too:
// a reason it cannot read still gives a sentence, only a vaguer one.
//
// Everything here returns plain text. An answer is made of text from the web.
import type { DemoAnswer, DemoCriterion, DemoScore } from '~/data/demo';

const NUMBER = new Intl.NumberFormat('en-US');
const MONEY = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumSignificantDigits: 3 });
const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** 'a', 'a and b', 'a, b and c' */
const listed = (words: string[]) => [words.slice(0, -1).join(', '), words.at(-1)].filter(Boolean).join(' and ');

/** 'seed' -> 'Seed', 'series_a' -> 'Series A' */
function fundingName(stage: string): string {
  if (stage === 'pre_seed') return 'Pre-seed';
  if (stage === 'series_d_plus') return 'Series D or later';
  return capital(stage.replace(/_/g, ' ').replace(/ \w$/, (last) => last.toUpperCase()));
}

/** 'NL' -> 'Netherlands'. A country that is no code stays as it is. */
function countryName(country: string): string {
  if (!/^[A-Z]{2}$/.test(country)) return country;
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(country) ?? country;
  } catch {
    return country;
  }
}

// ------------------------------------------------------------ the facts

/** One of the four facts on the card. Without a value nothing was found. */
export interface DemoFact {
  label: string;
  value?: string;
}

const FACTS = 4;

/** The first four facts that are known, in the order of the profile. With fewer than four, the first unknown ones fill up. */
export function factsOf({ company }: DemoAnswer): DemoFact[] {
  const { industry, employeeRange, employeeCount, city, country, fundingStage, fundingTotal, foundedYear, openJobs } = company;
  const [from, to] = (employeeRange?.match(/\d+/g) ?? []).map((n) => NUMBER.format(Number(n)));
  const facts: DemoFact[] = [
    { label: 'Industry', value: industry },
    { label: 'Employees', value: from ? (to ? `${from} to ${to}` : `${from} or more`) : employeeCount ? NUMBER.format(employeeCount) : undefined },
    { label: 'Location', value: city ?? (country && countryName(country)) },
    { label: 'Funding', value: fundingStage ? fundingName(fundingStage) : fundingTotal ? MONEY.format(fundingTotal) : undefined },
    { label: 'Founded', value: foundedYear ? String(foundedYear) : undefined },
    { label: 'Open jobs', value: openJobs === undefined ? undefined : NUMBER.format(openJobs) },
  ];
  const known = facts.filter(({ value }) => value).slice(0, FACTS);
  const unknown = facts.filter(({ value }) => !value).slice(0, FACTS - known.length);
  return facts.filter((fact) => known.includes(fact) || unknown.includes(fact));
}

// ------------------------------------------------------------ the score

/** False when less than half of the profile is known. The number then says nothing, so the card doesn't show it. */
export const hasScore = ({ tier }: DemoScore) => tier !== 'insufficient_data';

/** The part of the bar for one criterion: how wide it is, how much of it is filled, and why. */
export interface DemoPart {
  name: string;
  weight: number;
  /** In percent, or null when nothing is known. */
  share: number | null;
  reason: string;
}

export const partsOf = ({ criteria }: DemoScore): DemoPart[] =>
  criteria.map(({ name, weight, match, reason }) => {
    const share = match === null ? null : Math.round(match * 100);
    // People get the names of countries and funding stages, not their codes.
    const why = reason.replace(/^Country ([A-Z]{2})\b/, (_, code: string) => countryName(code)).replace(/^(Funding stage )(\w+)/, (_, start: string, stage: string) => start + fundingName(stage));
    return { name: capital(name), weight, share, reason: `${share === null ? 'no data' : `${share}%`}, weight ${weight}. ${why}.` };
  });

/** What cost the points, to stand in "Points lost: ... , and ...". */
function lostTo({ name, reason }: DemoCriterion, { industry, country }: DemoAnswer['company']): string {
  const numbers = (pattern: RegExp) => reason.match(pattern)?.slice(1).map(Number);
  switch (name) {
    case 'industry':
      return `${industry && industry.length <= 32 ? industry : 'its industry'} is not a target`;
    case 'size': {
      // "Employee range 501-1000 (midpoint 750.5), outside 20 to 500", or "750 employees, outside 20 to 500"
      const [size, least, most] = numbers(/([\d.]+)(?: employees|\)), outside (\d+) to (\d+)/) ?? [];
      if (size === undefined || least === undefined || most === undefined) return 'its size is not a target';
      return size > most ? `more than ${NUMBER.format(most)} employees` : `fewer than ${NUMBER.format(least)} employees`;
    }
    case 'location':
      return `${country ? countryName(country) : 'its location'} is not a target`;
    case 'funding':
      return 'its funding stage is not a target';
    case 'hiring': {
      const [jobs, wanted] = numbers(/(\d+) open jobs \(target (\d+)\)/) ?? [];
      if (!jobs || !wanted) return 'no open jobs';
      return `${NUMBER.format(jobs)} open ${jobs === 1 ? 'job' : 'jobs'} of the ${wanted} wanted`;
    }
    case 'keywords': {
      const [found, all] = numbers(/(\d+) of (\d+) keywords found/) ?? [];
      if (!found || !all) return 'no keyword was found';
      return all - found === 1 ? '1 missing keyword' : `${all - found} missing keywords`;
    }
    default:
      return name;
  }
}

/**
 * What nothing was found on. The score needs the stage of the funding and the
 * country. The card can show a total or a city without them, so the text must
 * not say that there is no data on the funding or the location.
 */
function unknownPart({ name }: DemoCriterion, { fundingTotal, city }: DemoAnswer['company']): string {
  if (name === 'funding' && fundingTotal) return 'the funding stage';
  if (name === 'location' && city) return 'the country';
  return name;
}

/** Why there is less to see than usual. */
const UNREAD: Record<string, string> = {
  robots: "The website keeps crawlers out, so we didn't read it.",
  bot_check: "The website checks for bots, so we didn't read it.",
  status: "The website answered with an error, so we couldn't read it.",
};
const LOOKUP: Record<string, string> = {
  not_found: "Our data providers don't know this company.",
  failed: "The lookup of size and funding didn't answer this time.",
};

/** The text under the bar: what cost the most points, what isn't known, and why it isn't. */
export function whyOf({ company, unread, lookup }: DemoAnswer, score: DemoScore): string {
  const { criteria } = score;
  const points = ({ weight, match }: DemoCriterion) => weight * (1 - (match ?? 1));
  // Less than half a point doesn't show in the score.
  const lost = criteria.filter((criterion) => points(criterion) >= 0.5);
  const most = [...lost].sort((a, b) => points(b) - points(a)).slice(0, 2);
  const unknown = criteria.filter(({ match }) => match === null).map((criterion) => unknownPart(criterion, company));

  const sentences: string[] = [];
  if (!hasScore(score)) {
    sentences.push(`Too little for a score: no data on ${listed(unknown)}.`);
  } else {
    if (lost.length > 0) {
      const what = lost.filter((criterion) => most.includes(criterion)).map((criterion) => lostTo(criterion, company));
      sentences.push(`${lost.length > 2 ? 'Most points' : 'Points'} lost: ${what.join(', and ')}.`);
    } else {
      sentences.push(unknown.length > 0 ? 'Everything we found fits.' : 'Everything in the profile fits.');
    }
    if (unknown.length > 0) sentences.push(`No data on ${listed(unknown)}, so ${unknown.length > 1 ? "they don't" : "it doesn't"} count.`);
  }
  const note = (unread && UNREAD[unread]) ?? LOOKUP[lookup];
  if (note) sentences.push(note);
  return sentences.join(' ');
}

// ------------------------------------------------------------ the pages

/** The address when it is one of the web, else nothing: a link in an answer comes from a website. */
function webAddress(url: string): URL | undefined {
  try {
    const address = new URL(url);
    return /^https?:$/.test(address.protocol) ? address : undefined;
  } catch {
    return undefined;
  }
}

/** The pages that were read: the website by its name, its other pages by their path, and then other websites. */
export function pagesOf({ company: { domain }, sources }: DemoAnswer): Array<{ label: string; url: string }> {
  const own = ({ host }: URL) => host === domain || host.endsWith(`.${domain}`);
  return sources
    .flatMap(({ url }) => webAddress(url) ?? [])
    .sort((a, b) => Number(own(b)) - Number(own(a)))
    .map((address) => ({ label: own(address) && address.pathname !== '/' ? address.pathname : address.host, url: address.href }));
}

/** '3 pages' */
export const pageCount = (pages: number) => `${pages} ${pages === 1 ? 'page' : 'pages'}`;

/** '24 Dec', where the reader is. */
export const dayOf = ({ sources, retrievedAt }: DemoAnswer) => DAY.format(new Date(sources[0]?.retrievedAt ?? retrievedAt));
