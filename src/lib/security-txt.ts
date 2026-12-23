// The text of security.txt (RFC 9116): where a researcher reports a security
// issue. The same text is served at /.well-known/security.txt, the place the
// standard names, and at /security.txt, the older place some scanners still
// read. The address is LEGAL.email, and "Policy" points at the part of
// /security/ that says what to send, so keep the id "report" there.
//
// "Expires" is a year less a day after the build. The standard asks for less
// than a year, so that a file nobody looks after stops counting. Every deploy
// moves the date forward. If nothing is deployed for a year, deploy the site
// again. scripts/check-seo.mjs checks the file after every build.
import { canonicalFor } from '~/data/seo';
import { LEGAL, SITE } from '~/data/site';

/** Where the standard wants the file. Link to this one. */
export const SECURITY_TXT_PATH = '/.well-known/security.txt';

const VALID_DAYS = 364;

export function securityTxt(now: Date = new Date()): string {
  const expires = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + VALID_DAYS));
  return [
    `Contact: mailto:${LEGAL.email}`,
    `Expires: ${expires.toISOString()}`,
    `Preferred-Languages: ${SITE.lang}`,
    `Canonical: ${SITE.url}${SECURITY_TXT_PATH}`,
    `Policy: ${canonicalFor('/security/')}#report`,
    '',
  ].join('\n');
}

export const securityTxtResponse = () => new Response(securityTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
