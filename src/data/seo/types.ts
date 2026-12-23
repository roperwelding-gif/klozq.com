/**
 * One page's search and share metadata. Keys of the SEO map are routes WITH
 * the trailing slash ('/features/lead-sourcing/'), except '/' and '/404'.
 */
export interface PageSEO {
  /**
   * The page-specific part of the <title>. The build appends " · {SITE.name}"
   * (8 characters today) unless the title already names the product. The FULL
   * title must be 50-60 characters: write 42-52 without the name, 50-60 with
   * it. It must contain `primaryKeyword` (case-insensitive).
   */
  title: string;
  /** Meta description: 140-155 characters, specific, with a reason to click. */
  description: string;
  /**
   * The one search term this page targets. Unique across indexable pages
   * (see seo/KEYWORDS.md). The title and the page's h1 both contain it.
   * Omit only on noindex pages.
   */
  primaryKeyword?: string;
  /** Supporting terms for the keyword map. Not rendered as a meta tag. */
  keywords?: string[];
  ogType?: 'website' | 'article';
  /** Eyebrow on the share card (rendered upper-case). */
  section?: string;
  /** Link text for the page's line in /llms.txt. */
  linkText?: string;
  /** One line for agents in /llms.txt, richer than the meta description. */
  llms?: string;
  /** Headline on the share card, at most 60 characters. */
  og?: string;
  /**
   * First publication of the page, YYYY-MM-DD. Emitted as `datePublished` on
   * a guide's or reference page's TechArticle. Real dates only, and never
   * later than `updated`. An absent date beats a wrong one. A post keeps its
   * date in src/data/posts.ts instead.
   */
  published?: string;
  /**
   * Last meaningful change to the page's main content, YYYY-MM-DD. Emitted as
   * the sitemap <lastmod>. Bump it when copy, structure or structured data
   * change; never for style sweeps. An absent date beats a wrong one.
   */
  updated?: string;
  /** Utility page: robots noindex, no sitemap entry, no llms.txt line. */
  noindex?: boolean;
}

export type SEOMap = Record<string, PageSEO>;
