// The script of the landing page for ads (/find-leads/). LandingLayout loads
// it, so it runs on that page only. The page is complete without it: the
// comment at the top of src/styles/landing.css says how.
//
// For every visitor:
// - A click on a call to action is reported to Tag Manager as "cta_click", with
//   where the button stands. track() does nothing unless the visitor accepted
//   cookies (src/scripts/consent.ts, and README.md, "Analytics").
// - The header gets its line once it stands at the top of a scrolled page, and
//   marks the part of the page that is on screen.
// - On a phone, the bar with the button comes up when the hero's button is gone.
//
// The rest is motion, and a visitor who asked their system for less of it gets
// none: parts come in as they scroll into view, the example in the hero plays,
// the scores count up, and a light follows the pointer across a card. "Pause
// motion" stops what keeps moving by itself. The button belongs to the band of
// tools and has a script of its own (src/scripts/motion.ts), because the home
// page shows the band too. Here the example in the hero stops and goes on with it.
import { track } from './consent';
import { MOTION_EVENT, type MotionDetail } from './motion';

const root = document.documentElement;
const canObserve = 'IntersectionObserver' in window;

/** The example in the hero, as far as "Pause motion" needs it. */
interface Player {
  pause(): void;
  resume(): void;
}

// ------------------------------------------------------------ every visitor

function trackClicks() {
  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-lp-cta]') : null;
    if (button) track('cta_click', { cta_place: button.dataset.lpCta ?? '' });
  });
}

