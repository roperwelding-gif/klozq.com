// Early access form: client-side validation, then a JSON POST to Web3Forms
// (https://api.web3forms.com/submit, allowed by the CSP's connect-src and
// form-action). Configuration arrives through data- attributes on the form;
// nothing here is inline in the HTML.

type Field = HTMLInputElement | HTMLTextAreaElement;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Give up on a request that hangs, so the visitor can try again. */
const SEND_TIMEOUT_MS = 30_000;

function messageFor(field: Field): string {
  const value = field.value.trim();
  if (field.name === 'email') {
    if (!value) return 'Enter your work email.';
    if (!EMAIL.test(value)) return 'Enter an email address like name@company.com.';
    return '';
  }
  if (!value) {
    if (field.name === 'name') return 'Enter your name.';
    if (field.name === 'company') return 'Enter your company.';
    if (field.name === 'message') return 'Tell us what you want your agents to do.';
  }
  return '';
}

function setError(form: HTMLFormElement, field: Field, message: string) {
  const error = form.querySelector<HTMLElement>(`#${field.id}-error`);
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (error) {
    error.textContent = message;
    error.hidden = !message;
  }
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-early-access]')) {
  const { endpoint = '', key = '', subject = '', fromName = '', success = '/thanks/' } = form.dataset;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const status = form.querySelector<HTMLElement>('[data-status]');
  const fields = Array.from(form.querySelectorAll<Field>('input[required], textarea[required]'));

  // No key at build time: the fieldset is disabled and the note explains why.
  if (!key || !endpoint || !submit) continue;
  submit.disabled = false;

  const say = (text: string, state: 'idle' | 'error' | 'busy' = 'idle') => {
    if (!status) return;
    status.textContent = text;
    status.dataset.state = state;
  };

  const ready = () => {
    submit.disabled = false;
    submit.removeAttribute('aria-busy');
  };

  // Going back from /thanks/ can restore this page exactly as it was left, with
  // the button disabled and "Sending..." still showing.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    ready();
    say('');
  });

  for (const field of fields) {
    field.addEventListener('blur', () => {
      if (field.getAttribute('aria-invalid') === 'true' || field.value) setError(form, field, messageFor(field));
    });
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') setError(form, field, messageFor(field));
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    let firstInvalid: Field | null = null;
    for (const field of fields) {
      const message = messageFor(field);
      setError(form, field, message);
      if (message && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      say('Please check the highlighted fields.', 'error');
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    // Honeypot ticked: a bot. Pretend it worked and send nothing.
    if (data.get('botcheck')) {
      window.location.assign(success);
      return;
    }

    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    say('Sending your request...', 'busy');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(SEND_TIMEOUT_MS) : undefined,
        body: JSON.stringify({
          access_key: key,
          subject,
          from_name: fromName,
          name: String(data.get('name') ?? '').trim(),
          email: String(data.get('email') ?? '').trim(),
          company: String(data.get('company') ?? '').trim(),
          message: String(data.get('message') ?? '').trim(),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean };
      if (!response.ok || result.success === false) throw new Error(`HTTP ${response.status}`);
      window.location.assign(success);
    } catch {
      say('We could not send your request. Check your connection and try again in a minute.', 'error');
      ready();
    }
  });
}
