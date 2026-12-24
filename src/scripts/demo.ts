// The demo on the home page (src/components/CompanyDemo.astro). It sends the
// website that a visitor enters to the product's API, which reads it, looks the
// company up and scores it against the sample profiles. The answer goes into
// the two cards that hold the example at first. Switching to another sample
// asks nothing: every answer has a score for each of them.
//
// An answer is made of text from the web. So all of it goes into the page as
// text and never as HTML, and only an http or https address becomes a link.
//
// The API counts the runs and keeps nothing about the company (docs/DESIGN.md
// §20 of the product's code). This script keeps nothing either, sets no cookie
// and tells Google nothing about what somebody enters.
import { DEMO_EXAMPLE, DEMO_PROFILES, type DemoAnswer, type DemoFact, type DemoScore } from '~/data/demo';

/** The API answers within 30 seconds or not at all. */
const GIVE_UP_MS = 35_000;

interface ErrorDetails {
  reason?: string;
  limit?: string;
}

/** Why there is no answer: the code and the details of the API's error, or neither when it could not be reached. */
class Refused extends Error {
  constructor(
    readonly code = '',
    readonly details: ErrorDetails = {},
  ) {
    super(code || 'no answer');
  }
}

/** What to tell the visitor. `field`: the problem is what they entered. `account`: more runs take an account. */
interface Problem {
  text: string;
  kind: 'field' | 'other';
  account?: boolean;
}

function problemOf({ code, details }: Refused): Problem {
  const field = (text: string): Problem => ({ text, kind: 'field' });
  const other = (text: string): Problem => ({ text, kind: 'other' });
  if (code === 'VALIDATION_FAILED') return field("That doesn't look like a website. Enter one such as example.com.");
  if (code === 'RATE_LIMITED' && details.limit === 'visitor') return { ...other("You've used today's runs of the demo."), account: true };
  if (code === 'RATE_LIMITED' && details.limit === 'day') return { ...other("The demo has had all of today's runs."), account: true };
  if (['FETCH_BLOCKED', 'FETCH_FAILED', 'UNSUPPORTED_CONTENT', 'UPSTREAM_TIMEOUT'].includes(code)) {
    switch (details.reason) {
      case 'dns':
        return field("There's no website at that address. Check the spelling and try again.");
      case 'source_prohibited':
        return field("The demo doesn't open LinkedIn. Enter the company's own website.");
      case 'robots':
      case 'bot_challenge':
        return other("That website keeps crawlers out, and our data providers don't know the company. Try another one.");
      default:
        return other("We couldn't read that website. Try again, or try another company.");
    }
  }
  // Switched off in the product, or this page is not the website that the product answers.
  if (code === 'UNAUTHORIZED' || code === 'ORIGIN_NOT_ALLOWED') return other("The demo isn't available right now.");
  return other("The demo didn't answer. Try again in a minute.");
}

/** The score against one sample. The product can have samples that this page doesn't show yet. */
const scoreFor = (id: string, { scores }: DemoAnswer) => scores?.find((s) => s.profile?.id === id);

async function ask(url: string, domain: string): Promise<DemoAnswer> {
  const request = new AbortController();
  const timer = window.setTimeout(() => request.abort(), GIVE_UP_MS);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ domain }),
      signal: request.signal,
    });
    const body = (await response.json()) as DemoAnswer & { error?: { code?: string; details?: ErrorDetails } };
    if (!response.ok) throw new Refused(body.error?.code, body.error?.details ?? {});
    // Something else than an answer would leave the cards half filled.
    if (!body.company?.name || !Array.isArray(body.sources) || !DEMO_PROFILES.every(({ id }) => scoreFor(id, body))) throw new Refused();
    return body;
  } catch (error) {
    throw error instanceof Refused ? error : new Refused();
  } finally {
    window.clearTimeout(timer);
  }
}

// ------------------------------------------------------------ in words

const NUMBER = new Intl.NumberFormat('en-US');
const TIME = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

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

/** A reason is written for agents, with the codes of countries and funding stages. People get their names. */
const reasonInWords = (reason: string) =>
  reason.replace(/^Country ([A-Z]{2})\b/, (_, code: string) => countryName(code)).replace(/^(Funding stage )(\w+)/, (_, start: string, stage: string) => start + fundingName(stage));

/** The facts of the company card, as far as they are known. */
function factsOf({ company }: DemoAnswer): Partial<Record<DemoFact, string>> {
  const { employeeRange, employeeCount, fundingStage, foundedYear, openJobs } = company;
  const [from, to] = (employeeRange?.match(/\d+/g) ?? []).map((n) => NUMBER.format(Number(n)));
  const place = [company.city, company.country && countryName(company.country)].filter(Boolean).join(', ');
  return {
    industry: company.industry,
    employees: from ? (to ? `${from} to ${to}` : `${from} or more`) : employeeCount ? NUMBER.format(employeeCount) : undefined,
    location: place || undefined,
    founded: foundedYear ? String(foundedYear) : undefined,
    funding: fundingStage && fundingName(fundingStage),
    jobs: openJobs === undefined ? undefined : NUMBER.format(openJobs),
  };
}

