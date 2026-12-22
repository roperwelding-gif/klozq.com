// SEO entries for the Integrations hub, the four agent guides, the CRM page and the tool reference.
// Titles are WITHOUT the " · {SITE.name}" suffix; see types.ts.
import { SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const integrationsSEO: SEOMap = {
  '/integrations/': {
    title: 'MCP server for sales: connect Claude or any agent',
    description:
      'Connect a hosted MCP server for sales to Claude Code, claude.ai, the Claude API or any agent over REST. Compare the four ways, with one key per agent.',
    primaryKeyword: 'MCP server for sales',
    keywords: ['MCP integrations', 'remote MCP server', 'agent framework integration'],
    section: 'Integrations',
    linkText: 'Integrations',
    llms: 'how agents connect to the hosted service: Claude Code, claude.ai and Claude Desktop custom connectors, the Claude Messages API MCP connector, and REST tools plus OpenAPI for any other framework; a side-by-side table (where the key lives, where calls come from, prompts, what has been tested), what you get with an invite to the beta (an API key, an MCP address and an API address), one key per agent, and what the agent, analyst and operator presets can see; plus how it works next to any CRM',
    og: 'One hosted MCP server, four ways to connect.',
    updated: '2026-12-22',
  },
  '/integrations/crm/': {
    title: 'Push leads to any CRM: HubSpot, Salesforce and more',
    description: 'Push leads to any CRM from the agent you already use: Claude checks who is in there, finds companies that are not, and adds them with a source for each.',
    primaryKeyword: 'push leads to any CRM',
    keywords: ['CRM integration', 'HubSpot and Claude', 'Salesforce and Claude', 'exclude CRM contacts from search', 'MCP and CRM'],
    section: 'Your CRM',
    linkText: 'Connect your CRM',
    llms: `${N} has no CRM of its own and works with the one you have, through the agent: the same Claude (or other agent) is connected to ${N} and to the CRM; it looks up who is already there, asks ${N} for companies and people who are not, and writes the good ones into the CRM with score, reason and source. ${N} never connects to the CRM, never sees its login and does not keep the leads. Claude has connectors for HubSpot, Salesforce, Pipedrive, Zoho CRM, Attio, Close and monday.com, and Zapier and Make reach most others; your own code can use any CRM API; a CSV file works everywhere`,
    og: 'Straight into the CRM you already use.',
    updated: '2026-12-22',
  },
  '/integrations/claude-code/': {
    title: 'Claude Code lead generation: set up the MCP server',
    description:
      'Claude Code lead generation in one command: add the MCP server with claude mcp add or a shared .mcp.json, then run its prompts as slash commands.',
    primaryKeyword: 'Claude Code lead generation',
    keywords: ['claude mcp add', '.mcp.json', 'Claude Code MCP server', 'slash command prompts'],
    section: 'Claude Code',
    linkText: 'Claude Code guide',
    llms: 'connecting Claude Code: a narrower key made with the admin key you get with your invite, then claude mcp add (local, user or project scope) or a committed .mcp.json that reads the key from each developer environment; the five prompts as slash commands with their arguments; a first prospecting session; fixes for a 401, a missing variable, pending approval and missing tools',
    og: 'Prospect from your terminal with Claude Code.',
    updated: '2026-12-22',
  },
  '/integrations/claude-desktop/': {
    title: 'Claude custom connector for claude.ai and Desktop',
    description: `Add ${N} as a Claude custom connector in claude.ai or Claude Desktop: what to enter in each form of the dialog, which key to use and how to rotate it.`,
    primaryKeyword: 'Claude custom connector',
    keywords: ['claude.ai connector', 'Claude Desktop MCP', 'remote MCP connector'],
    section: 'claude.ai and Claude Desktop',
    linkText: 'claude.ai and Claude Desktop guide',
    llms: 'adding a custom connector in claude.ai or Claude Desktop: the MCP address you get with your key and a dedicated key for the connector, sent as "Authorization: Bearer" (choose API key and paste the key, or type "Bearer " and the key under Request headers); on Team and Enterprise plans an Owner adds it and everyone shares the key; rotate by removing the connector and adding it again; the steps follow the Anthropic documentation and have not been run end to end yet',
    og: `Add ${N} to claude.ai as a custom connector.`,
    updated: '2026-12-22',
  },
  '/integrations/claude-api/': {
    title: 'Claude API MCP connector: prospecting from your code',
    description: `Point the Claude API MCP connector at ${N}: TypeScript, Python and curl examples, how to handle pause_turn and refusals, and how to limit the tools.`,
    primaryKeyword: 'Claude API MCP connector',
    keywords: ['Messages API mcp_servers', 'mcp_toolset', 'Anthropic SDK MCP'],
    section: 'Claude API',
    linkText: 'Claude API guide',
    llms: `using the Claude Messages API MCP connector (a beta at Anthropic: mcp_servers plus an mcp_toolset) with the MCP address you get with your key, from TypeScript, Python or curl; handling pause_turn and refusal; limiting tools with toolset configs or narrower key scopes; limits: tools only, no prompts, a budget of web fetches per tenant, not on Amazon Bedrock, and a ${N} key as authorization_token is untested`,
    og: `Give Claude your ${N} tools from your own code.`,
    updated: '2026-12-22',
  },
  '/integrations/rest-api/': {
    title: 'OpenAPI tools for AI agents, plus a full REST API',
    description:
      'OpenAPI tools for AI agents without MCP: list them with GET /v1/tools, run one with POST /v1/tools/{name}, or import /v1/openapi-tools.json.',
    primaryKeyword: 'OpenAPI tools for AI agents',
    keywords: ['REST tools', 'function calling', 'openapi-tools.json', 'agent framework'],
    section: 'REST and OpenAPI',
    linkText: 'REST and OpenAPI guide',
    llms: 'the REST tool surface for harnesses without MCP: GET /v1/tools, POST /v1/tools/{name} with Idempotency-Key support, /v1/openapi-tools.json (one operation per tool) and /v1/openapi.json for the full REST API; the result and error envelopes, status codes, the current rate limits, a tool-calling loop in TypeScript and a system prompt with the rules MCP clients receive from the server',
    og: 'The same tools over REST, for any framework.',
    updated: '2026-12-22',
  },
  '/tools/': {
    title: 'MCP tools reference: 19 tools, 5 prompts and scopes',
    description: `MCP tools reference for ${N}: all 19 tools grouped by job, with their scopes, hints and purpose, plus the five workflow prompts and the key presets.`,
    primaryKeyword: 'MCP tools reference',
    keywords: ['MCP tool list', 'API key scopes', 'MCP prompts'],
    section: 'Tool reference',
    linkText: 'MCP tool reference',
    llms: `all 19 MCP tools with scopes (read, write, web, admin), hints and purpose, grouped by job; the key presets (agent, analyst, operator) and how many tools each sees; the 5 prompts with arguments and scopes; web_search is listed only while ${N}'s own search is switched on`,
    og: '19 tools and 5 prompts, scoped per key.',
    updated: '2026-12-22',
  },
};
