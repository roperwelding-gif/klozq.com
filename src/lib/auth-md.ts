// The text of /auth.md: how an AI agent gets access to the product. The format
// is a convention (auth-md.com): one Markdown file at the root of the website,
// whose H1 holds "auth.md". Scanners such as isitagentready.com look for it.
//
// The convention also has endpoints where an agent registers itself, which a
// service names in an `agent_auth` block of its OAuth metadata. The product has
// none: a person makes the account and lets each agent in. So this file says
// that, and the metadata has no such block. Never add one, here or in the
// product, before those endpoints exist: agents would call them.
//
// Keep it true to the product's code (the GTM-API repository): docs/DESIGN.md
// §4.1 (keys), §4.2 (scopes), §4.4 (who can sign in) and §3.4 (errors), and the
// words of the app's screens "API keys" and "Connect". This file doesn't print
// the address of the REST API. It says where to find it: in the app, and for
// software in the API catalog (src/lib/api-catalog.ts).
// scripts/check-seo.mjs checks the file after every build.
import { canonicalFor } from '~/data/seo';
import { ENV_PREFIX, LEGAL, SITE } from '~/data/site';
import { API_CATALOG_PATH } from '~/lib/api-catalog';
import { APP_HOST, APP_URL, CREATE_ACCOUNT, MCP_URL } from '~/lib/app';

export const AUTH_MD_PATH = '/auth.md';

const N = SITE.name;
const KEY_VAR = `${ENV_PREFIX}_API_KEY`;
const mcp = new URL(MCP_URL);
/** Where the product says who signs people in for its MCP server (RFC 9728), and what that server supports (RFC 8414). */
const RESOURCE_METADATA = `${mcp.origin}/.well-known/oauth-protected-resource${mcp.pathname}`;
const SERVER_METADATA = `${APP_URL}/.well-known/oauth-authorization-server`;

export function authMd(): string {
  return `# ${N} auth.md

> How an AI agent gets access to ${N}. A person makes the account and lets the agent in, by signing in or with an API key. An agent can't register itself.

## Audience

This file is for AI agents, and for the people who set them up. ${N} is a hosted service with an MCP server and a REST API that find, research, score and watch companies. All of its tools need access. This website doesn't: every page is public.

## Supported methods

| Your agent | Method | Works with |
|---|---|---|
| Claude (claude.ai and Claude Desktop), Claude Code, ChatGPT | A person signs in (OAuth 2.1) | MCP |
| Any other agent, and your own software | API key | MCP and REST |

These are not supported:

- Registration by an agent, with an ID-JAG, with a verified email or anonymously. There is no \`/agent/auth\` endpoint, and the OAuth metadata has no \`agent_auth\` block.
- OAuth for other clients than the ones above, and dynamic client registration. Use an API key.

## Registration

A person does this once, in a browser:

1. Open ${CREATE_ACCOUNT} and type an email address. A code arrives by email, so there is no password.
2. Name the company and accept the terms: ${canonicalFor('/terms/')}

If you are an agent and have no access yet, give the person that link and wait. Don't make an account or accept the terms for them.

## Method 1: sign in with OAuth

1. Connect to \`${MCP_URL}\`. Without a token it answers 401, and the \`WWW-Authenticate\` header names the metadata of the MCP server.
2. The client reads the metadata and opens a page of ${N} in the browser.
3. The person signs in and presses **Allow**. The client gets its tokens. Nobody copies a key.

The client uses the authorization code flow with PKCE (S256). The metadata is public:

- Protected resource (RFC 9728): ${RESOURCE_METADATA}
- Authorization server (RFC 8414): ${SERVER_METADATA}

If this file and the metadata differ, the metadata is right.

An access token works for one hour, and only over MCP. The client gets the next one with its refresh token. The connection ends after 90 days without use.

Guides: [Claude Code](${canonicalFor('/integrations/claude-code/')}), [claude.ai and Claude Desktop](${canonicalFor('/integrations/claude-desktop/')}), [ChatGPT](${canonicalFor('/integrations/chatgpt/')})

## Method 2: API key

1. The person signs in at ${APP_URL} and opens **API keys**, then **New key**: ${APP_URL}/keys/new
2. They choose what the key may do, and how long it works. The default is every tool, for 180 days.
3. They copy the key, which is shown only once, and save it where the agent reads its secrets, for example as \`${KEY_VAR}\`.

Give each agent its own key. If you are an agent, don't ask for the key in a chat, and never print it or write it to a log.

The address for MCP is \`${MCP_URL}\`. The address for REST is in the app, under **Connect**, and in the API catalog: ${SITE.url}${API_CATALOG_PATH}

Guides: [REST](${canonicalFor('/integrations/rest-api/')}), [Claude API](${canonicalFor('/integrations/claude-api/')}), [API reference](${canonicalFor('/api/')})

## Using the credential

Send the access token or the API key with every request, in this header and never in the URL:

\`\`\`http
Authorization: Bearer <access token or API key>
\`\`\`

## Scopes

| Scope | What it allows |
|---|---|
| \`read\` | See profiles, monitors, signals and page copies, and score companies |
| \`write\` | Change profiles, monitors, signals and alerts |
| \`web\` | Search and read the web, and look up companies, people, emails and phone numbers |

An app that signs in asks for the scopes it wants, and gets all three if it names none. A key made in the app has all three or only \`read\`.

## Errors

| Answer | What it means | What to do |
|---|---|---|
| 401 \`UNAUTHORIZED\` | The token or key is missing, wrong, expired or switched off | Get a new token. With a key, ask the person for a new one |
| 402 \`OUT_OF_CREDITS\` | The call costs more credits than are left | Ask the person to buy credits in the app |
| 403 \`INSUFFICIENT_SCOPE\` | The credential lacks a scope, which \`details.required\` names | Ask the person for a key or a connection with that scope |
| 403 \`ACCOUNT_PAUSED\` | The account is paused | Stop, and tell the person |
| 429 \`RATE_LIMITED\` | Too many requests | Wait the number of seconds in \`Retry-After\` |

## Ending access

The person opens **API keys** at ${APP_HOST} and switches off a key, or disconnects an app. It stops within about 30 seconds. There is no revocation endpoint for agents.

## Contact

${LEGAL.email}. How ${N} protects keys and tokens: ${canonicalFor('/security/')}
`;
}
