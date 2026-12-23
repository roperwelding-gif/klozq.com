// API reference, page 1 of 6: calls that find companies and answer questions
// from the web. Facts: the product's docs/openapi.json and DESIGN.md sections
// 7.1 and 7.5 to 7.9. The shapes of the answers are those of the product's
// integration tests. Names and values in the examples are invented.
import { N } from './samples';
import type { GroupDoc } from './types';

const EXCLUDE = 'Domains to leave out, such as the companies in your CRM. Subdomains count as their domain.';
const NOT_STORED = 'Nothing is stored.';

export const companies: GroupDoc = {
  route: '/api/companies/',
  h1: 'Company search API',
  lead: `The company search API finds new companies for a list. Search by description, by a company you know, on the map, by technology or by job ad. Three more calls search the web and answer questions from it.`,
  covers: 'Find companies by description, lookalike, map category, technology or job ad. Search the web, ask it a question, or research a list.',
  related: ['/api/', '/api/enrichment/', '/api/people/', '/features/lead-sourcing/'],
  sections: [
    {
      id: 'find',
      title: 'Find companies',
      lead: 'Five calls return companies you did not have. Each takes `exclude`, so a list never repeats what is in your CRM.',
      text: [
        'These calls return what they find and keep nothing. Save the companies in your CRM or your own database, with the source and the date from the answer.',
      ],
      endpoints: [
        {
          op: 'companies_find',
          anchor: 'find-companies',
          title: 'Find companies',
          tools: ['find_companies'],
          text: [
            'Searches the web for companies that fit a description or an ideal customer profile (ICP), and reads each homepage. Without `describe` and `icpProfileId`, it searches for your primary profile.',
            'It leaves out the domains in `exclude`, and the competitors and excluded domains of the profile. Directories, marketplaces, social networks, news sites and parked websites are left out too.',
            'Reading a profile needs the `read` scope as well. A key without it has to send `describe`. The call does not check size or industry. Enrich and score the companies for that.',
            `${NOT_STORED} Each search counts against the daily limit for searches, and each homepage counts as one fetch.`,
          ],
          notes: {
            describe: 'What the companies do and where, for example "Logistics software companies in the Netherlands".',
            icpProfileId: 'Search for this ICP profile. Without `describe`, the default is your primary profile.',
            count: 'How many companies to return.',
            exclude: EXCLUDE,
          },
          request: {
            body: {
              describe: 'Freight software companies in the Netherlands',
              count: 20,
              exclude: ['brindlecart.example', 'harborcargo.example'],
            },
          },
          answer: {
            body: {
              companies: [
                {
                  name: 'Fernlight Freight',
                  domain: 'fernlight.example',
                  description: 'Dock planning software for carriers',
                  source: 'https://fernlight.example/',
                },
              ],
              retrievedAt: '2026-12-22T09:30:00.412Z',
              leftOut: 2,
              leftOutReasons: { excluded: 2 },
              more: true,
            },
          },
          returns: [
            ['companies', 'One entry per company, with `name`, `domain`, a one-line `description` and `source`, the page it was found on.'],
            ['retrievedAt', 'When the search ran. It holds for every company in the answer.'],
            ['leftOut', 'How many results were left out.'],
            ['leftOutReasons', 'The same number by reason. The reasons are `excluded`, `competitor`, `notACompany`, `parked` and `unreachable`.'],
            ['more', '`true` when another call can find others. Add the domains you got to `exclude` first.'],
            ['complete', '`false` when a limit or the time cut the search short. `warnings` then says what happened.'],
          ],
        },
        {
          op: 'companies_lookalikes',
          anchor: 'find-lookalikes',
          title: 'Find lookalike companies',
          tools: ['find_lookalikes'],
          text: [
            'Takes the domain of a company you know, such as your best customer, and returns companies like it.',
            `${NOT_STORED} Every company read counts against the daily limit for listed companies, and a call that finds any counts as at least 10.`,
          ],
          notes: {
            count: 'How many companies to return.',
            exclude: EXCLUDE,
          },
          request: { body: { domain: 'fernlight.example', sameCountry: true, count: 20, exclude: ['brindlecart.example'] } },
          answer: {
            body: {
              companies: [
                {
                  domain: 'harborcargo.example',
                  name: 'Harbor Cargo',
                  employeeRange: '51-200',
                  country: 'NL',
                  linkedinUrl: 'https://www.linkedin.com/company/harbor-cargo',
                },
              ],
              leftOut: 1,
              more: true,
              source: `${N} lookalike search`,
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['companies', 'Each has `domain` and `name`. `employeeRange`, `country` and `linkedinUrl` are there when they are known.'],
            ['leftOut', 'How many companies were read and not returned, because they are in `exclude`.'],
            ['more', '`true` when there can be others. Call again with these domains added to `exclude`.'],
            ['source', 'Where the list comes from, to store with each company.'],
            ['retrievedAt', 'When the list was read.'],
          ],
        },
        {
          op: 'businesses_local',
          anchor: 'find-local-businesses',
          title: 'Find local businesses',
          tools: ['find_local_businesses'],
          text: [
            'Lists businesses from Google Maps by category and place. Give a `city`, `region` and `country`, or a circle on the map with `near`. The businesses with the most reviews come first.',
            `${NOT_STORED} Every business read counts against the daily limit for listed companies, and each part of the list counts as at least 10.`,
          ],
          notes: {
            categories: 'Google Maps categories in English, for example "roofing contractor" or "dental clinic".',
            city: 'The name in full, for example Austin.',
            region: 'The state or province in full, for example Texas.',
            country: 'ISO code. The default is `US`, unless `near` is given.',
            'near.latitude': 'Latitude of the middle of the circle.',
            'near.longitude': 'Longitude of the middle of the circle.',
            'near.radiusKm': 'How far from the middle a business may be, in kilometres.',
            minRating: 'Only businesses rated at least this well.',
            count: 'How many businesses to return.',
            offset: '`nextOffset` of the answer before, to read on.',
            exclude: EXCLUDE,
          },
          request: {
            body: { categories: ['roofing contractor'], city: 'Austin', region: 'Texas', minRating: 4, website: 'with', count: 20 },
          },
          answer: {
            body: {
              businesses: [
                {
                  name: 'Smith Roofing',
                  category: 'Roofing contractor',
                  phone: '+15125550100',
                  website: 'https://www.smithroofing.example',
                  domain: 'smithroofing.example',
                  address: '410 Main St, Austin, TX 78701',
                  city: 'Austin',
                  region: 'Texas',
                  country: 'US',
                  rating: 4.7,
                  reviews: 212,
                },
              ],
              leftOut: 3,
              nextOffset: 23,
              source: 'Google Maps',
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['businesses', 'One entry per business. `domain` is there only when the business has a website of its own, not a page on a social network or in a directory.'],
            ['leftOut', 'How many businesses were read and not returned.'],
            ['nextOffset', 'Send it as `offset` to read on. It is missing at the end of the list.'],
            ['complete', '`false` when a limit or the time ended the list early. `warnings` then says what happened.'],
            ['source', 'Always `Google Maps`.'],
            ['retrievedAt', 'When the list was read.'],
          ],
        },
        {
          op: 'companies_byTechnology',
          anchor: 'find-companies-by-technology',
          title: 'Find companies by technology',
          tools: ['find_companies_by_tech'],
          text: [
            'Takes the name of a technology, such as HubSpot or Shopify, and returns websites on which it was seen. The best known come first.',
            'A tool that leaves no trace on a website cannot be found this way.',
            `${NOT_STORED} Every company read counts against the daily limit for listed companies, and each part of the list counts as at least 10.`,
          ],
          notes: {
            technology: 'The name the technology goes by, for example "HubSpot" or "Shopify".',
            country: 'ISO code. Without it, companies from every country are returned.',
            count: 'How many companies to return.',
            offset: '`nextOffset` of the answer before, to read on.',
            exclude: EXCLUDE,
          },
          request: { body: { technology: 'HubSpot', country: 'NL', count: 20 } },
          answer: {
            body: {
              technology: 'HubSpot',
              companies: [
                {
                  name: 'Fernlight Freight',
                  domain: 'fernlight.example',
                  description: 'Dock planning software for carriers',
                  country: 'NL',
                  seenAt: '2026-11-30',
                },
              ],
              leftOut: 2,
              nextOffset: 22,
              source: `${N} technology data`,
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['technology', 'The technology you asked for.'],
            ['companies', 'Each has `name`, `domain`, `description`, `country` and `seenAt`, the day the technology was last seen there.'],
            ['leftOut', 'How many were left out. That covers the domains in `exclude`, directories and social networks.'],
            ['nextOffset', 'Send it as `offset` to read on.'],
            ['source', 'Where the list comes from, to store with each company.'],
            ['retrievedAt', 'When the list was read.'],
          ],
        },
        {
          op: 'companies_hiring',
          anchor: 'find-hiring-companies',
          title: 'Find companies that are hiring',
          tools: ['find_hiring_companies'],
          text: [
            'Takes a job title and a place, and returns companies with such an ad on Google Jobs.',
            'The search takes about a minute. When it is not ready in time, the answer is `{"status": "running", "searchId": "..."}`. Send that `searchId` in place of `title` a little later, with the same `count` and `exclude`. Collecting the result costs nothing.',
            `${NOT_STORED} Starting a search counts two for every company you ask for against the daily limit for listed companies, and at least 20.`,
          ],
          notes: {
            title: 'The job the companies advertise, for example "Sales development representative". Leave it out when you send `searchId`.',
            searchId: 'The `searchId` of an answer that said `running`, in place of `title`.',
            city: 'The name in full, for example Austin.',
            region: 'The state or province in full, for example Texas.',
            country: 'ISO code. The default is `US`.',
            count: 'How many companies to return.',
            exclude: 'Names or domains of companies to leave out, such as those in your CRM.',
          },
          request: { body: { title: 'Sales development representative', city: 'Austin', region: 'Texas', count: 20 } },
          answer: {
            body: {
              status: 'done',
              companies: [
                {
                  name: 'Harbor Cargo',
                  domain: 'harborcargo.example',
                  openings: 2,
                  jobs: [
                    {
                      title: 'Senior SDR',
                      location: 'Austin, TX',
                      url: 'https://harborcargo.example/careers/senior-sdr',
                      postedAt: '2026-12-18T10:00:00.000Z',
                    },
                  ],
                },
              ],
              leftOut: 1,
              source: 'Google Jobs',
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['status', '`done` with the companies, or `running` with a `searchId` and a `message` that says when to call again.'],
            ['companies', 'Each has `name`, `openings` and up to 3 `jobs`. `domain` is there only when the ad links to the website of the company.'],
            ['leftOut', 'How many companies were left out because of `exclude`.'],
            ['source', 'Always `Google Jobs`.'],
            ['retrievedAt', 'When the ads were read.'],
          ],
        },
        {
          op: 'companies_bySignal',
          anchor: 'find-companies-by-signal',
          title: 'Find companies by signal',
          tools: ['find_companies_by_signal'],
          text: [
            'Takes a description of the companies in words, and what must be going on there: hiring, a funding round, or both. It returns up to 50 companies with their size, place and what was noticed.',
            'It can take a while. When it is not ready in time, the answer is `{"status": "running", "jobId": "..."}`. Send that `jobId` on its own half a minute later. Collecting the result costs nothing and works for a week. Send the same `exclude` with it.',
            'Nothing is stored. Every company you ask for counts against the daily limit for lists, also when fewer come back.',
          ],
          notes: {
            query: 'Which companies, in words, for example "B2B software companies in Austin". Leave it out when you send `jobId`.',
            signals: 'What must be going on at a company: `hiring`, `funding`, or both.',
            industries: 'Industries to stay within.',
            locations: 'Cities, states or countries to stay within.',
            minEmployees: 'The smallest number of employees.',
            maxEmployees: 'The largest number of employees.',
            count: 'How many companies to return. Every one you ask for is counted.',
            exclude: 'Names or domains of companies to leave out, such as those in your CRM.',
            jobId: 'The `jobId` of an answer that said `running`, in place of `query`.',
          },
          request: { body: { query: 'Freight software companies in the Netherlands', signals: ['hiring'], maxEmployees: 200, count: 10 } },
          answer: {
            body: {
              status: 'done',
              companies: [
                {
                  name: 'Fernlight Freight',
                  domain: 'fernlight.example',
                  industry: 'Logistics software',
                  employeeCount: 85,
                  location: 'Rotterdam, Netherlands',
                  linkedinUrl: 'https://www.linkedin.com/company/fernlight-freight',
                  signals: 'Hiring for 6 sales roles',
                  matchScore: 88,
                },
              ],
              leftOut: 0,
              source: `${N} company signals`,
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['status', '`done` with the companies, or `running` with a `jobId` and a `message` that says when to call again.'],
            ['companies', 'Each has what is known of `name`, `domain`, `industry`, `employeeCount`, `location`, `description` and `linkedinUrl`.'],
            ['signals', 'What is going on at the company, in a sentence.'],
            ['matchScore', 'How well the company fits what you asked, from 0 to 100.'],
            ['leftOut', 'How many companies were left out because of `exclude`.'],
            ['source', 'Where the companies come from, to store with each of them.'],
          ],
        },
      ],
    },
    {
      id: 'search',
      title: 'Search and research',
      lead: 'One call searches the web, one answers a question, and one fills in a table about a list of companies.',
      endpoints: [
        {
          op: 'web_search',
          anchor: 'search-the-web',
          title: 'Search the web',
          tools: ['web_search'],
          text: [
            'Runs one web search and returns the results. `freshness` keeps the results of the last day, week or month.',
            'Neither the query nor the results are stored. A search counts as one against the daily limit for searches.',
          ],
          notes: {
            query: 'The search words.',
            count: 'How many results to return.',
          },
          request: { body: { query: 'Fernlight Freight funding', freshness: 'month', count: 5 } },
          answer: {
            body: {
              query: 'Fernlight Freight funding',
              freshness: 'month',
              provider: 'search',
              results: [
                {
                  title: 'Fernlight Freight raises a Series A',
                  url: 'https://news.example/fernlight-series-a',
                  snippet: 'The dock planning company will use the money to open an office in Antwerp.',
                  publishedAt: '2026-12-09T08:00:00.000Z',
                  site: 'news.example',
                  source: 'search',
                },
              ],
              fetchedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['query', 'The query as it was sent, with `freshness` when you gave one.'],
            ['provider', 'The search engine that answered.'],
            ['results', 'Each has `title`, `url`, `site` and `source`. `snippet` and `publishedAt` are there when the search engine gives them.'],
            ['fetchedAt', 'When the search ran.'],
          ],
          errors: [['422 `SEARCH_NOT_CONFIGURED`', 'The search of the service is switched off. Use your own search and give the pages to the other calls.']],
        },
        {
          op: 'web_answer',
          anchor: 'ask-the-web',
          title: 'Ask the web a question',
          tools: ['ask_web'],
          text: [
            'Takes one question and returns a short answer with the pages it comes from.',
            'A model writes the answer from those pages. Open a source before you rely on a fact that matters.',
            `${NOT_STORED} A question counts as one against the daily limit for searches.`,
          ],
          notes: {
            question: 'One question in full, for example "Which warehouse software does Fernlight use?".',
            country: 'ISO code. Pages from this country are preferred.',
          },
          request: { body: { question: 'Which warehouse software does Fernlight Freight use?', country: 'NL' } },
          answer: {
            body: {
              answer: 'Fernlight Freight uses Quillroute to plan its docks.',
              sources: [{ title: 'Our stack', url: 'https://fernlight.example/stack', publishedAt: '2026-10-02T00:00:00.000Z' }],
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['answer', 'The answer in a sentence or two. It is left out when nothing was found.'],
            ['sources', 'The pages the answer comes from, each with `title` and `url`, and `publishedAt` when it is known.'],
            ['retrievedAt', 'When the pages were read.'],
          ],
        },
        {
          op: 'web_research',
          anchor: 'research-leads',
          title: 'Research a list of companies',
          tools: ['research_leads'],
          text: [
            'Takes a task in words and up to 10 columns, and returns a table. Each row is a company, with a value for every column that a source has.',
            'It takes minutes. When it is not ready in time, the answer is `{"status": "running", "researchId": "..."}`. Send that `researchId` in place of `task` a minute later, with the same `exclude`. Collecting the result costs nothing and works for a week.',
            'Email addresses and phone numbers are never returned here. A column that asks for them is refused, because other calls look those up.',
            'The task and the rows are not stored, only the id of the job. Starting a job counts as one against the daily limit for research jobs, and as five with `effort` set to `high`.',
          ],
          notes: {
            task: 'What to find out, in full. Say which companies, where, and what makes one fit. Leave it out when you send `researchId`.',
            researchId: 'The `researchId` of an answer that said `running`, in place of `task`.',
            columns: 'Facts to find for each company besides its name and website, for example "Number of trucks".',
            count: 'How many rows to return.',
            effort: '`high` digs deeper and counts as 5 jobs.',
            exclude: 'Names or domains of companies to leave out, such as those in your CRM.',
          },
          request: {
            body: {
              task: 'Trucking companies in Ohio with their own fleet and fewer than 200 employees',
              columns: ['Number of trucks', 'Owner'],
              count: 10,
            },
          },
          answer: {
            body: {
              status: 'done',
              summary: 'Found 10 trucking companies in Ohio that run their own fleet.',
              rows: [
                {
                  name: 'Harbor Cargo',
                  website: 'harborcargo.example',
                  number_of_trucks: '40',
                  owner: 'Mira Jansen',
                  sources: ['https://harborcargo.example/fleet'],
                },
              ],
              leftOut: 0,
              sources: [{ url: 'https://harborcargo.example/fleet' }],
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['status', '`done` with the rows, or `running` with a `researchId` and a `message` that says when to call again.'],
            ['summary', 'A sentence or two about the whole result.'],
            ['rows', 'Each has `name`, `website` and `sources`. A column is named after its text, so "Number of trucks" comes back as `number_of_trucks`. A column no source has is left out.'],
            ['leftOut', 'How many companies were left out because of `exclude`.'],
            ['sources', 'The pages behind the result as a whole.'],
            ['retrievedAt', 'When the research ended.'],
          ],
        },
        {
          op: 'web_customResearch',
          anchor: 'research-custom',
          title: 'Research with an answer in your own form',
          tools: ['research_custom'],
          text: [
            'Takes a task in words and the form the answer must have, as a JSON Schema. It reads the web and returns one answer in exactly that form. Use it when a table of companies is not what you need.',
            'It takes minutes. When it is not ready in time, the answer is `{"status": "running", "jobId": "..."}`. Send that `jobId` on its own half a minute later. Collecting the result costs nothing and works for a week.',
            'Email addresses and phone numbers are never returned here. A value that holds one is taken out and counted in `removed`, because other calls look those up.',
            'The task and the answer are not stored, only the id of the job. Starting a job counts as one against the daily limit for research jobs.',
          ],
          notes: {
            task: 'What to find out, in full. Leave it out when you send `jobId`.',
            schema: 'The JSON Schema of the answer: an object with `properties`. Send it together with `task`.',
            urls: 'Pages to start from, at most 10.',
            jobId: 'The `jobId` of an answer that said `running`, in place of the rest.',
          },
          request: {
            body: {
              task: 'What does Fernlight Freight charge, and which carriers does it connect to?',
              schema: { type: 'object', properties: { pricing: { type: 'string' }, carriers: { type: 'array', items: { type: 'string' } } } },
              urls: ['https://fernlight.example/pricing'],
            },
          },
          answer: {
            body: {
              status: 'done',
              result: { pricing: 'From 400 euros a month for each depot', carriers: ['Harbor Cargo', 'Quill Route'] },
              retrievedAt: '2026-12-22T09:30:00.412Z',
            },
          },
          returns: [
            ['status', '`done` with the result, or `running` with a `jobId` and a `message` that says when to call again.'],
            ['result', 'The answer, in the form of your `schema`. A value no source has is left out.'],
            ['removed', 'How many values were taken out because they held an email address or a phone number.'],
            ['retrievedAt', 'When the research ended.'],
          ],
        },
      ],
    },
  ],
};
