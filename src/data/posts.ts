// Blog post metadata for listings, the post hero and BlogPosting JSON-LD.
// The SEO entry for each post lives in src/data/seo/blog.ts (keep the title
// and the h1 in step), and the route in src/data/nav.ts.

export interface Post {
  slug: string;
  /** The h1 and the BlogPosting headline. */
  title: string;
  /** One sentence for the card on the blog index. */
  excerpt: string;
  /** The text under the h1 in the post hero: what the reader will be able to do. */
  standfirst: string;
  category: 'Guides' | 'Security';
  /** First publication, YYYY-MM-DD. A promise to the reader: real dates only. */
  date: string;
  /** Last meaningful content change, YYYY-MM-DD. */
  updated: string;
  /** The article's word count divided by 230, rounded. Keep it in step with wordCount in the page. */
  readMinutes: number;
  /** Slugs of 2 or 3 related posts, shown at the end of the post. */
  related: string[];
}

export const POSTS: readonly Post[] = [
  {
    slug: 'ai-leads-to-crm',
    title: 'How to push AI-sourced leads into your CRM cleanly',
    excerpt: 'Seven rules against duplicates and overwritten fields, with a prompt to copy.',
    standfirst:
      'Use these seven rules to let an AI agent add leads to your CRM without duplicates or overwritten fields. You can copy all of them as one prompt.',
    category: 'Guides',
    date: '2026-12-22',
    updated: '2026-12-22',
    readMinutes: 4,
    related: ['source-b2b-leads-with-claude', 'buying-signals-to-monitor'],
  },
  {
    slug: 'source-b2b-leads-with-claude',
    title: 'How to source B2B leads with Claude and MCP',
    excerpt: 'Seven steps from an ideal customer profile to scored leads, each with a prompt.',
    standfirst:
      'Follow these seven steps to find companies that fit your business, score them and add the good ones to your CRM. Every step has a prompt to copy.',
    category: 'Guides',
    date: '2026-12-21',
    updated: '2026-12-22',
    readMinutes: 5,
    related: ['ai-leads-to-crm', 'buying-signals-to-monitor'],
  },
  {
    slug: 'buying-signals-to-monitor',
    title: "Buying signals worth monitoring on a prospect's website",
    excerpt: 'Eight pages to watch, what a change can mean and what to do next.',
    standfirst:
      "Use this guide to choose which pages of a prospect's website to watch, which changes to ignore and how to act on a signal.",
    category: 'Guides',
    date: '2026-12-21',
    updated: '2026-12-22',
    readMinutes: 4,
    related: ['source-b2b-leads-with-claude', 'ai-leads-to-crm'],
  },
  {
    slug: 'safe-web-access-for-ai-agents',
    title: 'Safe web access for AI agents: SSRF, robots.txt and prompt injection',
    excerpt: 'Keep a fetch tool out of your internal network and limit prompt injection.',
    standfirst:
      'Build a fetch tool that stays out of your internal network, follows robots.txt and limits what a hostile page can do.',
    category: 'Security',
    date: '2026-12-21',
    updated: '2026-12-22',
    readMinutes: 5,
    related: ['ai-leads-to-crm', 'buying-signals-to-monitor'],
  },
];

const BY_SLUG = new Map(POSTS.map((p) => [p.slug, p]));

/** A post by slug; throws so a typo fails the build. */
export function post(slug: string): Post {
  const p = BY_SLUG.get(slug);
  if (!p) throw new Error(`[posts] unknown post "${slug}" (see src/data/posts.ts)`);
  return p;
}

export const postPath = (slug: string) => `/blog/${slug}/`;

/** Newest first, for listings. */
export function postsByDate(): Post[] {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

for (const p of POSTS) {
  for (const r of p.related) if (!BY_SLUG.has(r)) throw new Error(`[posts] ${p.slug} relates to unknown post ${r}`);
}
