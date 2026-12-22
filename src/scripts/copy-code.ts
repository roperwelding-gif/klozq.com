// Progressive copy buttons for CodeBlock. The button ships `hidden` and is
// revealed only where the Clipboard API is available.
const blocks = document.querySelectorAll<HTMLElement>('[data-code-block]');

if (blocks.length > 0 && navigator.clipboard && window.isSecureContext) {
  for (const block of blocks) {
    const button = block.querySelector<HTMLButtonElement>('[data-copy]');
    const label = block.querySelector<HTMLElement>('[data-copy-label]');
    const pre = block.querySelector('pre');
    if (!button || !pre) continue;
    button.hidden = false;
    let timer: number | undefined;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, ''));
        if (label) label.textContent = 'Copied';
      } catch {
        if (label) label.textContent = 'Copy failed';
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (label) label.textContent = 'Copy';
      }, 2000);
    });
  }
}
