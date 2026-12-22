// The waitlist form: checks the address, then a JSON POST to Web3Forms
// (https://api.web3forms.com/submit, allowed by the CSP's connect-src and
// form-action). Settings arrive through data- attributes on the form; nothing
// here is inline in the HTML. Runs for every form[data-waitlist] on the page.

// There is no confirmation email, so a slip has to show here: a missing ending,
// or what came along with a pasted address, such as "mailto:", a bracket or a
// full stop. After the @ only letters (of any alphabet), digits and hyphens.
const EMAIL = /^[^\s@,;:<>()[\]"\\]+@(?:[\p{L}\p{M}\p{N}-]+\.)+[\p{L}\p{M}\p{N}-]{2,}$/u;

/** Give up on a request that hangs, so the visitor can try again. */
const SEND_TIMEOUT_MS = 30_000;

/** What is wrong with the address, or an empty string. */
function problemWith(address: string): string {
  if (!address) return 'Add your email, so we can invite you.';
  if (!EMAIL.test(address)) return 'Enter a full email address, like you@company.com.';
  return '';
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-waitlist]')) {
  const { key, subject = '', fromName, contact = '', success = '/thanks/' } = form.dataset;
  const field = form.querySelector<HTMLInputElement>('input[name="email"]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const error = form.querySelector<HTMLElement>('[data-error]');
  const status = form.querySelector<HTMLElement>('[data-status]');

  // No key at build time: everything stays switched off, and the form says so.
  if (!key || !field || !button || !error || !status) continue;
  button.disabled = false;

  let sending = false;

  /** Not `disabled` while it sends: that would take the keyboard focus away. */
  const setSending = (on: boolean) => {
    sending = on;
    field.readOnly = on;
    button.setAttribute('aria-busy', String(on));
    button.setAttribute('aria-disabled', String(on));
  };

  const setError = (message: string) => {
    field.setAttribute('aria-invalid', String(message !== ''));
    error.textContent = message;
  };

  const setStatus = (state: 'idle' | 'busy' | 'error', ...content: (string | Node)[]) => {
    status.dataset.state = state;
    status.replaceChildren(...content);
  };

  // A message stays until the address is right, and goes the moment it is.
  field.addEventListener('input', () => {
    if (error.textContent && !problemWith(field.value.trim())) setError('');
  });

  // Going back from /thanks/ can restore this page exactly as it was left, with
  // the button still busy.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    setSending(false);
    setStatus('idle');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;

    const email = field.value.trim();
    const problem = problemWith(email);
    setError(problem);
    setStatus('idle');
    if (problem) {
      field.focus();
      return;
    }

    // Honeypot ticked: a bot. Pretend it worked and send nothing.
    if (new FormData(form).has('botcheck')) {
      window.location.assign(success);
      return;
    }

    setSending(true);
    setStatus('busy', 'Sending your email address...');
    const request = new AbortController();
    const timer = window.setTimeout(() => request.abort(), SEND_TIMEOUT_MS);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: request.signal,
        body: JSON.stringify({ access_key: key, subject, from_name: fromName, email }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean };
      if (!response.ok || result.success === false) throw new Error(`HTTP ${response.status}`);
      window.location.assign(success);
    } catch {
      const link = document.createElement('a');
      link.href = `mailto:${contact}?subject=${encodeURIComponent(subject)}`;
      link.textContent = contact;
      setSending(false);
      setStatus('error', 'That did not work. Try again in a minute, or write to ', link, ' to join.');
      status.scrollIntoView({ block: 'nearest' }); // clear of the question about cookies
    } finally {
      window.clearTimeout(timer);
    }
  });
}