function watchHeader() {
  const header = document.querySelector<HTMLElement>('[data-lp-header]');
  if (!header) return;

  let queued = false;
  const update = () => {
    queued = false;
    // The offer's bar stands above the header, so the header gets to the top later.
    header.classList.toggle('is-stuck', window.scrollY > 8 && header.getBoundingClientRect().top <= 0);
  };
  window.addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();

  // Mark the link of the section that crosses the middle of the window.
  const links = new Map<Element, HTMLAnchorElement>();
  for (const link of header.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    const section = document.getElementById(link.hash.slice(1));
    if (section) links.set(section, link);
  }
  if (links.size === 0 || !canObserve) return;
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = links.get(entry.target);
        if (!link) continue;
        if (entry.isIntersecting) {
          for (const other of links.values()) other.removeAttribute('aria-current');
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  for (const section of links.keys()) spy.observe(section);
}

/** The bar at the bottom of a phone's screen: on between the hero's button and the closing band. */
function watchDock() {
  const dock = document.querySelector<HTMLElement>('[data-lp-dock]');
  const first = document.querySelector<HTMLElement>('[data-lp-cta="hero"]');
  const last = document.querySelector<HTMLElement>('[data-lp-close]');
  if (!dock || !first || !last || !canObserve) return;

  let pastFirst = false;
  let atEnd = false;
  const update = () => dock.classList.toggle('is-on', pastFirst && !atEnd);
  new IntersectionObserver(([entry]) => {
    if (!entry) return;
    pastFirst = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    update();
  }).observe(first);
  new IntersectionObserver(([entry]) => {
    if (!entry) return;
    atEnd = entry.isIntersecting || entry.boundingClientRect.top < 0;
    update();
  }).observe(last);
}

// ------------------------------------------------------------------- motion

const targets = new WeakMap<HTMLElement, number>();
const turns = new WeakMap<HTMLElement, number>();

/**
 * Counts a number up from 0 to what the element says. Screen readers keep the
 * real number all the while: the counting copy is hidden from them.
 */
function countUp(el: HTMLElement, ms = 900) {
  const target = targets.get(el) ?? Number.parseInt(el.textContent ?? '', 10);
  if (!Number.isFinite(target) || target <= 0) return;
  targets.set(el, target);
  const turn = (turns.get(el) ?? 0) + 1;
  turns.set(el, turn);

  // Keep the width the real number has, so nothing next to it moves while a
  // wider or a narrower number passes.
  el.style.width = '';
  el.textContent = String(target);
  const width = Number.parseFloat(getComputedStyle(el).width);
  if (Number.isFinite(width) && width > 0) el.style.width = `${width}px`;

  const real = document.createElement('span');
  real.className = 'sr-only';
  real.textContent = String(target);
  const shown = document.createElement('span');
  shown.setAttribute('aria-hidden', 'true');
  shown.textContent = '0';
  el.replaceChildren(real, shown);

  const began = performance.now();
  const tick = (now: number) => {
    if (turns.get(el) !== turn) return;
    const t = Math.min(1, Math.max(0, (now - began) / ms));
    shown.textContent = String(Math.round((1 - (1 - t) ** 3) * target));
    if (t < 1) {
      requestAnimationFrame(tick);
      return;
    }
    el.textContent = String(target);
    el.style.width = '';
  };
  requestAnimationFrame(tick);
}

/** Parts come in when they scroll into view. landing.css holds the same list of what a part is. */
function setUpReveals() {
  const parts = Array.from(document.querySelectorAll<HTMLElement>('[data-lp-reveal], .lp-sec .section-head'));

  const bringIn = (el: HTMLElement, moving: boolean) => {
    el.classList.add('is-in');
    const score = moving && el.matches('[data-lp-score]') ? el.querySelector<HTMLElement>('.score-num') : null;
    if (score) window.setTimeout(() => countUp(score, 1100), 250);
  };

  if (!canObserve) {
    for (const el of parts) bringIn(el, false);
    return;
  }
  // A browser that knows "scripting" has hidden the parts from the start. In
  // another one they are on screen, so what is in view stays as it is.
  const hiddenFromStart = window.matchMedia('(scripting: enabled)').matches;
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Above the window: the page opened further down, so it is already past.
        const passed = entry.boundingClientRect.bottom <= 0;
        if (!entry.isIntersecting && !passed) continue;
        bringIn(entry.target as HTMLElement, !passed);
        seen.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  for (const el of parts) {
    if (!hiddenFromStart && el.getBoundingClientRect().top < window.innerHeight) bringIn(el, false);
    else seen.observe(el);
  }
}

/** Splits the text of an element in what is shown and what is still to come, without moving a word. */
function splitText(holder: HTMLElement) {
  const text = holder.textContent ?? '';
  const typed = document.createElement('span');
  typed.className = 'lp-typed';
  const rest = document.createElement('span');
  rest.className = 'lp-rest';
  holder.replaceChildren(typed, rest);
  const show = (upTo: number) => {
    typed.textContent = text.slice(0, upTo);
    rest.textContent = text.slice(upTo);
  };
  show(text.length);
  return { text, show };
}

function wordEnds(text: string): number[] {
  const ends: number[] = [];
  for (let i = 1; i <= text.length; i += 1) {
    if (i === text.length || text[i] === ' ') ends.push(i);
  }
  return ends;
}

const STOPPED = Symbol('stopped');
const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/**
 * The example in the hero (AgentDemo.astro). It plays once when it comes into
 * view. Its button pauses it, goes on, and plays it again from the start.
 */
function setUpDemo(): Player | null {
  const demo = document.querySelector<HTMLElement>('[data-lp-demo]');
  const control = demo?.querySelector<HTMLButtonElement>('[data-lp-demo-control]');
  if (!demo || !control) return null;

  const card = demo.querySelector<HTMLElement>('[data-lp-card]');
  const score = card?.querySelector<HTMLElement>('[data-lp-count]') ?? null;
  const steps = Array.from(demo.querySelectorAll<HTMLElement>('[data-lp-step]')).map((el) => {
    const holder = el.querySelector<HTMLElement>('[data-lp-text]');
    return { el, kind: el.dataset.lpStep ?? '', words: holder ? splitText(holder) : null };
  });

  type State = 'idle' | 'playing' | 'paused' | 'done';
  const LABELS: Record<State, string> = { idle: 'Play', playing: 'Pause', paused: 'Play', done: 'Play again' };
  let state: State = 'idle';
  /** Goes up with every start, so an older run knows that it has to stop. */
  let run = 0;
  let wake: (() => void) | null = null;

  const setState = (next: State) => {
    state = next;
    demo.dataset.state = next;
    control.textContent = LABELS[next];
  };
  const isPaused = () => state === 'paused';
  const goOn = () => {
    wake?.();
    wake = null;
  };

  /** Waits, but not while the example is paused. Throws when another run has started. */
  const wait = async (ms: number, mine: number) => {
    let left = ms;
    while (left > 0) {
      if (mine !== run) throw STOPPED;
      if (isPaused()) {
        await new Promise<void>((resolve) => {
          wake = resolve;
        });
        continue;
      }
      const slice = Math.min(left, 40);
      await sleep(slice);
      left -= slice;
    }
    if (mine !== run) throw STOPPED;
  };

  const reset = () => {
    for (const step of steps) {
      step.el.dataset.state = 'wait';
      step.words?.show(0);
    }
    if (card) card.dataset.state = 'wait';
  };

  const play = async () => {
    run += 1;
    const mine = run;
    goOn();
    reset();
    setState('playing');
    try {
      // Right after the page opened, the hero comes in first.
      await wait(performance.now() < 2500 ? 900 : 250, mine);
      for (const step of steps) {
        step.el.dataset.state = 'run';
        if (step.kind === 'type' && step.words) {
          const { text, show } = step.words;
          // A long question is typed fast, and a short one slowly enough to see.
          const pace = Math.max(16, Math.min(45, 1300 / Math.max(1, text.length)));
          for (let i = 1; i <= text.length; i += 1) {
            show(i);
            await wait(pace, mine);
          }
          await wait(380, mine);
        } else if (step.kind === 'say' && step.words) {
          const { text, show } = step.words;
          for (const end of wordEnds(text)) {
            show(end);
            await wait(55, mine);
          }
          await wait(520, mine);
        } else {
          await wait(700, mine);
        }
        step.el.dataset.state = 'done';
        if (card && step.el.dataset.lpShows === 'card') {
          card.dataset.state = 'on';
          if (score) countUp(score);
          await wait(500, mine);
        } else {
          await wait(150, mine);
        }
      }
      if (card) card.dataset.state = 'on';
      setState('done');
    } catch (reason) {
      if (reason !== STOPPED) throw reason;
    }
  };

  /** The whole session at once: for a visitor who paused motion before the example came into view. */
  const finish = () => {
    for (const step of steps) {
      step.el.dataset.state = 'done';
      step.words?.show(step.words.text.length);
    }
    if (card) card.dataset.state = 'on';
    setState('done');
  };

  const pause = () => {
    if (state === 'playing') setState('paused');
  };
  const resume = () => {
    if (state !== 'paused') return;
    setState('playing');
    goOn();
  };

  reset();
  setState('idle');
  control.hidden = false;
  control.addEventListener('click', () => {
    if (state === 'playing') pause();
    else if (state === 'paused') resume();
    else void play();
  });

  if (canObserve) {
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        if (state !== 'idle') return;
        if (root.classList.contains('lp-paused')) finish();
        else void play();
      },
      { threshold: 0.25 },
    );
    seen.observe(demo);
  } else {
    void play();
  }

  return { pause, resume };
}

