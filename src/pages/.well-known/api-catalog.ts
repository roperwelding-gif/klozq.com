// /.well-known/api-catalog: the APIs of the product, for software (RFC 9727).
// The catalog is built in src/lib/api-catalog.ts.
import type { APIRoute } from 'astro';
import { apiCatalogResponse } from '~/lib/api-catalog';

export const GET: APIRoute = () => apiCatalogResponse();
