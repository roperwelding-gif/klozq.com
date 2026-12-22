// /og/<slug>.<hash>.png: one share card per route, rendered at build time.
// See src/lib/og.ts for the design and the hashed-filename rationale.
import type { APIRoute, GetStaticPaths } from 'astro';
import { ogCards, renderOgPng, type OgCard } from '~/lib/og';

export const getStaticPaths: GetStaticPaths = () =>
  ogCards().map((card) => ({
    params: { slug: card.file.replace(/\.png$/, '') },
    props: { card },
  }));

export const GET: APIRoute = async ({ props }) => {
  const { card } = props as { card: OgCard };
  const png = await renderOgPng(card.svg);
  // Copy into a fresh ArrayBuffer-backed view: Response wants BodyInit.
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
