// SEO entries for the security page. Keys are routes with the trailing slash
// ('/' and '/404' excepted). Titles are written WITHOUT the " · {SITE.name}"
// suffix: the build adds it to titles that do not name the product. The rules
// for every field are in types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const securitySEO: SEOMap = {
  '/security/': {
    title: `${N} security for your data, API keys and AI agents`,
    description: `${N} doesn't store your leads. See what it does store and for how long, who can see it, how it opens web pages and which companies handle data.`,
    primaryKeyword: `${N} security`,
    keywords: ['tenant isolation', 'API key hashing', 'SSRF protection', 'robots.txt compliance', 'data minimization'],
    section: 'Security',
    linkText: 'Security and privacy',
    llms: `what ${N} stores and for how long, who can see it, how API keys, connected apps and webhooks are protected, how signing in to the app works, how web pages are opened, protection against prompt injection, personal data, logs, backups and encryption, which kinds of companies handle data and what each one gets, what ${N} doesn't have, and how to report a security issue`,
    og: `${N} security and your data`,
    published: '2026-12-21',
    updated: '2026-12-25',
  },
};
