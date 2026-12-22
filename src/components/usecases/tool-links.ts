// rich() from src/lib/text.ts, plus links: a tool name in `backticks` becomes
// a link to its row in the tool reference, so running text can carry the
// names without repeating them as chips.
import { TOOLS, toolAnchor } from '~/data/tools';
import { rich } from '~/lib/text';

const NAMES = new Set(TOOLS.map((t) => t.name));

export function richTools(text: string): string {
  return rich(text).replace(/<code>([a-z_]+)<\/code>/g, (code, name: string) =>
    NAMES.has(name) ? `<a class="tool-link" href="/tools/#${toolAnchor(name)}">${code}</a>` : code,
  );
}
