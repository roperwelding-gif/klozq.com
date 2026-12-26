// The API catalog (RFC 9727) at /.well-known/api-catalog: where software finds
// the APIs of the product, their OpenAPI files, their pages for people and the
// health check. It is a Linkset (RFC 9264) with one entry per API.
//
// The OpenAPI files and the health check live at the product, and their paths
// come from its OpenAPI document (src/data/api/spec.ts). A path that goes away
// there stops the build here. The pages come from the SEO map in the same way.
//
// The file has no extension, so the host cannot tell what it is. render.yaml
// gives it its Content-Type, and scripts/check-seo.mjs checks the file and that
// rule after every build.
import { operation } from '~/data/api/spec';
import { canonicalFor } from '~/data/seo';
import { SITE } from '~/data/site';
import { API_URL, MCP_URL } from '~/lib/app';

export const API_CATALOG_PATH = '/.well-known/api-catalog';
/** The value of the rule in render.yaml. The profile says that this Linkset is an API catalog (RFC 9727, 4.2). */
export const API_CATALOG_TYPE = 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"';

interface Link {
  href: string;
  type: string;
  title: string;
}

/** The API that `anchor` names, with the link relations of RFC 8631. */
interface Entry {
  anchor: string;
  'service-desc': Link[];
  'service-doc': Link[];
  status: Link[];
}

/** A file of the product that anybody can open. One that needs a key would be of no use to a reader of the catalog. */
function open(id: string, title: string): Link {
  const op = operation(id);
  if (!op.public || op.method !== 'GET') throw new Error(`[api-catalog] ${op.method} ${op.path} does not answer without an API key`);
  return { href: `${API_URL}${op.path}`, type: 'application/json', title };
}

const page = (route: string, title: string): Link => ({ href: canonicalFor(route), type: 'text/html', title });

export function apiCatalog(): { linkset: Entry[] } {
  const N = SITE.name;
  const everything = open('meta_openapi', `OpenAPI description of the ${N} API`);
  const status = [open('meta_health', 'Health check')];
  return {
    linkset: [
      {
        anchor: `${API_URL}/v1`,
        'service-desc': [everything, open('meta_openapiTools', `OpenAPI description of the ${N} tools, one operation per tool`)],
        'service-doc': [page('/api/', 'API reference'), page('/integrations/rest-api/', 'REST and OpenAPI guide')],
        status,
      },
      {
        // The same OpenAPI file describes the MCP endpoint.
        anchor: MCP_URL,
        'service-desc': [everything],
        'service-doc': [page('/tools/', 'MCP tool reference'), page('/integrations/', 'How to connect an agent')],
        status,
      },
    ],
  };
}

export const apiCatalogResponse = () =>
  new Response(`${JSON.stringify(apiCatalog(), null, 2)}\n`, { headers: { 'Content-Type': API_CATALOG_TYPE } });
