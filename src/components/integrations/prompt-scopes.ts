// The scopes an API key needs before it is offered a prompt, as in the
// product's docs/DESIGN.md §14.6 and src/mcp/prompts.ts.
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
  build_icp_profile: { scopes: ['read', 'write', 'web'] },
  find_lookalike_companies: { scopes: ['read', 'web'] },
  prospect_by_signal: { scopes: ['read', 'web'], extra: { scope: 'write', why: 'to watch the companies you keep' } },
  prospect_by_technology: { scopes: ['read', 'web'] },
  local_lead_list: { scopes: ['web'] },
  build_lead_list: { scopes: ['read', 'web'] },
  research_lead_table: { scopes: ['web'] },
  draft_outreach: { scopes: ['read', 'web'] },
  compare_competitors: { scopes: ['read', 'web'], extra: { scope: 'write', why: 'to watch them' } },
  enrich_crm_companies: { scopes: ['read', 'web'] },
  set_up_monitoring: { scopes: ['read', 'write', 'web'] },
  signal_digest: { scopes: ['read'], extra: { scope: 'write', why: 'to mark signals as reviewed' } },
};

/** Access for a prompt; throws when tools.ts gains a prompt this map lacks. */
export function promptAccess(name: string): PromptAccess {
  const access = PROMPT_ACCESS[name];
  if (!access) throw new Error(`[prompt-scopes] no scopes recorded for prompt "${name}"`);
  return access;
}

PROMPTS.forEach((p) => promptAccess(p.name));
