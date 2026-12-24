// The demo on the home page (src/components/CompanyDemo.astro). It sends the
// website that a visitor enters to the product's API, which reads it, looks the
// company up and scores it against the sample profiles. The answer goes into
// the card that holds the example at first. Switching to another sample asks
// nothing: every answer has a score for each of them.
//
// An answer is made of text from the web. So all of it goes into the page as
// text and never as HTML, and only an http or https address becomes a link.
//
// The API counts the runs and keeps nothing about the company (docs/DESIGN.md
// §20 of the product's code). This script keeps nothing either, sets no cookie
// and tells Google nothing about what somebody enters.
import { DEMO_EXAMPLE, DEMO_PROFILES, type DemoAnswer } from '~/data/demo';
import { dayOf, factsOf, hasScore, pageCount, pagesOf, partsOf, whyOf } from '~/lib/demo-words';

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
    // Something else than an answer would leave the card half filled.
    if (!body.company?.name || !Array.isArray(body.sources) || !DEMO_PROFILES.every(({ id }) => scoreFor(id, body))) throw new Refused();
    return body;
  } catch (error) {
    throw error instanceof Refused ? error : new Refused();
  } finally {
    window.clearTimeout(timer);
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
  const card = find('[data-demo-card]');
  const samples = find<HTMLSelectElement>('[data-demo-sample]');
  const pages = find<HTMLDetailsElement>('[data-demo-pages]');

  let busy = false;
  /** What the card shows: the example, until there is an answer. */
  let shown: DemoAnswer = DEMO_EXAMPLE;

  /** What stands under the field in place of the note, if anything. */
  const setLine = (line?: 'busy' | 'problem') => {
    if (line) demo.dataset.line = line;
    else delete demo.dataset.line;
  };

  /** Not `disabled` while it asks: that would take the keyboard focus away. */
  const setBusy = (on: boolean) => {
    busy = on;
    field.readOnly = on;
    button.setAttribute('aria-busy', String(on));
    button.setAttribute('aria-disabled', String(on));
    card.setAttribute('aria-busy', String(on));
    setLine(on ? 'busy' : undefined);
    status.classList.toggle('sr-only', !on);
    status.textContent = on ? 'Reading the website and looking the company up. This can take a moment.' : '';
  };

  /** For screen readers only, because eyes have the card. */
  const tell = (text: string) => {
    status.classList.add('sr-only');
    status.textContent = text;
  };

  const complain = (what?: Problem) => {
    setLine(what && 'problem');
    if (what) problem.dataset.kind = what.kind;
    else delete problem.dataset.kind;
    find('[data-demo-problem]').textContent = what?.text ?? '';
    find('[data-demo-account]').hidden = !what?.account;
    field.setAttribute('aria-invalid', String(what?.kind === 'field'));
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

  /** The score against the chosen sample. Returns it in words. */
  const showScore = (): string => {
    const sample = DEMO_PROFILES[Number(samples.value)] ?? DEMO_PROFILES[0];
    const score = scoreFor(sample.id, shown)!;
    const { name } = shown.company;
    const enough = hasScore(score);
    const why = whyOf(shown, score);
    find('[data-demo-number]').textContent = enough ? String(score.score) : '?';
    find('[data-demo-tier]').textContent = enough ? `of 100, tier ${score.tier}` : 'no score';
    find('[data-demo-why]').textContent = why;
    fill(find('[data-demo-parts]'), partsOf(score), (row, part) => {
      row.style.setProperty('--weight', String(part.weight));
      row.style.setProperty('--share', `${part.share ?? 0}%`);
      row.toggleAttribute('data-unknown', part.share === null);
      row.title = `${part.name}: ${part.reason}`;
      find('[data-demo-part]', row).textContent = part.name;
      find('[data-demo-reason]', row).textContent = part.reason;
    });
    samples.title = sample.description;
    find('#demo-sample-says').textContent = sample.description;
    return enough ? `${name} scores ${score.score} of 100 for ${sample.name}, tier ${score.tier}. ${why}` : `${name} has no score for ${sample.name}. ${why}`;
  };

  const show = (answer: DemoAnswer) => {
    shown = answer;
    const { name, domain } = answer.company;
    card.setAttribute('aria-label', `What was found about ${name}`);
    find('[data-demo-badge]').textContent = 'Your result';
    find('[data-demo-name]').textContent = name;
    find('[data-demo-name]').title = name;
    find('[data-demo-domain]').textContent = domain;

    const facts = factsOf(answer);
    demo.querySelectorAll<HTMLElement>('[data-demo-fact]').forEach((el, i) => {
      const { label, value } = facts[i]!;
      find('dt', el).textContent = label;
      find('dd', el).textContent = value ?? 'Not found';
      find('dd', el).toggleAttribute('data-missing', !value);
    });

    // Without a page, the text under the bar says why there is none.
    const read = pagesOf(answer);
    find('[data-demo-read]').hidden = read.length === 0;
    find('[data-demo-looked]').hidden = read.length > 0;
    for (const el of demo.querySelectorAll('[data-demo-day]')) el.textContent = dayOf(answer);
    pages.open = false;
    find('summary', pages).textContent = pageCount(read.length);
    fill(find('ul', pages), read, (row, page) => {
      const a = find<HTMLAnchorElement>('a', row);
      a.textContent = page.label;
      a.href = page.url;
      a.target = '_blank';
      a.rel = 'nofollow noopener noreferrer';
      const hint = document.createElement('span');
      hint.className = 'sr-only';
      hint.textContent = ' (opens in a new tab)';
      a.append(hint);
    });

    find('[data-demo-next]').hidden = false;
    demo.dataset.state = 'done';
    tell(showScore());
  };

  /** Brings the answer into view, unless the visitor has gone on to another part of the page. */
  const bringIntoView = () => {
    const at = form.getBoundingClientRect();
    if (at.bottom < 0 || at.top > window.innerHeight) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    card.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  };

  samples.addEventListener('change', () => tell(showScore()));
  // The list of pages lies over the card, so it closes like a menu.
  document.addEventListener('click', (event) => {
    if (!pages.contains(event.target as Node)) pages.open = false;
  });
  pages.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !pages.open) return;
    pages.open = false;
    find('summary', pages).focus();
  });
  // A complaint about the website goes when the visitor changes it.
  field.addEventListener('input', () => {
    if (problem.dataset.kind === 'field') complain();
  });
  // Going back can restore the page as it was left, with the button still busy.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && busy) setBusy(false);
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
    // Puts the keyboard of a phone away, so that the answer has the screen.
    if (window.matchMedia('(pointer: coarse)').matches) field.blur();
    try {
      const answer = await ask(url, domain);
      setBusy(false);
      show(answer);
      bringIntoView();
    } catch (error) {
      setBusy(false);
      const what = problemOf(error instanceof Refused ? error : new Refused());
      complain(what);
      if (what.kind === 'field') field.focus();
    }
  });

  samples.disabled = false;
  button.disabled = false;
  // A browser can bring an earlier choice back when the page is loaded again.
  if (samples.selectedIndex !== 0) showScore();
}

const demo = document.querySelector<HTMLElement>('[data-demo]');
if (demo?.dataset.demoUrl) setUp(demo, demo.dataset.demoUrl);
