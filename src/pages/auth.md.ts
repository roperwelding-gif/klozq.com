// /auth.md: how an AI agent gets access to the product. The text is built in
// src/lib/auth-md.ts. The website is static, so the type of the file on the
// live site comes from the header for /auth.md in render.yaml, not from here.
import type { APIRoute } from 'astro';
import { authMd } from '~/lib/auth-md';

export const GET: APIRoute = () => new Response(authMd(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
