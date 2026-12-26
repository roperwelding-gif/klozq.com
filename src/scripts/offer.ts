// The offer for new accounts on the home page and on the landing page for ads: the
// bar above the header (OfferBar.astro) and the pop-up (OfferPopup.astro). Both
// load this file. The two pages share what it remembers: a bar closed on one is
// closed on the other, and the pop-up comes on the first of them only.
//
// - The bar can be closed, and then stays closed for a month.
// - The pop-up opens 3 seconds after the page, and once per visitor. It waits for
//   nothing, so it also opens over the question about cookies or an open menu.
//   The owner chose the once on 25 December 2026. Before, it came on every visit.
//
// That the bar was closed and that the pop-up was shown are in localStorage, and
// never come to us. The privacy policy says so (/privacy/#cookies), so they
// change together.
import { track } from './consent';

const POPUP_AFTER_MS = 3000;

// ------------------------------------------------------ what the browser remembers

const STORAGE_KEY = 'klozq-offer';

/** When the bar was closed, and when the pop-up was shown. */
interface Remembered {
  bar?: number;
  popup?: number;
}

/** Empty when the browser blocks storage, or has something else there. */
function remembered(): Remembered {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return value && typeof value === 'object' ? value : {};
  } catch {
    return {};
  }
}

/** Keeps the rest of what is there. False when the browser blocks storage. */
function remember(what: Remembered): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...remembered(), ...what }));
    return true;
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------- the bar

const CLOSED_FOR_MS = 30 * 24 * 60 * 60 * 1000;

const bar = document.querySelector<HTMLElement>('[data-offer-bar]');
const closeBar = bar?.querySelector<HTMLButtonElement>('[data-offer-close]');

function wasClosed(): boolean {
  const age = Date.now() - Number(remembered().bar ?? 0);
  return age >= 0 && age < CLOSED_FOR_MS;
}

if (bar && closeBar) {
  bar.hidden = wasClosed();
  closeBar.hidden = false;
  closeBar.addEventListener('click', () => {
    bar.hidden = true;
    // When the browser blocks storage, the bar is back on the next visit.
    remember({ bar: Date.now() });
  });
}

// ------------------------------------------------------------------- the pop-up

const popup = document.querySelector<HTMLDialogElement>('[data-offer-pop]');
const form = popup?.querySelector<HTMLFormElement>('[data-offer-form]');
const email = form?.querySelector<HTMLInputElement>('input[type="email"]');
const problem = form?.querySelector<HTMLElement>('[data-offer-problem]');

if (popup && form && email && problem) {
  // It looks when the time is up, so two tabs do not both show it. A browser that
  // blocks storage cannot tell us it was shown, so there it stays away.
  setTimeout(() => {
    if (!remembered().popup && remember({ popup: Date.now() })) popup.showModal();
  }, POPUP_AFTER_MS);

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

// ----------------------------------- clicks on the bar and on the closing band

document.addEventListener('click', (event) => {
  const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-offer-cta]') : null;
  if (link?.dataset.offerCta) track('cta_click', { cta_place: link.dataset.offerCta });
});
