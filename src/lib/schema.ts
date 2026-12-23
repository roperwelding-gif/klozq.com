// JSON-LD helpers. Every node states only what is true today: no ratings, no
// review counts, no price that the page does not state, no sameAs profiles
// that do not exist, and no legal name, address, bio or picture before the
// owner has supplied them.
// Pass the results to BaseLayout's `jsonLd` prop (one object or an array).
// The Organization and WebSite nodes are added for you, on every page.
import { SITE, ORG_ID, WEBSITE_ID, orgRef, breadcrumb, canonicalFor } from '~/data/seo';
import { CREDIT_PACKS, FOUNDER, LEGAL } from '~/data/site';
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

/**
 * A person as a node inside another one: the author of a post, or the founder.
 * With a `path`, the @id and the url are the place on this site that says who
 * they are, so every post by the same person points at one node, and a `url`
 * elsewhere counts as one of their profiles. Without a `path`, that `url` is
 * the page about them. Only what is set: no url without a real page, no
 * description while there is no bio, and no profile that does not exist.
 */
function personNode(a: Author): JsonLd {
  const here = a.path ? absoluteUrl(a.path) : undefined;
  const node: JsonLd = { '@type': 'Person' };
  if (here) node['@id'] = here;
  node.name = a.name;
  if (here ?? a.url) node.url = here ?? a.url;
  node.jobTitle = a.role;
  if (a.bio) node.description = a.bio;
  node.worksFor = orgRef();
  const profiles = [...new Set([...(here && a.url ? [a.url] : []), ...(a.sameAs ?? [])])];
  if (profiles.length > 0) node.sameAs = profiles;
  return node;
}

/**
 * The founder as a block of its own. /about/ carries it. `image` is the path of
 * their picture on this site, when there is one (src/lib/founder-picture.ts).
 */
export function person(a: Author = FOUNDER, image?: string): JsonLd {
  const node: JsonLd = { '@context': CONTEXT, ...personNode(a) };
  if (image) node.image = absoluteUrl(image);
  return node;
}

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
  // Who runs it, once the owner has filled in LEGAL (src/data/site.ts).
  if (LEGAL.name) node.legalName = LEGAL.name;
  if (LEGAL.address) node.address = LEGAL.address;
  // The founder's name stands on the blog posts. The full node is on /about/.
  node.founder = { '@type': 'Person', '@id': absoluteUrl(FOUNDER.path), name: FOUNDER.name };
  // Only real, public profiles. While SITE.sameAs is empty the key is omitted.
  if (SITE.sameAs.length > 0) node.sameAs = [...SITE.sameAs];
  node.email = LEGAL.email;
  node.contactPoint = { '@type': 'ContactPoint', contactType: 'general inquiries', email: LEGAL.email };
  return node;
}

/**
 * The one WebSite node, rendered on every page by SEO.astro, so that a page
 * node's `isPartOf` finds it in the same document. No SearchAction: the site
 * has no search.
 */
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
 * The product as a SoftwareApplication. Its offers are the credit packs of
 * CREDIT_PACKS, which the home page names in its answer about price. Use it
 * only on a page that states those prices: check-seo compares the two.
 * Deliberately without `aggregateRating` and `review`: there are no ratings.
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
    offers: CREDIT_PACKS.prices.map((price) => ({
      '@type': 'Offer',
      name: `Credit pack, ${(price * CREDIT_PACKS.creditsPerDollar).toLocaleString('en-US')} credits`,
      price,
      priceCurrency: CREDIT_PACKS.currency,
    })),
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
    author: p.author ? personNode(p.author) : orgAuthor(),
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

/**
 * WebPage for a page that is not an article, a hub or the FAQ: the feature
 * pages, /about/ (as an AboutPage), /bot/ and the legal pages. `name` is the
 * page title of the SEO entry, as on the hubs. The image is the page's share
 * card. `mainEntity` is the node the whole page is about, when there is one
 * (/about/ points to the Organization, and carries person() next to it for
 * the founder).
 */
export function webPage(p: {
  route: string;
  name: string;
  description: string;
  dateModified?: string;
  type?: 'WebPage' | 'AboutPage';
  mainEntity?: JsonLd;
}): JsonLd {
  const url = canonicalFor(p.route);
  const node: JsonLd = {
    '@context': CONTEXT,
    '@type': p.type ?? 'WebPage',
    '@id': url,
    name: p.name,
    description: p.description,
    url,
    inLanguage: SITE.lang,
    isPartOf: { '@id': WEBSITE_ID },
    publisher: orgRef(),
    image: absoluteUrl(ogCardFor(p.route).path),
  };
  if (p.mainEntity) node.mainEntity = p.mainEntity;
  if (p.dateModified) node.dateModified = p.dateModified;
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
 * page's share card unless another one is given. `datePublished` is the
 * `published` date of the SEO entry; without one the key is left out.
 */
export function techArticle(p: {
  route: string;
  headline: string;
  description: string;
  datePublished?: string;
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
    ...(p.datePublished ? { datePublished: p.datePublished } : {}),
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
