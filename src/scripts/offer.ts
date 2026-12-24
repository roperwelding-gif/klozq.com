// The offer for new accounts on the home page: the bar above the header
// (OfferBar.astro) and the pop-up (OfferPopup.astro). Both load this file.
//
// - The bar can be closed, and then stays closed for a month.
// - The pop-up opens once, for a visitor who has read on for a while. It stays
//   away for a month after that, and for somebody who closed the bar or went to
//   the app from this page.
//
// What the visitor did is in localStorage and never comes to us. The privacy
// policy says so (/privacy/#cookies), so the two change together. A browser that
// blocks storage gets no pop-up, because it would come back on every visit.
import { track } from './consent';

type Part = 'bar' | 'popup';

const STORAGE_KEY = 'klozq-offer';
const VALID_MS = 30 * 24 * 60 * 60 * 1000;
/** Nobody who has just arrived gets the pop-up, also not when the browser starts further down the page. */
const READING_MS = 5000;

/** When the visitor was done with a part, in epoch ms. Throws when the browser blocks storage. */
function read(): Partial<Record<Part, number>> {
  const raw = localStorage.getItem(STORAGE_KEY);
  try {
    return (JSON.parse(raw ?? '{}') ?? {}) as Partial<Record<Part, number>>;
  } catch {
    return {};
  }
}

function isDone(part: Part): boolean {
  try {
    const age = Date.now() - Number(read()[part] ?? 0);
    return age >= 0 && age < VALID_MS;
  } catch {
    return part === 'popup';
  }
}

/** False when the browser cannot remember it. */
function setDone(...parts: Part[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...read(), ...Object.fromEntries(parts.map((part) => [part, Date.now()])) }));
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------- the bar

const bar = document.querySelector<HTMLElement>('[data-offer-bar]');
const closeBar = bar?.querySelector<HTMLButtonElement>('[data-offer-close]');

if (bar && closeBar) {
  bar.hidden = isDone('bar');
  closeBar.hidden = false;
  closeBar.addEventListener('click', () => {
    bar.hidden = true;
    setDone('bar', 'popup');
  });
}

// ------------------------------------------------------------------- the pop-up

const popup = document.querySelector<HTMLDialogElement>('[data-offer-pop]');
const form = popup?.querySelector<HTMLFormElement>('[data-offer-form]');
const email = form?.querySelector<HTMLInputElement>('input[type="email"]');
const problem = form?.querySelector<HTMLElement>('[data-offer-problem]');
const from = document.getElementById(popup?.dataset.offerAfter ?? '');

if (popup && form && email && problem && from && !isDone('popup')) {
  const open = () => {
    const isAsking = document.querySelector('[data-consent]:not([hidden])') !== null;
    if (isAsking || performance.now() < READING_MS || document.documentElement.classList.contains('menu-open')) return;
    sections.disconnect();
    if (!isDone('popup') && setDone('popup')) popup.showModal();
  };

  // It opens as a section comes into view: `from`, or a later one when it could not open there.
  const sections = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && open(), { rootMargin: '0px 0px -40% 0px' });
  for (let section: Element | null = from; section; section = section.nextElementSibling) sections.observe(section);

  // On the close button, or next to the card.
  popup.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (target.closest('[data-offer-close]') || !target.closest('[data-offer-card]')) popup.close();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const address = email.value.trim();
    // The same check as the app's own page for a new account.
    if (!/^\S+@\S+\.\S+$/.test(address)) {
      problem.textContent = 'Type your email address, such as you@company.com.';
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      return;
    }
    track('cta_click', { cta_place: 'popup' });
    location.assign(`${form.dataset.offerTo}#${encodeURIComponent(address)}`);
  });
  email.addEventListener('input', () => {
    problem.textContent = '';
    email.removeAttribute('aria-invalid');
  });
}

// --------------------------------------------------------- on the way to the app

/** Somebody who goes to the app has seen the offer, or has an account already. */
const appOrigin = new URL(form?.dataset.offerTo ?? bar?.querySelector('a')?.href ?? location.href).origin;

document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  if (!link || link.origin !== appOrigin || appOrigin === location.origin) return;
  setDone('popup');
  if (link.dataset.offerCta) track('cta_click', { cta_place: link.dataset.offerCta });
});
