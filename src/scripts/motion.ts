// "Pause motion": the button in the band of tools (landing/ToolMarquee.astro),
// which loads this file. So it runs on the pages that show the band: the home
// page and the landing page for ads.
//
// A press puts the class "lp-paused" on <html>, and the next one takes it off.
// The styles hold everything that loops still while it is there: the band's
// own, and src/styles/landing.css for the rest of the landing page.
//
// The button is hidden in the HTML. It shows only where this script runs and
// the visitor did not ask their system for less motion. Everywhere else nothing
// loops, so there is nothing to stop.
//
// Another script can follow along. Every press sends MOTION_EVENT on the
// document, and its detail says whether motion now stands still.
// src/scripts/landing.ts stops and starts the example in the hero that way.

/** Sent on the document with every press of "Pause motion". */
export const MOTION_EVENT = 'motion:pause';

export interface MotionDetail {
  /** True while motion stands still. */
  paused: boolean;
}

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-lp-motion]');

if (button && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const label = button.querySelector<HTMLElement>('[data-lp-motion-label]');
  button.hidden = false;
  button.addEventListener('click', () => {
    const paused = root.classList.toggle('lp-paused');
    button.dataset.state = paused ? 'paused' : 'playing';
    if (label) label.textContent = paused ? 'Play motion' : 'Pause motion';
    document.dispatchEvent(new CustomEvent<MotionDetail>(MOTION_EVENT, { detail: { paused } }));
  });
}
