// Shared prop types for data-driven components. Import them from here:
//   import type { TerminalLine, FeatureItem, Step, FAQItem } from '~/lib/types';
import type { IconName } from './icons';

/** One line of an illustrative session in <Terminal>. */
export type TerminalLine =
  | { kind: 'command'; text: string } // a shell command after a "$" prompt
  | { kind: 'comment'; text: string } // a muted note, e.g. "# then, in Claude Code"
  | { kind: 'prompt'; text: string; who?: string } // what the person asks the agent
  | { kind: 'call'; tool: string; detail?: string } // a tool call and a short result
  | { kind: 'reply'; text: string; who?: string } // the agent's answer
  | { kind: 'point'; text: string; source: string } // one point of that answer, with the page behind it
  | { kind: 'output'; text: string }; // plain output

/** One item in <FeatureList>. Bodies are plain text; `backticks` render as code. */
export interface FeatureItem {
  title: string;
  body?: string;
  icon?: IconName;
  href?: string;
  /** Tool names rendered as chips linking to /tools/. */
  tools?: string[];
}

/** One step in <Steps>. */
export interface Step {
  title: string;
  /** Plain text; `backticks` render as code. */
  body: string;
  tools?: string[];
}

/** One question in <FAQ>. */
export interface FAQItem {
  q: string;
  /** Answer HTML (authored in the repo): <p>, <a>, <code>, <ul> are fine. */
  a: string;
}
