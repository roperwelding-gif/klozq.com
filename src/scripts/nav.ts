// Header behaviour (bundled by Astro into an external module: no inline JS).
// The header works without this file; see the comment in Nav.astro.

const header = document.querySelector<HTMLElement>('[data-site-header]');

if (header) {
  header.dataset.enhanced = 'true';

  // --- desktop dropdowns: click-to-open disclosures ---------------------------
  const triggers = Array.from(header.querySelectorAll<HTMLButtonElement>('[data-menu-trigger]'));
  const isOpen = (t: HTMLButtonElement) => t.getAttribute('aria-expanded') === 'true';
  const setMenu = (t: HTMLButtonElement, open: boolean) => t.setAttribute('aria-expanded', String(open));
  const closeAll = (except?: HTMLButtonElement) => {
    for (const t of triggers) if (t !== except && isOpen(t)) setMenu(t, false);
  };

  for (const trigger of triggers) {
    const item = trigger.closest<HTMLElement>('[data-menu]');
    trigger.addEventListener('click', () => {
      const open = !isOpen(trigger);
      closeAll(trigger);
      setMenu(trigger, open);
    });
    item?.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen(trigger)) {
        event.preventDefault();
        setMenu(trigger, false);
        trigger.focus();
      }
    });
    item?.addEventListener('focusout', (event) => {
      const next = event.relatedTarget as Node | null;
      if (!next || !item.contains(next)) setMenu(trigger, false);
    });
  }

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    if (!target?.closest('[data-menu]')) closeAll();
  });

  // --- mobile menu -------------------------------------------------------------
  const toggle = header.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
  const fallback = header.querySelector<HTMLElement>('[data-mobile-fallback]');
  const panel = header.querySelector<HTMLElement>('[data-mobile-menu]');

  if (toggle && panel) {
    toggle.hidden = false;
    if (fallback) fallback.hidden = true;

    // Each menu is a <details> group: collapsed when the panel opens, and at
    // most one open at a time, so the list stays short.
    const groups = Array.from(panel.querySelectorAll<HTMLDetailsElement>('[data-mobile-group]'));
    for (const group of groups) {
      group.addEventListener('toggle', () => {
        if (group.open) for (const other of groups) if (other !== group) other.open = false;
      });
    }

    // Links inside a collapsed group are not reachable, whatever their layout.
    const reachable = (el: HTMLElement) =>
      el.offsetParent !== null && (el.matches('summary') || !el.closest('details:not([open])'));
    const focusables = () =>
      Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary')).filter(reachable);

    const setOpen = (open: boolean, returnFocus = false) => {
      toggle.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      document.documentElement.classList.toggle('menu-open', open);
      if (open) for (const group of groups) group.open = false;
      if (open) focusables()[0]?.focus();
      else if (returnFocus) toggle.focus();
    };

    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

    header.addEventListener('keydown', (event) => {
      if (panel.hidden) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false, true);
        return;
      }
      if (event.key !== 'Tab') return;
      // Keep focus on the toggle and the panel while the panel covers the page.
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!event.shiftKey && active === last) {
        event.preventDefault();
        toggle.focus();
      } else if (event.shiftKey && active === toggle) {
        event.preventDefault();
        last?.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        toggle.focus();
      }
    });

    // Same-page links (and any navigation) close the panel.
    panel.addEventListener('click', (event) => {
      if ((event.target as Element | null)?.closest('a')) setOpen(false);
    });

    // Growing past the desktop breakpoint closes it.
    const desktop = window.matchMedia('(min-width: 1024px)');
    desktop.addEventListener('change', (event) => {
      if (event.matches && !panel.hidden) setOpen(false);
    });
  }
}
