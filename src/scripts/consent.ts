// Google Tag Manager, but only after a yes. Its container holds Google Analytics
// and Microsoft Clarity. The question is in src/components/CookieConsent.astro,
// and /privacy/#cookies tells visitors how this works, so the three change
// together.
//
// Until the visitor presses Accept, nothing is requested from Google or
// Microsoft and no cookie is set. The answer itself is kept in localStorage, not
// in a cookie. After a later no, the browser refuses every request to them on
// this page, the cookies go, and the next page starts without them. The page is
// not loaded again, so the reader stays where they were.

import { DEMO_ORIGIN } from '~/lib/demo';

type Answer = 'yes' | 'no';

/** Clarity's function. Until its script is there, commands wait in `q`. */
interface Clarity {
  (...command: unknown[]): void;
  q?: unknown[];
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    clarity?: Clarity;
  }
}

const STORAGE_KEY = 'klozq-analytics';
/** Ask again after six months. */
const VALID_MS = 182 * 24 * 60 * 60 * 1000;
/**
 * Goes up when the question asks for more than before. A yes to an older
 * question does not cover what is new, so that visitor is asked again. A no
 * stays a no. 2 added the recordings of Microsoft Clarity, in December 2026.
 */
const QUESTION = 2;

const question = document.querySelector<HTMLElement>('[data-consent]');
const openers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-consent-open]'));

/** The answer given on this page: all there is when the browser blocks storage. */
let given: Answer | null = null;

/** The answer that counts now, or null when the visitor has to be asked. */
function currentAnswer(): Answer | null {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    // The browser blocks storage, so an answer does not last and the question
    // would come back on every page. Take it as a no.
    return given ?? 'no';
  }
  try {
    const { answer, at, asked } = JSON.parse(raw ?? '{}') as { answer?: unknown; at?: unknown; asked?: unknown };
    if (answer === 'yes' && asked !== QUESTION) return null;
    const age = typeof at === 'number' ? Date.now() - at : -1;
    return (answer === 'yes' || answer === 'no') && age >= 0 && age < VALID_MS ? answer : null;
  } catch {
    return null;
  }
}

function keepAnswer(answer: Answer) {
  given = answer;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ answer, at: Date.now(), asked: QUESTION }));
  } catch {
    // Nothing to do: the answer then holds for this page only.
  }
}

/** Tag Manager reads commands from the arguments object, not from an array. */
function gtag(..._command: unknown[]) {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(arguments);
}

/**
 * Clarity has to hear from us that ads are not allowed. Outside Europe it starts
 * as if they were, and it looks at Google's consent mode only when that changes.
 * The queue is the one of Microsoft's own install code, so this works before
 * and after Clarity's script is there.
 */
function tellClarity(analytics: 'granted' | 'denied') {
  window.clarity ??= function () {
    (window.clarity!.q ??= []).push(arguments);
  };
  window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: analytics });
}

const NOTHING_ALLOWED = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

/** A page where Google is blocked stays that way until the next page. */
let google: 'absent' | 'loading' | 'running' | 'blocked' = 'absent';

function loadTagManager(id: string) {
  if (google !== 'absent') return;
  google = 'loading';
  // The visitor said yes to counting and recording, and to nothing else.
  gtag('consent', 'default', NOTHING_ALLOWED);
  gtag('consent', 'update', { analytics_storage: 'granted' });
  tellClarity('granted');
  // The start signal in Google's install code since autumn 2026. It takes the
  // place of the older { event: 'gtm.js' }, so never send both.
  gtag('js', new Date());
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  script.addEventListener('load', () => {
    if (google === 'loading') google = 'running';
  });
  document.head.append(script);
}

/**
 * A script that has run cannot be unloaded. Google Analytics sends a last
 * message when a page closes, and Clarity goes on without cookies after a no. So
 * let the browser refuse all of it, with a second Content-Security-Policy on top
 * of the one in render.yaml. It names what the site itself needs, which is its
 * own address and, for the demo on the home page, that of the product's API.
 * When the site starts to use another service there, add it here too.
 */
