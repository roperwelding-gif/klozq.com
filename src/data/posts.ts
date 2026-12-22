// Blog post metadata for listings, the post hero and BlogPosting JSON-LD.
// The SEO entry for each post lives in src/data/seo/blog.ts (keep the title
// and the h1 in step), and the route in src/data/nav.ts.

export interface Post {
  slug: string;
  /** The h1 and the BlogPosting headline. */
  title: string;
  /** One or two sentences for the blog index cards. */
  excerpt: string;
  /** The standfirst under the h1 in the post hero. */
  standfirst: string;
  category: 'Concepts' | 'Guides' | 'Playbooks' | 'Security';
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
    slug: 'agent-native-crm',
    title: 'What is an agent-native CRM?',
    excerpt:
      'Most CRMs were built for people clicking through screens. Here is what changes when the main user is an agent, with seven tests for any product that claims it.',
    standfirst:
      'A plain definition, eight traits to look for, seven tests to run before you believe anyone, and the cases where a CRM built for people is still the better choice.',
    category: 'Concepts',
    date: '2026-12-21',
    updated: '2026-12-21',
    readMinutes: 6,
    related: ['source-b2b-leads-with-claude', 'safe-web-access-for-ai-agents'],
  },
  {
    slug: 'source-b2b-leads-with-claude',
    title: 'How to source B2B leads with Claude and MCP',
    excerpt:
      'A weekly loop in seven steps, with the prompts to paste: write down the ICP, find companies, skip the ones you have, score the rest and keep the evidence.',
    standfirst:
      'Seven steps and the prompts to go with them: from an ideal customer profile to a scored shortlist, with a reason and a source for every company on it.',
    category: 'Guides',
    date: '2026-12-21',
    updated: '2026-12-21',
    readMinutes: 7,
    related: ['agent-native-crm', 'buying-signals-to-monitor'],
  },
  {
    slug: 'buying-signals-to-monitor',
    title: "Buying signals worth monitoring on a prospect's website",
    excerpt:
      "Eight pages to watch on a prospect's website, what a change on each can mean, and how to keep watching without drowning in alerts.",
    standfirst:
      'Eight pages to watch, what a change on each can mean, which changes to ignore, and how to turn a signal into a message worth answering.',
    category: 'Playbooks',
    date: '2026-12-21',
    updated: '2026-12-21',
    readMinutes: 7,
    related: ['source-b2b-leads-with-claude', 'agent-native-crm'],
  },
  {
    slug: 'safe-web-access-for-ai-agents',
    title: 'Safe web access for AI agents: SSRF, robots.txt and prompt injection',
    excerpt:
      'Letting an agent fetch URLs is letting it reach your network. How to check every hop, respect robots.txt and contain a page that gives orders.',
    standfirst:
      'How a fetch tool gets pointed at your internal network, what robots.txt asks of you, and how to contain a web page that gives orders. With a test list and a checklist.',
    category: 'Security',
    date: '2026-12-21',
    updated: '2026-12-21',
    readMinutes: 8,
    related: ['agent-native-crm', 'buying-signals-to-monitor'],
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
