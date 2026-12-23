// JSON-LD helpers. Every node states only what is true today: no ratings, no
// offers or prices, no review counts, no sameAs profiles that do not exist.
// Pass the results to BaseLayout's `jsonLd` prop (one object or an array).
// The Organization node (and WebSite on the home page) is added for you.
import { SITE, ORG_ID, WEBSITE_ID, orgRef, breadcrumb, canonicalFor } from '~/data/seo';
import { LEGAL } from '~/data/site';
import type { Crumb } from '~/data/nav';
import type { Author } from '~/data/posts';
import { ogCardFor } from './og';

export type JsonLd = Record<string, unknown>;

const CONTEXT = 'https://schema.org';

/** Absolute URL for a site path ('/logo.png') or route ('/features/'). */
export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return `${SITE.url}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

/** Serialise for a <script type="application/ld+json"> without breaking out of it. */
export function ldJson(node: JsonLd): string {
  return JSON.stringify(node).replace(/</g, '\\u003c');
}

/**
 * The Organization as an author. It repeats the type, name and URL next to the
 * @id, for readers that do not join nodes across blocks.
 */
const orgAuthor = (): JsonLd => ({ '@type': 'Organization', ...orgRef(), name: SITE.name, url: `${SITE.url}/` });

/** The one Organization node, rendered on every page by SEO.astro. */
export function organization(): JsonLd {
  const node: JsonLd = {
    '@context': CONTEXT,
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(SITE.logo),
      width: SITE.logoSize,
      height: SITE.logoSize,
    },
    description: SITE.description,
  };
  // Only real, public profiles. While SITE.sameAs is empty the key is omitted.
  if (SITE.sameAs.length > 0) node.sameAs = [...SITE.sameAs];
  node.email = LEGAL.email;
  node.contactPoint = { '@type': 'ContactPoint', contactType: 'general inquiries', email: LEGAL.email };
  return node;
}

/** The WebSite node, rendered on the home page by SEO.astro. No SearchAction: the site has no search. */
export function website(): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    inLanguage: SITE.lang,
    publisher: orgRef(),
  };
}

/** BreadcrumbList for a trail from crumbsFor(). BaseLayout adds it on indexable pages. */
export function breadcrumbList(trail: Crumb[]): JsonLd {
  return breadcrumb(trail);
}

/**
 * The product as a SoftwareApplication. Deliberately without `offers` and
 * `aggregateRating`: there is no price and there are no ratings.
 */
export function softwareApplication(opts: { route?: string; description?: string } = {}): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'SoftwareApplication',
    name: SITE.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    description: opts.description ?? SITE.description,
    url: canonicalFor(opts.route ?? '/'),
    publisher: orgRef(),
  };
}

const stripTags = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** FAQPage from question/answer pairs. Answers may hold simple HTML; it is stripped here. */
export function faqPage(items: ReadonlyArray<{ q: string; a: string }>, route?: string): JsonLd {
  const node: JsonLd = {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: stripTags(item.q),
      acceptedAnswer: { '@type': 'Answer', text: stripTags(item.a) },
    })),
  };
  if (route) node.url = canonicalFor(route);
  return node;
}

/** BlogPosting for a post. PostLayout builds this for you. Without a person, the author is the Organization. */
export function blogPosting(p: {
  route: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  image: string;
  author?: Author;
  section?: string;
  wordCount?: number;
}): JsonLd {
  const url = canonicalFor(p.route);
  const node: JsonLd = {
    '@context': CONTEXT,
    '@type': 'BlogPosting',
    headline: p.headline,
    description: p.description,
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    author: p.author ? { '@type': 'Person', name: p.author.name, jobTitle: p.author.role, worksFor: orgRef() } : orgAuthor(),
    publisher: orgRef(),
    image: absoluteUrl(p.image),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    inLanguage: SITE.lang,
  };
  if (p.section) node.articleSection = p.section;
  if (p.wordCount) node.wordCount = p.wordCount;
  return node;
}

/** CollectionPage for a hub (/features/, /integrations/, /use-cases/, /blog/). */
export function collectionPage(p: { route: string; name: string; description: string; items?: JsonLd }): JsonLd {
  const node: JsonLd = {
    '@context': CONTEXT,
    '@type': 'CollectionPage',
    name: p.name,
    description: p.description,
    url: canonicalFor(p.route),
    isPartOf: { '@id': WEBSITE_ID },
    publisher: orgRef(),
  };
  if (p.items) node.mainEntity = p.items;
  return node;
}

/** ItemList of routes (hub spokes, post listings) or named things. */
export function itemList(items: ReadonlyArray<{ name: string; path?: string; url?: string }>): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => {
      const entry: JsonLd = { '@type': 'ListItem', position: i + 1, name: item.name };
      const url = item.url ?? (item.path ? canonicalFor(item.path) : undefined);
      if (url) entry.url = url;
      return entry;
    }),
  };
}

/**
 * TechArticle for guides and reference pages (integration guides, /tools/,
 * /get-started/). `headline` is the page's h1, word for word. The image is the
 * page's share card unless another one is given.
 */
export function techArticle(p: {
  route: string;
  headline: string;
  description: string;
  dateModified: string;
  image?: string;
  proficiencyLevel?: 'Beginner' | 'Expert';
}): JsonLd {
  const url = canonicalFor(p.route);
  const node: JsonLd = {
    '@context': CONTEXT,
    '@type': 'TechArticle',
    headline: p.headline,
    description: p.description,
    dateModified: p.dateModified,
    author: orgAuthor(),
    publisher: orgRef(),
    image: absoluteUrl(p.image ?? ogCardFor(p.route).path),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    inLanguage: SITE.lang,
  };
  if (p.proficiencyLevel) node.proficiencyLevel = p.proficiencyLevel;
  return node;
}
