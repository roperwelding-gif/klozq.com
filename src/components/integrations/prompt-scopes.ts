// The scopes an API key needs before it is offered a prompt. Source: the
// `scopes` of each prompt in the product's src/mcp/prompts.ts, checked with
// prompts/list on the dev server (DESIGN.md 14.6 describes the prompts but
// not this rule).
import { PROMPTS, type Scope } from '~/data/tools';

interface PromptAccess {
  scopes: readonly Scope[];
  /** A scope the workflow can use on top, as a short phrase after the scopes. */
  extra?: { scope: Scope; why: string };
}

export const PROMPT_ACCESS: Readonly<Record<string, PromptAccess>> = {
  prospect_for_icp: { scopes: ['read', 'write', 'web'] },
  find_people_at_account: { scopes: ['read', 'write'] },
  // Offered to read-only keys, but its last step is save_research (write).
  account_deep_dive: { scopes: ['read'], extra: { scope: 'write', why: 'to save the note' } },
  competitor_battlecard: { scopes: ['read', 'write'] },
  triage_signals: { scopes: ['read', 'write'] },
};

/** Access for a prompt; throws when tools.ts gains a prompt this map lacks. */
export function promptAccess(name: string): PromptAccess {
  const access = PROMPT_ACCESS[name];
  if (!access) throw new Error(`[prompt-scopes] no scopes recorded for prompt "${name}"`);
  return access;
}

PROMPTS.forEach((p) => promptAccess(p.name));
