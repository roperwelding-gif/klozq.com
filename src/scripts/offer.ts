// The offer for new accounts on the home page: the bar above the header
// (OfferBar.astro) and the pop-up (OfferPopup.astro). Both load this file.
//
// - The bar can be closed, and then stays closed for a month.
// - The pop-up opens 3 seconds after the page, on every visit and for everybody:
//   also over the question about cookies or an open menu, and for somebody who
//   closed it before. The owner chose that on 24 December 2026.
//
// That the bar was closed is in localStorage and never comes to us. The privacy
// policy says so (/privacy/#cookies), so the two change together.
import { track } from './consent';

const POPUP_AFTER_MS = 3000;

// ---------------------------------------------------------------------- the bar

const STORAGE_KEY = 'klozq-offer';
const CLOSED_FOR_MS = 30 * 24 * 60 * 60 * 1000;

const bar = document.querySelector<HTMLElement>('[data-offer-bar]');
const closeBar = bar?.querySelector<HTMLButtonElement>('[data-offer-close]');

/** False when the browser blocks storage, or has something else there. */
function wasClosed(): boolean {
  try {
    const closed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as { bar?: number } | null;
    const age = Date.now() - Number(closed?.bar ?? 0);
    return age >= 0 && age < CLOSED_FOR_MS;
  } catch {
    return false;
  }
}

if (bar && closeBar) {
  bar.hidden = wasClosed();
  closeBar.hidden = false;
  closeBar.addEventListener('click', () => {
    bar.hidden = true;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ bar: Date.now() }));
    } catch {
      // The browser blocks storage, so the bar is back on the next visit.
    }
  });
}

// ------------------------------------------------------------------- the pop-up

const popup = document.querySelector<HTMLDialogElement>('[data-offer-pop]');
const form = popup?.querySelector<HTMLFormElement>('[data-offer-form]');
const email = form?.querySelector<HTMLInputElement>('input[type="email"]');
const problem = form?.querySelector<HTMLElement>('[data-offer-problem]');

if (popup && form && email && problem) {
  setTimeout(() => popup.showModal(), POPUP_AFTER_MS);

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