/** A soft light follows the pointer across a card (landing.css reads --lp-x and --lp-y). */
function setUpSpotlight() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  for (const card of document.querySelectorAll<HTMLElement>('[data-lp-spot]')) {
    card.addEventListener('pointermove', (event) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--lp-x', `${Math.round(event.clientX - box.left)}px`);
      card.style.setProperty('--lp-y', `${Math.round(event.clientY - box.top)}px`);
    });
  }
}

/**
 * "Pause motion" stops what keeps moving by itself, and the example with it.
 * src/scripts/motion.ts has the button and sets "lp-paused" for the styles.
 */
function followMotionButton(demo: Player | null) {
  if (!demo) return;
  document.addEventListener(MOTION_EVENT, (event) => {
    if ((event as CustomEvent<MotionDetail>).detail.paused) demo.pause();
    else demo.resume();
  });
}

// Only the landing page has this header, and the script is loaded nowhere else.
if (document.querySelector('[data-lp-header]')) {
  trackClicks();
  watchHeader();
  watchDock();

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Both put their parts in the state to start from. Only then may the page
    // know that the script runs, so that nothing shows for a moment in between.
    const demo = setUpDemo();
    setUpReveals();
    root.classList.add('lp-ready');
    setUpSpotlight();
    followMotionButton(demo);
  }
}
