// Small text helpers for data-driven copy (FeatureList, Steps, FAQ items).

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ESC[c]);

/**
 * Escape a plain string, then turn `backtick` spans into <code> elements, so
 * data files can name tools without writing HTML:
 * rich('Run `lookup_domains` first') -> 'Run <code>lookup_domains</code> first'
 */
export function rich(text: string): string {
  return escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
}

/** Lowercase, hyphenated id from a heading: 'How it works' -> 'how-it-works'. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}
