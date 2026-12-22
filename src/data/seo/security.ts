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
    description: `How ${N} keeps tenants apart, stores API keys only as hashes, keeps agents on the public web, and who can reach the data your agents store in it.`,
    primaryKeyword: `${N} security`,
    keywords: ['tenant isolation', 'API key hashing', 'SSRF protection', 'robots.txt compliance', 'privacy erase'],
    section: 'Security',
    linkText: 'Security and privacy',
    llms: `tenant isolation from the verified API key; who can reach stored data (${N} hosts it in its own AWS account, so the people who run it technically can) and what customers decide; scoped and expiring keys stored as SHA-256 hashes; the checks behind every web fetch (public addresses only, DNS checked on every hop, robots.txt always honored); untrusted-content wrapping against prompt injection; privacy tools and retention periods; what the logs never contain; how ${N} sets up its AWS account; known limits; and how to report a security issue`,
    og: 'Tenant isolation, hashed keys, safe web fetching.',
    updated: '2026-12-22',
  },
};
