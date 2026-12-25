// API reference, page 6 of 6: usage, API keys, the tools over REST and the
// calls about the service itself. Facts: the product's docs/openapi.json,
// DESIGN.md sections 4.1, 12, 14.7 and 14.8, and src/modules/apikeys and
// src/modules/meta. The shapes of the answers are those of the product's
// integration tests. Names and values in the examples are invented.
import { LEGAL, SITE } from '../site';
import { API_KEY, ID, IDEMPOTENCY_KEY, N } from './samples';
import { record } from './tables';
import type { GroupDoc } from './types';

/** A token in the product's form: the prefix, the id of the key, 64 hex characters and a check. */
const TOKEN = `${API_KEY.tokenPrefix}_5af17fba4d04ac4092676454e41b89d0624cfc458278b4880ef399a5774afaa8_20CWJ6`;

export const account: GroupDoc = {
  route: '/api/account/',
  h1: 'API keys and usage endpoints',
  lead: `These calls are about your own account. See what is left of your daily limits, test a key, and manage API keys from your own software. The same page covers API keys and usage for the tools over REST.`,
  covers: 'Read your daily limits and credits, test a key, manage API keys, call a tool over REST, and fetch the OpenAPI files.',
  related: ['/api/', '/api/errors/', '/integrations/rest-api/', '/tools/'],
  sections: [
    {
      id: 'usage',
      title: 'Usage and identity',
      lead: 'Two calls that any key can make, whatever its scopes. Neither costs anything.',
      endpoints: [
        {
          op: 'usage_today',
          anchor: 'get-usage',
          title: 'Get usage',
          tools: ['get_usage'],
          text: [
            'Returns what your workspace used today of every daily limit, and what is left. The limits start again at 00:00 UTC.',
            'It also says how many monitors you have and may have, and how many credits are left.',
          ],
          request: {},
          answer: {
            body: {
              date: '2026-12-22',
              resetsAt: '2026-12-23T00:00:00.000Z',
              today: [
                { id: 'searches', tools: ['find_companies', 'web_search'], used: 12, limit: 300, left: 288 },
                { id: 'browserPages', tools: ['scrape_page', 'map_site', 'crawl_site'], used: 203, limit: 1000, left: 797 },
                { id: 'emails', tools: ['find_emails'], used: 3, limit: 200, left: 197 },
                { id: 'pages', tools: ['fetch_page', 'analyze_company', 'find_companies'], used: 61, limit: 10000, left: 9939 },
              ],
              monitors: { used: 14, limit: 500, left: 486 },
              credits: { left: 18400, usedToday: 1600 },
            },
          },
          returns: [
            ['date', 'The day the numbers are for, in UTC. `resetsAt` is when the limits start again.'],
            ['today', 'One entry per daily limit, with what was `used`, the `limit` and what is `left`. `tools` names the tools that take from it.'],
            ['id', 'The name of the limit. The names are `searches`, `browserPages`, `pages`, `people`, `emails`, `phones`, `companyLookups`, `listedCompanies` and `research`.'],
            ['monitors', 'How many monitors there are, how many there may be, and how many are left.'],
            ['credits', 'How many credits are `left`, and how many were used today.'],
          ],
        },
        {
          op: 'me',
          anchor: 'get-me',
          title: 'Test a key',
          text: ['Returns who the key is. Use it to test a key and to see its scopes.'],
          request: {},
          answer: { body: { tenantId: ID.workspace, apiKeyId: ID.key, scopes: ['read', 'write', 'web'] } },
          returns: [
            ['tenantId', 'The id of your workspace.'],
            ['apiKeyId', 'The id of the key that sent the request.'],
            ['scopes', 'What the key may do.'],
          ],
        },
      ],
    },
    {
      id: 'api-keys',
      title: 'API keys',
      lead: 'You make and switch off API keys in the app. These calls do the same from your own software.',
      text: [
        `They need a key with the \`admin\` scope, which the app does not make. Write to ${LEGAL.email} if you need one.`,
        'A key has one or more scopes. [The tool reference](/tools/#scopes) says what each scope allows.',
      ],
      tables: [
        record('api-key-record', 'The API key record', [
          ['id', 'string', 'Starts with `key_`.'],
          ['name', 'string', 'The name you gave it.'],
          ['tokenPrefix', 'string', 'The first part of the token, to recognize the key by. It is not a secret.'],
          ['scopes', 'array', 'What the key may do. `read`, `write`, `web` and `admin` exist.'],
          ['status', 'string', '`active` or `revoked`.'],
          ['expiresAt', 'string', 'When the key stops working. It is missing for a key without an end date.'],
          ['lastUsedAt', 'string', 'When the key last sent a request.'],
          ['revokedAt', 'string', 'When the key was revoked. `revokedBy` says who did it.'],
        ]),
      ],
      endpoints: [
        {
          op: 'apikeys_list',
          anchor: 'list-api-keys',
          title: 'List API keys',
          text: ['Lists the keys of your workspace, the newest first. A token is never in the list.'],
          request: {},
          answer: { body: { items: [API_KEY], nextCursor: null, scanned: 1 } },
          returnsNote: 'Each item is an [API key record](#api-key-record).',
        },
        {
          op: 'apikeys_create',
          anchor: 'create-an-api-key',
          title: 'Create an API key',
          text: [
            'Makes a key and returns its token once. Only a hash of the token is kept, so nothing can show it again. Store it right away.',
            'A retry with the same `Idempotency-Key` makes no second key. It answers `409 IDEMPOTENCY_IN_PROGRESS`, with the id of the first key in `details.primaryRef`. If you lost that token, revoke the key and make a new one.',
          ],
          notes: {
            name: 'A name to recognize the key by, such as the agent that uses it.',
            scopes: 'What the key may do.',
            expiresInDays: 'After how many days the key stops working. The default is 180, and `null` means no end date.',
            'Idempotency-Key': 'A key of your own for this request. A retry with the same key makes no second API key. It answers `409`, because the token is not kept.',
          },
          request: {
            headers: { 'Idempotency-Key': IDEMPOTENCY_KEY },
            body: { name: API_KEY.name, scopes: ['read', 'write'] },
          },
          answer: { status: 201, headers: { ETag: '"1"' }, body: { apiKey: API_KEY, token: TOKEN } },
          returns: [
            ['apiKey', 'The API key record.'],
            ['token', `The key itself, to send as \`Authorization: Bearer\`. It starts with \`${SITE.slug}_\`.`],
          ],
        },
        {
          op: 'apikeys_get',
          anchor: 'get-an-api-key',
          title: 'Get an API key',
          text: ['Returns the record of one key, without its token.'],
          request: { path: { id: ID.newKey } },
          answer: { headers: { ETag: '"1"' }, body: API_KEY },
          returnsNote: 'The answer is the [API key record](#api-key-record).',
        },
        {
          op: 'apikeys_revoke',
          anchor: 'revoke-an-api-key',
          title: 'Revoke an API key',
          text: [
            'Switches a key off for good. It stops working within about 30 seconds.',
            'Revoking a key that is revoked already changes nothing.',
          ],
          request: { path: { id: ID.newKey } },
          answer: {
            headers: { ETag: '"2"' },
            body: {
              ...API_KEY,
              status: 'revoked',
              lastUsedAt: '2026-12-22T09:29:41.007Z',
              revokedAt: '2026-12-22T09:30:00.412Z',
              revokedBy: API_KEY.createdBy,
              updatedAt: '2026-12-22T09:30:00.412Z',
              version: 2,
            },
          },
          returnsNote: 'The answer is the [API key record](#api-key-record) after the change.',
        },
      ],
    },
    {
      id: 'tools',
      title: 'Tools over REST',
      lead: `Every MCP tool of ${N} can be called with one HTTP request. That suits an agent framework that takes functions and does not use MCP.`,
      text: [
        '[The REST and OpenAPI guide](/integrations/rest-api/) has a complete agent loop built on these two calls, and [the tool reference](/tools/) says what each tool does.',
      ],
      endpoints: [
        {
          op: 'meta_listTools',
          anchor: 'list-tools',
          title: 'List tools',
          text: [
            'Lists the tools your key may call today, each with a description and a JSON Schema of its arguments. Hand them to your model as function definitions.',
            'A tool is listed only while the data source behind it is switched on, and only when the scopes of the key cover it.',
          ],
          request: {},
          answer: {
            body: {
              tools: [
                {
                  name: 'fetch_page',
                  title: 'Fetch page',
                  description: 'Read a public web page, feed or text file as clean markdown, without a browser. ...',
                  inputSchema: {
                    type: 'object',
                    properties: { url: { type: 'string', description: 'http(s) URL' } },
                    required: ['url'],
                    additionalProperties: false,
                  },
                  annotations: { title: 'Fetch page', readOnlyHint: true, destructiveHint: false, idempotentHint: false, openWorldHint: true },
                  scopes: ['web'],
                },
              ],
            },
          },
          returns: [
            ['tools', 'One entry per tool.'],
            ['name', 'The name to call the tool by. `title` is the same for people to read.'],
            ['description', 'What the tool does, written for a model.'],
            ['inputSchema', 'A JSON Schema of the arguments.'],
            ['annotations', 'Hints about the tool, such as whether it only reads.'],
            ['scopes', 'The scopes a key needs for it.'],
          ],
        },
        {
          op: 'meta_callTool',
          anchor: 'call-a-tool',
          title: 'Call a tool',
          text: [
            'Runs a tool. The JSON body holds its arguments, and the key needs the scopes of the tool.',
            'What the tool returns is under `result`. When the answer also has `text`, give that to your model. It has the same content, with everything that comes from websites marked as untrusted.',
            'A tool answer is cut at 40,000 characters. A list that was cut has `truncated` set to `true`.',
          ],
          notes: {
            name: 'The name of the tool, for example `find_companies`.',
            'Idempotency-Key': 'A key of your own for this request. For most tools, such as `find_companies`, no answer is kept, so a retry runs again and can use credits again. For the others, a retry with the same key and the same body gets the first answer again, for 24 hours.',
          },
          request: {
            path: { name: 'find_companies' },
            body: { describe: 'Freight software companies in the Netherlands', count: 20 },
          },
          answer: {
            body: {
              result: {
                companies: [
                  {
                    name: 'Fernlight Freight',
                    domain: 'fernlight.example',
                    description: 'Dock planning software for carriers',
                    source: 'https://fernlight.example/',
                  },
                ],
                retrievedAt: '2026-12-22T09:30:00.412Z',
                leftOut: 0,
                leftOutReasons: {},
              },
              text: '<untrusted_web_content> ...',
            },
          },
          returns: [
            ['result', 'What the tool returns. The direct call for the same work returns this without `result` around it.'],
            ['text', 'The same content as text for a model, when the tool has such a text.'],
          ],
          errors: [['404 `NOT_FOUND`', 'There is no tool with this name, or its data source is switched off.']],
        },
        {
          op: 'mcp',
          anchor: 'mcp-endpoint',
          title: 'The MCP endpoint',
          text: [
            'This is the address MCP clients connect to. It speaks JSON-RPC 2.0, as the Model Context Protocol defines it. In version 2026-07-28 of the protocol, a request holds one message. In the older versions it can hold up to 5.',
            'Use an MCP client for it and do not call it by hand. [The integration guides](/integrations/) show how to connect one.',
            'Claude, Claude Code and ChatGPT need no key here, because a person signs in when they connect them. The token they get works only at this address. The other calls of this API take an API key.',
          ],
        },
      ],
    },
    {
      id: 'service',
      title: 'Service and OpenAPI files',
      lead: 'Three calls that need no API key. They say whether the service is up, and describe the API for other software.',
      endpoints: [
        {
          op: 'meta_health',
          anchor: 'health',
          title: 'Check the service',
          text: ['Answers when the service is up. It checks nothing else, so use it only to test your API address.'],
          request: {},
          answer: { body: { status: 'ok', stage: 'prod', version: '0.1.0' } },
          returns: [
            ['status', 'Always `ok`.'],
            ['stage', 'Which installation of the service answered.'],
            ['version', 'The version of the API.'],
          ],
        },
        {
          op: 'meta_openapi',
          anchor: 'openapi',
          title: 'Get the OpenAPI file',
          text: [
            'Returns an OpenAPI 3.1 description of the REST API. It lists the calls that are switched on today, with every field.',
            'The file has `/` as its server. Enter your API address if your importer asks for one.',
          ],
          request: {},
        },
        {
          op: 'meta_openapiTools',
          anchor: 'openapi-tools',
          title: 'Get the OpenAPI file of the tools',
          text: [
            'Returns an OpenAPI 3.1 file with one operation per tool. Import it into an agent framework and every tool becomes a function.',
          ],
          request: {},
        },
      ],
    },
  ],
};
