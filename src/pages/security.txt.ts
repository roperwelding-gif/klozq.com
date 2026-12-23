// /security.txt: the same text as /.well-known/security.txt, for scanners that
// still read the older place. The text is built in src/lib/security-txt.ts.
import type { APIRoute } from 'astro';
import { securityTxtResponse } from '~/lib/security-txt';

export const GET: APIRoute = () => securityTxtResponse();
