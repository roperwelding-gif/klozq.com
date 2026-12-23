// /.well-known/security.txt: where to report a security issue (RFC 9116).
// The text is built in src/lib/security-txt.ts.
import type { APIRoute } from 'astro';
import { securityTxtResponse } from '~/lib/security-txt';

export const GET: APIRoute = () => securityTxtResponse();
