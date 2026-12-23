// SEO entries for company, FAQ, form, legal and utility pages. Keys are routes with the trailing slash
// ('/' and '/404' excepted). Titles are written WITHOUT the " · {SITE.name}"
// suffix: the build adds it to titles that do not name the product. The rules
// for every field are in types.ts.
import { BETA, SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const companySEO: SEOMap = {
  '/faq/': {
    title: `${N} FAQ about your CRM, your data, setup and price`,
    description: `What ${N} does, which CRMs and AI agents it works with, where your data is and who can see it, what you need to start and what isn't ready yet.`,
    primaryKeyword: `${N} FAQ`,
    keywords: ['hosted service', 'MCP clients', 'data access', 'pricing', 'robots.txt'],
    section: 'FAQ',
    linkText: 'FAQ',
    llms: `17 questions with short answers. They cover what ${N} does, which CRMs and agents it works with, what is stored and who can see it, what you need to start, the price (not published yet), how to get into the beta and what isn't ready yet`,
    og: 'Your CRM, your data, setup and price',
    updated: '2026-12-23',
  },
  '/about/': {
    title: `About ${N}, GTM sales software built for AI agents`,
    description: `${N} gives AI agents the tools to find, research and watch companies on the web. Read why we're building it and where the beta stands today.`,
    primaryKeyword: `about ${N}`,
    keywords: ['agent-first software', 'lead intelligence', 'invite-only beta'],
    section: 'About',
    linkText: 'About',
    llms: `what ${N} is, why we're building it, what we stick to (we don't store your leads, you can check the source, we only read public pages, scores come with reasons) and where it stands. ${SITE.stage} and is hosted on AWS`,
    og: `About ${N}`,
    updated: '2026-12-22',
  },
  '/beta/': {
    title: `Join the ${N} beta waitlist with your email address`,
    description: `The first ${N} beta group is full. Leave your email, and we'll invite you when more spots open. Read what comes with an invite and who the beta is for.`,
    primaryKeyword: `${N} beta`,
    keywords: ['beta waitlist', 'invite-only beta', 'join the waitlist'],
    section: SITE.status,
    linkText: 'Beta waitlist',
    llms: `${BETA.now} People join the waitlist with their email address. Invites go out by email when more spots open, and no spot or date is promised. The page says what an invite comes with (a workspace, an account in the app for API keys and usage, one address for MCP and one for the API, and a list of the tools that are ready), who the beta is for and what happens after joining`,
    og: `${BETA.headline}. Join the waitlist.`,
    updated: '2026-12-23',
  },
  '/privacy/': {
    title: `${N} privacy policy for this website and your account`,
    description: `The ${N} privacy policy says what this website and your account keep about you, who handles it, how long it's kept and how to have it deleted.`,
    primaryKeyword: `${N} privacy policy`,
    section: 'Legal',
    linkText: 'Privacy policy',
    llms: `what this website and an account in the app keep, who handles it, how long it's kept and your rights. One section says what the ${N} service keeps`,
    og: `${N} privacy policy`,
    updated: '2026-12-23',
  },
  '/terms/': {
    title: `${N} terms of use for this website and for the beta`,
    description: `The ${N} terms of use say what the website and the beta offer, what we don't promise, what you're responsible for, and how far our liability goes.`,
    primaryKeyword: `${N} terms of use`,
    section: 'Legal',
    linkText: 'Terms of use',
    llms: 'terms for using this website, for an account and for the beta, which is still in development and provided as is, without promises on spots, dates or availability. They also cover your responsibilities, fair use, trademarks, links, liability and changes',
    og: `${N} terms of use`,
    updated: '2026-12-23',
  },
  '/bot/': {
    title: 'The klozqBot web crawler and how to block it in robots.txt',
    description: `klozqBot is the web crawler of ${N}. Read which robots.txt lines keep it off your website, how it visits a page and what happens to the text it reads.`,
    primaryKeyword: 'klozqBot',
    section: 'Our web crawler',
    linkText: 'klozqBot, our web crawler',
    llms: 'how website owners can recognize klozqBot in their logs and block it in robots.txt, how it visits a site and what happens to a page it reads. Firecrawl opens pages in a browser and crawls whole websites for it, under the name FirecrawlAgent',
    og: 'The klozqBot web crawler',
    updated: '2026-12-22',
  },
  '/sign-in/': {
    title: `Sign in to ${N} with a code we send to your email`,
    description: `Sign in to ${N} with a code we email you, and there's no password. Accounts are by invitation, so join the waitlist if you don't have an invite yet.`,
    section: SITE.status,
    og: `Sign in to ${N}`,
    noindex: true,
  },
  '/create-account/': {
    title: `Create your ${N} account when you get a beta invite`,
    description: `${N} accounts are by invitation. Leave your email for the next spots. With an account, you make a key for each agent and see how much you have used.`,
    section: SITE.status,
    og: `Create your ${N} account`,
    noindex: true,
  },
  '/thanks/': {
    title: `Thanks for joining the waitlist for the ${N} beta`,
    description: `Your email address is on the ${N} beta waitlist, and we'll invite you when more spots open. Until then, you can read how it works and how to set it up.`,
    section: SITE.status,
    og: "You're on the waitlist",
    noindex: true,
  },
  '/404': {
    title: 'Page not found, or moved to a different address',
    description: `This page doesn't exist or has moved. Start from the home page, look at the features, or read how ${N} helps AI agents find leads on the web.`,
    section: 'Not found',
    og: 'Page not found',
    noindex: true,
  },
};
