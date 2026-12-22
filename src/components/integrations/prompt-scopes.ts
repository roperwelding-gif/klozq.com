// The scopes an API key needs before it is offered a prompt, as planned in the
// product's docs/BUILD-PLAN.md.
import { PROMPTS, type Scope } from '~/data/tools';

interface PromptAccess {
  scopes: readonly Scope[];
  /** A scope the workflow can use on top, as a short phrase after the scopes. */
  extra?: { scope: Scope; why: string };
}

export const PROMPT_ACCESS: Readonly<Record<string, PromptAccess>> = {
  prospect_for_icp: { scopes: ['read', 'web'] },
  find_people_at_company: { scopes: ['read', 'web'] },
  company_deep_dive: { scopes: ['read', 'web'] },
  competitor_battlecard: { scopes: ['read', 'web'] },
  triage_signals: { scopes: ['read', 'write'] },
};

/** Access for a prompt; throws when tools.ts gains a prompt this map lacks. */
export function promptAccess(name: string): PromptAccess {
  const access = PROMPT_ACCESS[name];
  if (!access) throw new Error(`[prompt-scopes] no scopes recorded for prompt "${name}"`);
  return access;
}

PROMPTS.forEach((p) => promptAccess(p.name));
