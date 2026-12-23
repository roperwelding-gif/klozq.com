// Small text helpers for data-driven copy (FeatureList, Steps, FAQ items).

const ESC: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ESC[c]);

/**
 * Escape a plain string, then turn `backtick` spans into <code> elements, so
 * data files can name tools without writing HTML:
 * rich('Run `map_site` first') -> 'Run <code>map_site</code> first'
 */
export function rich(text: string): string {
  return escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
}

/**
 * rich(), plus links to pages of this site:
 * prose('See [errors](/api/errors/)') -> 'See <a href="/api/errors/">errors</a>'
 * Only paths and anchors are accepted, so a data file cannot link elsewhere.
 */
export function prose(text: string): string {
  return rich(text).replace(/\[([^\]]+)\]\(((?:\/|#)[^)\s]*)\)/g, '<a href="$2">$1</a>');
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