/** What a visitor has to know about where the facts come from, or nothing. */
function noteOf({ unread, lookup }: DemoAnswer): string {
  const elsewhere = 'What you see comes from data providers.';
  if (unread === 'robots') return `The robots.txt of this website keeps crawlers out, so we didn't read it. ${elsewhere}`;
  if (unread === 'bot_check') return `This website checks for bots, and we stop there. ${elsewhere}`;
  if (unread === 'status') return `This website answered with an error. ${elsewhere}`;
  if (lookup === 'not_found') return "Our data providers don't know this company, so size, industry and funding can be missing.";
  if (lookup === 'failed') return "The lookup of size, industry and funding didn't answer this time.";
  return '';
}

/** The address when it is one of the web, else nothing: a link in an answer comes from a website. */
function webAddress(url: string): URL | undefined {
  try {
    const address = new URL(url);
    return /^https?:$/.test(address.protocol) ? address : undefined;
  } catch {
    return undefined;
  }
}

// ------------------------------------------------------------ on the page

function setUp(demo: HTMLElement, url: string) {
  const find = <T extends HTMLElement = HTMLElement>(selector: string, within: ParentNode = demo): T => {
    const el = within.querySelector<T>(selector);
    if (!el) throw new Error(`[demo] ${selector} is not on the page`);
    return el;
  };
  const form = find<HTMLFormElement>('[data-demo-form]');
  const field = find<HTMLInputElement>('#demo-domain');
  const button = find<HTMLButtonElement>('[data-demo-submit]');
  const status = find('[data-demo-status]');
  const problem = find('#demo-problem');
  const cards = find('[data-demo-answer]');
  const companyCard = find('.demo-company');
  const scoreCard = find('.demo-score');
  const samples = find<HTMLFieldSetElement>('[data-demo-samples]');

  let busy = false;
  /** What the score card shows a sample of: the example, until there is an answer. */
  let shown: { name: string; scores: DemoScore[] } = DEMO_EXAMPLE;

  /** Not `disabled` while it asks: that would take the keyboard focus away. */
  const setBusy = (on: boolean) => {
    busy = on;
    field.readOnly = on;
    button.setAttribute('aria-busy', String(on));
    button.setAttribute('aria-disabled', String(on));
    cards.setAttribute('aria-busy', String(on));
  };

  /** `quiet`: for screen readers only, because eyes have the cards. */
  const say = (text: string, quiet = false) => {
    status.classList.toggle('sr-only', quiet);
    status.textContent = text;
  };

  const complain = (what?: Problem) => {
    if (what) problem.dataset.kind = what.kind;
    else delete problem.dataset.kind;
    find('[data-demo-problem]').textContent = what?.text ?? '';
    find('[data-demo-account]').hidden = !what?.account;
    field.setAttribute('aria-invalid', String(what?.kind === 'field'));
  };

  /** Makes a row's link lead to this address, in a new tab. Without an address it stays plain text. */
  const link = (a: HTMLAnchorElement, label: string, address: URL | undefined) => {
    a.textContent = label;
    a.removeAttribute('href');
    if (!address) return;
    a.href = address.href;
    a.target = '_blank';
    a.rel = 'nofollow noopener noreferrer';
    const hint = document.createElement('span');
    hint.className = 'sr-only';
    hint.textContent = ' (opens in a new tab)';
    a.append(hint);
  };

  /** Fills a list with a copy of its first row per item. Without items the rows stay, to copy the next time. */
  const fill = <T>(list: HTMLElement, items: T[], write: (row: HTMLElement, item: T) => void) => {
    if (items.length === 0) return;
    const pattern = find('li', list);
    list.replaceChildren(
      ...items.map((item) => {
        const row = pattern.cloneNode(true) as HTMLElement;
        write(row, item);
        return row;
      }),
    );
  };

  const showCompany = (answer: DemoAnswer) => {
    const { company, sources } = answer;
    companyCard.setAttribute('aria-label', `What was found about ${company.name}`);
    find('.badge', companyCard).textContent = 'Your result';
    find('[data-demo-name]').textContent = company.name;
    link(find<HTMLAnchorElement>('[data-demo-domain] a'), company.domain, webAddress(company.website ?? `https://${company.domain}/`));

    const note = noteOf(answer);
    find('[data-demo-note]').textContent = note;
    find('[data-demo-note]').hidden = !note;
    find('[data-demo-description]').textContent = company.description ?? '';
    find('[data-demo-description]').hidden = !company.description;

    const facts = factsOf(answer);
    for (const el of companyCard.querySelectorAll<HTMLElement>('[data-demo-fact]')) {
      const value = facts[el.dataset.demoFact as DemoFact];
      el.textContent = value ?? 'Not found';
      el.toggleAttribute('data-missing', !value);
    }

    const technologies = find('[data-demo-row="technologies"]');
    technologies.hidden = company.technologies.length === 0;
    fill(find('ul', technologies), company.technologies, (row, name) => {
      row.textContent = name;
    });
    const pages = find('[data-demo-row="pages"]');
    pages.hidden = company.keyPages.length === 0;
    fill(find('ul', pages), company.keyPages, (row, page) => link(find<HTMLAnchorElement>('a', row), capital(page.kind), webAddress(page.url)));

    // The pages that were read: the website by its name, its other pages by their path, and then other websites.
    const own = ({ host }: URL) => host === company.domain || host.endsWith(`.${company.domain}`);
    const read = sources.flatMap((source) => webAddress(source.url) ?? []).sort((a, b) => Number(own(b)) - Number(own(a)));
    const list = find('[data-demo-row="sources"] ul');
    list.hidden = read.length === 0;
    fill(list, read, (row, address) => {
      const label = own(address) && address.pathname !== '/' ? address.pathname : address.host;
      link(find<HTMLAnchorElement>('a', row), label, address);
    });
    // Without a page the note above says where the facts come from.
    const when = TIME.format(new Date(sources[0]?.retrievedAt ?? answer.retrievedAt));
    const elsewhere = answer.lookup === 'done' ? ' Size, industry and funding come from data providers.' : '';
    find('[data-demo-read]').textContent = read.length > 0 ? `Read on ${when}.${elsewhere}` : `Looked up on ${when}.`;
  };

  const chosen = () => Number(find<HTMLInputElement>('input:checked', samples).value);

  /** The score against the chosen sample. Returns it in a sentence. */
  const showScore = (): string => {
    const at = chosen();
    const { score, tier, coverage, criteria } = shown.scores[at]!;
    const sample = DEMO_PROFILES[at]!;
    const enough = tier !== 'insufficient_data';
    find('[data-demo-sample]').textContent = sample.description;
    // With facts for less than half of the profile the number says nothing, so it stays out.
    find('.score-num', scoreCard).textContent = String(score);
    find('.score-num', scoreCard).hidden = !enough;
    find('.score-total .badge', scoreCard).textContent = enough ? `tier ${tier}` : 'too little data';
    find('.score-coverage', scoreCard).textContent = `${Math.round(coverage * 100)}% coverage${enough ? '' : ', 50% needed'}`;
    fill(find('.criteria', scoreCard), criteria, (row, { name, weight, match, reason }) => {
      const share = Math.round((match ?? 0) * 100);
      const weightOf = find('.c-weight', row);
      weightOf.textContent = `weight ${weight}`;
      find('.c-name', row).replaceChildren(`${capital(name)} `, weightOf);
      find('.c-reason', row).textContent = reasonInWords(reason);
      const bar = find('.c-bar', row);
      bar.classList.toggle('is-unknown', match === null);
      find('span', bar).hidden = match === null;
      find('span', bar).style.width = `${share}%`;
      find('.c-value', row).textContent = match === null ? 'no data' : `${share}%`;
    });
    return enough ? `${shown.name} scores ${score} out of 100 against the sample ${sample.name}, tier ${tier}.` : `There is too little data to score ${shown.name} against the sample ${sample.name}.`;
  };

  const show = (answer: DemoAnswer) => {
    const { name, domain } = answer.company;
    shown = { name, scores: DEMO_PROFILES.flatMap(({ id }) => scoreFor(id, answer) ?? []) };
    showCompany(answer);
    scoreCard.setAttribute('aria-label', `ICP score for ${name}`);
    find('.badge', scoreCard).textContent = 'Your result';
    find('.score-name', scoreCard).textContent = name;
    find('.score-domain', scoreCard).textContent = domain;
    find('[data-demo-next]').hidden = false;
    cards.dataset.state = 'done';
    say(`${showScore()} The details are below.`, true);
  };

  /** Brings the answer into view, unless the visitor has gone on to another part of the page. */
  const bringIntoView = () => {
    const at = form.getBoundingClientRect();
    if (at.bottom < 0 || at.top > window.innerHeight) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    cards.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  };

  samples.addEventListener('change', () => say(showScore(), true));
  // A complaint about the website goes when the visitor changes it.
  field.addEventListener('input', () => {
    if (problem.dataset.kind === 'field') complain();
  });
  // Going back can restore the page as it was left, with the button still busy.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted || !busy) return;
    setBusy(false);
    say('');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;
    const domain = field.value.trim();
    if (!domain) {
      complain({ text: 'Enter the website of a company, such as example.com.', kind: 'field' });
      field.focus();
      return;
    }
    complain();
    setBusy(true);
    say('Reading the website and looking the company up. This can take a moment.');
    // Puts the keyboard of a phone away, so that the answer has the screen.
    if (window.matchMedia('(pointer: coarse)').matches) field.blur();
    try {
      const answer = await ask(url, domain);
      setBusy(false);
      show(answer);
      bringIntoView();
    } catch (error) {
      setBusy(false);
      say('');
      const what = problemOf(error instanceof Refused ? error : new Refused());
      complain(what);
      if (what.kind === 'field') field.focus();
    }
  });

  samples.disabled = false;
  button.disabled = false;
  // A browser can bring an earlier choice back when the page is loaded again.
  if (chosen() !== 0) showScore();
}

const demo = document.querySelector<HTMLElement>('[data-demo]');
if (demo?.dataset.demoUrl) setUp(demo, demo.dataset.demoUrl);