function blockTagManager() {
  if (google !== 'loading' && google !== 'running') return;
  // A script that is still on its way runs when it arrives. Leave it only the no.
  // Clarity's queue is gone once its script runs, so then this does nothing.
  if (google === 'loading') window.dataLayer = [];
  if (window.clarity?.q) window.clarity.q = [];
  google = 'blocked';
  const policy = document.createElement('meta');
  policy.httpEquiv = 'Content-Security-Policy';
  policy.content = `script-src 'self'; connect-src ${`'self' ${DEMO_ORIGIN}`.trim()}; img-src 'self' data:; frame-src 'none'`;
  document.head.append(policy);
  gtag('consent', 'update', NOTHING_ALLOWED);
  tellClarity('denied');
}

/**
 * Tells Tag Manager about something a visitor did on a page, such as a click on
 * a call to action: an event that a tag in the container can count. It does
 * nothing unless the visitor said yes and Google is running on this page, so a
 * page can call it without asking first. The landing page for ads uses it
 * (src/scripts/landing.ts, and README.md, "Analytics").
 */
export function track(event: string, details: Record<string, string> = {}) {
  if (google !== 'loading' && google !== 'running') return;
  window.dataLayer?.push({ ...details, event });
}

/**
 * Google Analytics sets _ga and _ga_<id>, and Clarity _clck and _clsk, on the
 * widest domain they can. Clarity also keeps a number for the tab in
 * sessionStorage. Its cookie CLID is at Microsoft's own address, where nothing
 * of ours can reach it: the privacy policy says so.
 */
function removeAnalyticsCookies() {
  const names = document.cookie
    .split('; ')
    .map((pair) => pair.split('=')[0] ?? '')
    .filter((name) => ['_ga', '_clck', '_clsk'].includes(name) || name.startsWith('_ga_'));
  const parts = location.hostname.split('.');
  const domains = parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`);
  for (const name of names) {
    for (const domain of ['', ...domains]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
  try {
    sessionStorage.removeItem('_cltk');
  } catch {
    // The browser blocks storage, so nothing is there.
  }
}

if (question) {
  const id = question.dataset.gtmId ?? '';
  const now = question.querySelector<HTMLElement>('[data-consent-now]');
  let opener: HTMLElement | null = null;

  const close = () => {
    question.hidden = true;
    opener?.focus();
    opener = null;
  };

  const act = (answer: Answer | null) => {
    if (answer === 'yes') {
      loadTagManager(id);
      return;
    }
    blockTagManager();
    removeAnalyticsCookies();
  };

  /** Bring the page in line with the answer, also one from another tab. */
  const sync = () => {
    const answer = currentAnswer();
    question.hidden = answer !== null;
    act(answer);
  };

  for (const button of question.querySelectorAll<HTMLButtonElement>('[data-consent-answer]')) {
    button.addEventListener('click', () => {
      const answer = button.dataset.consentAnswer === 'yes' ? 'yes' : 'no';
      keepAnswer(answer);
      close();
      act(answer);
    });
  }

  for (const button of openers) {
    button.hidden = false;
    button.addEventListener('click', () => {
      opener = button;
      const answer = currentAnswer();
      if (now) {
        now.hidden = answer === null;
        // Also the description of the question, so empty when there is no answer.
        now.textContent = answer === null ? '' : `Now: analytics are ${answer === 'yes' ? 'on' : 'off'}.`;
      }
      question.hidden = false;
      question.focus();
    });
  }

  // Opened again by the visitor: Escape leaves the answer as it was.
  question.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && currentAnswer() !== null) close();
  });

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) sync();
  });
  // Going back can restore a page as it was before the answer.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) sync();
  });

  sync();
}

export {};
