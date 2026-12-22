// SEO entries for the security page. Keys are routes with the trailing slash
// ('/' and '/404' excepted). Titles are written WITHOUT the " · {SITE.name}"
// suffix: the build adds it to titles that do not name the product. The rules
// for every field are in types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const securitySEO: SEOMap = {
  '/security/': {
    title: `${N} security: tenants, keys and safe web fetching`,
    description: `How ${N} keeps tenants apart, stores API keys only as hashes and keeps agents on the public web, and why the leads it finds are not stored at all.`,
    primaryKeyword: `${N} security`,
    keywords: ['tenant isolation', 'API key hashing', 'SSRF protection', 'robots.txt compliance', 'data minimization'],
    section: 'Security',
    linkText: 'Security and privacy',
    llms: `what is stored and what is not (the companies, people and emails ${N} finds go to the agent and are not kept); tenant isolation from the verified API key; who can reach stored data (${N} hosts it in its own AWS account, so the people who run it technically can); scoped and expiring keys stored as SHA-256 hashes; the checks behind every web fetch (public addresses only, DNS checked on every hop, robots.txt always honored), and how pages that need a browser are loaded outside its network; why ${N} never connects to the CRM; untrusted-content wrapping against prompt injection; which companies handle data; retention periods; what the logs never contain; how ${N} sets up its AWS account; known limits; and how to report a security issue`,
    og: 'Your leads are not stored here.',
    updated: '2026-12-22',
  },
};
