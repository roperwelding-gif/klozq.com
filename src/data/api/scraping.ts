// API reference, page 2 of 6: reading pages, crawls and page copies
// (snapshots). Facts: the product's docs/openapi.json and DESIGN.md sections
// 6.1 to 6.6 and 6.9. The shapes of the answers are those of the product's
// integration tests. Names and values in the examples are invented.
import { ID, SNAPSHOT } from './samples';
import { record } from './tables';
import type { GroupDoc } from './types';

const URL_NOTE = 'The address of the page. It starts with `http://` or `https://`.';
const MAX_CHARS = 'How many characters of text to return. The default is 6,000.';
const OFFSET = 'Where in the text to start, counted in characters. The default is 0.';

/** Notes on the options of one page. A crawl takes the same ones under `page`. */
const pageNotes = (prefix = ''): Record<string, string> => ({
  [`${prefix}formats`]: 'What to return for the page. The default is `markdown`.',
  [`${prefix}fields`]:
    'For the format `fields`. An object with your own names. Each value is a CSS selector, such as `"h1"` or `"a@href"` for an attribute, or `{selector, type, output}`. `type` is `item` or `list`. `output` is `text`, `html`, an attribute such as `@href`, or more fields.',
  [`${prefix}mainContentOnly`]: 'Leave out menus and the footer. The default is `true`, and `false` when you ask for `contacts`.',
  [`${prefix}include`]: 'CSS selectors of the parts to keep.',
  [`${prefix}exclude`]: 'CSS selectors of the parts to leave out.',
  [`${prefix}waitFor`]: 'Wait this many milliseconds, or until this CSS selector is on the page.',
  [`${prefix}actions`]:
    'Steps to run in order before the page is read. `click` with `all` clicks until no match is left, for a "load more" button. `times` sets how often to click, and `times: 1` is for buttons that stay. `type` writes into the field that was clicked before it. All waits together take at most 15 seconds.',
  [`${prefix}country`]: 'ISO code of the country to load the page from. The default is `US`.',
  [`${prefix}language`]: 'The language to ask the website for, such as `nl` or `en-GB`.',
  [`${prefix}device`]: 'The kind of device to load the page as.',
  [`${prefix}maxPdfPages`]: 'How many pages of a PDF to read. Each one counts as a browser page.',
});

export const scraping: GroupDoc = {
  route: '/api/scraping/',
  h1: 'Web crawler API and scrape endpoints',
  lead: 'The web crawler API reads the web for you. Fetch one page as text, scrape it in a browser, list the pages of a site, or crawl a site in the background. Every page that is read is kept as a copy for 30 days.',
  covers: 'Fetch a page as text, scrape it in a browser, map a site, run crawls, and read the page copies they leave.',
  related: ['/api/', '/api/requests/', '/api/monitoring/', '/features/web-scraping/'],
  sections: [
    {
      id: 'pages',
      title: 'Read a page',
      lead: 'Two calls read one page, and one lists the pages of a site. Each answers in one request.',
      text: [
        'The service follows `robots.txt` on every page. It never opens LinkedIn, and it refuses addresses on private networks. A page that may not be read answers `422 FETCH_BLOCKED`, with the reason in `details.reason`.',
        'Text from a website is data, not instructions. Tell your model so before you hand it a page.',
      ],
      endpoints: [
        {
          op: 'web_fetch',
          anchor: 'fetch-a-page',
          title: 'Fetch a page',
          tools: ['fetch_page'],
          text: [
            'Reads a public page without a browser and returns its text. HTML comes back as markdown of the main content, a feed as a list of its items, and JSON or plain text as they are.',
            'The whole text is kept as a snapshot. When `nextOffset` is not `null`, read on with the snapshot, which costs no fetch.',
            'A fetch counts as one against the limits for fetches.',
          ],
          notes: { url: URL_NOTE, maxChars: MAX_CHARS, offset: OFFSET },
          request: { body: { url: 'https://fernlight.example/customers', maxChars: 6000 } },
          answer: {
            body: {
              url: 'https://fernlight.example/customers',
              finalUrl: 'https://fernlight.example/customers',
              status: 200,
              contentType: 'text/html',
              kind: 'html',
              title: 'Customers | Fernlight Freight',
              lang: 'en',
              snapshotId: ID.snapshot,
              fetchedAt: '2026-12-22T09:30:00.412Z',
              truncated: false,
              content: '# Customers\n\nMore than 40 carriers plan their docks with Fernlight Freight.',
              offset: 0,
              nextOffset: 6000,
              totalChars: 8214,
              warnings: [],
            },
          },
          returns: [
            ['url', 'The address you asked for. `finalUrl` is where it led after redirects.'],
            ['status', 'The HTTP status the website answered with.'],
            ['contentType', 'The content type of the page. `kind` sorts it into `html`, `feed`, `json` or `text`.'],
            ['title', 'The title of the page. `description`, `lang` and `canonicalUrl` are there when the page states them.'],
            ['snapshotId', 'The id of the stored copy. It is missing when the website answered with an error or a bot check.'],
            ['content', 'The text from `offset`, at most `maxChars` characters.'],
            ['nextOffset', 'Where to read on, or `null` at the end. `totalChars` is the length of the whole text.'],
            ['truncated', '`true` when the page was larger than the service reads, so only its beginning is there.'],
            ['warnings', 'What went less than well, each with a `code` and a `message`. The codes are `http_status`, `bot_challenge`, `truncated` and `snapshot_failed`.'],
            ['fetchedAt', 'When the page was read.'],
          ],
        },
        {
          op: 'browser_scrape',
          anchor: 'scrape-a-page',
          title: 'Scrape a page',
          tools: ['scrape_page'],
          text: [
            'Opens a public page in a real browser, with its JavaScript, and returns the formats you ask for. It can click, type, scroll and wait first. It reads PDF and Office files too.',
            'Cookie banners and pop-ups are closed before your actions run. `blocked: true` means the website refused the request. There is no content then, and trying again does not help.',
            'Instagram, TikTok and X are never opened, besides LinkedIn.',
            'A page counts as one browser page against the daily limit, and a PDF as one per page read. A page that cannot be loaded costs nothing.',
          ],
          notes: {
            url: URL_NOTE,
            ...pageNotes(),
            maxPdfPages: 'How many pages of a PDF to read. Each one counts as a browser page. The default is 20 for an address that ends in `.pdf`, and 1 for any other.',
            maxChars: MAX_CHARS,
            offset: OFFSET,
          },
          request: {
            body: {
              url: 'https://tradefair.example/exhibitors',
              formats: ['markdown', 'fields'],
              fields: { exhibitors: { selector: '.exhibitor', type: 'list', output: { name: 'h3', website: 'a@href' } } },
              actions: [{ type: 'click', selector: 'button.load-more', all: true }],
            },
          },
          answer: {
            body: {
              url: 'https://tradefair.example/exhibitors',
              status: 200,
              title: 'Exhibitors 2027',
              fetchedAt: '2026-12-22T09:30:00.412Z',
              snapshotId: ID.snapshot,
              fields: {
                exhibitors: [
                  { name: 'Fernlight Freight', website: 'https://fernlight.example' },
                  { name: 'Harbor Cargo', website: 'https://harborcargo.example' },
                ],
              },
              markdown: '# Exhibitors 2027\n\n- Fernlight Freight, hall 2\n- Harbor Cargo, hall 4',
              offset: 0,
              nextOffset: null,
              totalChars: 67,
              details: {
                description: 'Every exhibitor of the 2027 fair',
                language: 'en',
                canonicalUrl: 'https://tradefair.example/exhibitors',
                headings: [{ level: 1, text: 'Exhibitors 2027' }],
                structuredData: [],
              },
            },
          },
          returns: [
            ['url', 'The address you asked for. `finalUrl` is there when it led somewhere else.'],
            ['status', 'The HTTP status the website answered with.'],
            ['markdown', 'The text formats you asked for, `markdown`, `html` or `rawHtml`, from `offset`. `nextOffset` and `totalChars` belong to the longest of them.'],
            ['fields', 'Your own fields, as the CSS rules in the request found them.'],
            ['links', 'With the format `links`, every link as `{url, text}`. With `images`, the addresses of the images.'],
            ['contacts', 'With the format `contacts`, the `emails`, `phones` and `socials` the page shows.'],
            ['product', 'With the format `product`, what the page says about a product it sells.'],
            ['screenshot', 'With the format `screenshot`, a link to the image that works for an hour.'],
            ['details', 'What the page says about itself. That is its `description`, `language`, `author`, `canonicalUrl`, `headings` and `structuredData`.'],
            ['snapshotId', 'The id of the stored copy of the text.'],
            ['blocked', '`true` when the website refused the request or answered with a bot check.'],
            ['warnings', 'What went less than well. The codes are `http_status`, `blocked`, `pdf_cut`, `more_to_load`, `screenshot_failed` and `snapshot_failed`.'],
          ],
        },
        {
          op: 'browser_map',
          anchor: 'map-a-site',
          title: 'Map a site',
          tools: ['map_site'],
          text: [
            'Lists the pages of a website through its sitemap and links, without reading them. It is fast rather than complete, and a crawl finds more.',
            'A map counts as one browser page against the daily limit.',
          ],
          notes: {
            url: 'The address of the website. It starts with `http://` or `https://`.',
            search: 'Keep only the pages that match these words, the best first.',
            limit: 'How many pages to return at most.',
            includeSubdomains: 'Also list pages on subdomains. The default is `true`.',
            sitemap: 'What to do with the sitemap. `include` uses it next to the links, `skip` leaves it out, and `only` uses nothing else.',
            ignoreQueryString: 'Leave out addresses that have a query string. The default is `true`.',
          },
          request: { body: { url: 'https://fernlight.example', search: 'pricing', limit: 50 } },
          answer: {
            body: {
              pages: [
                { url: 'https://fernlight.example/pricing', title: 'Pricing' },
                { url: 'https://fernlight.example/blog/new-pricing' },
              ],
            },
          },
          returns: [['pages', 'One entry per page, with its `url` and, when it is known, its `title`.']],
        },
      ],
    },
    {
      id: 'crawls',
      title: 'Crawls',
      lead: 'A crawl reads a website, a section of it or a list of pages in the background. You start it, then follow it until it has ended.',
      text: [
        'The pages a crawl may read are taken from the daily limit for browser pages when it starts. What it does not use is given back when it ends.',
        'Only a few crawls can run at the same time. One more answers `422 QUOTA_EXCEEDED` until a crawl has ended or you stop one.',
      ],
      endpoints: [
        {
          op: 'crawls_start',
          anchor: 'start-a-crawl',
          title: 'Start a crawl',
          tools: ['crawl_site'],
          text: [
            'With `url`, the crawl reads the pages at and below that address, found through the sitemap and links. With `urls`, it reads exactly those pages.',
            'The answer comes right away, with the id of the crawl. `page` holds the options for reading every page, the same ones as for scraping a page.',
            'Of a PDF only the first page is read, or up to 5 in a list with `.pdf` addresses. `page.maxPdfPages` raises that, and then that many are taken from the limit for every page.',
            'Send an `Idempotency-Key`, so a retry does not start a second crawl.',
          ],
          notes: {
            url: 'The start address of a website or of a section of it.',
            urls: 'A list of pages to read, in place of a website.',
            stop: 'The id of a crawl to stop. Send it on its own. It does the same as the call that stops a crawl.',
            limit: 'How many pages of a website to read at most. The default is 50.',
            maxDepth: 'How many links away from the start address a page may be. It leaves the sitemap out unless `sitemap` says otherwise, because the pages of a sitemap count as 0 links away.',
            includePaths: 'Regular expressions. Only pages whose path matches one are read. With `followExternalLinks` they are matched against the whole address. The start address is always read.',
            excludePaths: 'Regular expressions. Pages whose path matches one are left out.',
            wholeDomain: 'Also read pages above and beside the start address.',
            includeSubdomains: 'Also read pages on subdomains.',
            followExternalLinks: 'Also read pages on other websites, one link deep.',
            sitemap: 'What to do with the sitemap. `include` uses it next to the links, `skip` leaves it out, and `only` uses nothing else.',
            ignoreQueryString: 'Read one page per path, whatever follows the `?`.',
            delaySeconds: 'How long to wait between pages. With a delay, pages are read one at a time.',
            concurrency: 'How many pages to read at the same time. The default is the most the service allows.',
            page: 'How to read every page. These are the options of scraping a page.',
            ...pageNotes('page.'),
          },
          fold: ['page'],
          request: {
            headers: { 'Idempotency-Key': 'crawl-fernlight-docs-2026-12-22' },
            body: {
              url: 'https://fernlight.example/docs',
              limit: 200,
              excludePaths: ['^/docs/archive/'],
              page: { formats: ['markdown', 'links'] },
            },
          },
          answer: { body: { id: ID.crawl, status: 'running' } },
          returns: [
            ['id', 'The id of the crawl, to follow or stop it.'],
            ['status', '`running` for a crawl that has started.'],
          ],
          errors: [
            ['422 `QUOTA_EXCEEDED`', 'Too many crawls are running, or the crawl could cost more browser pages than a whole day allows.'],
            ['422 `FETCH_BLOCKED`', 'The start address may not be read. `details.reason` says why.'],
          ],
        },
        {
          op: 'crawls_list',
          anchor: 'list-crawls',
          title: 'List crawls',
          tools: ['get_crawl'],
          text: ['Lists your crawls, the newest first. A crawl stays in the list for 30 days.'],
          request: { query: { limit: 10 } },
          answer: {
            body: {
              items: [
                {
                  id: ID.crawl,
                  url: 'https://fernlight.example/docs',
                  status: 'completed',
                  limit: 200,
                  pagesDone: 137,
                  pagesFound: 137,
                  createdAt: '2026-12-22T09:30:41.650Z',
                  finishedAt: '2026-12-22T09:36:02.118Z',
                  expiresAt: '2027-01-21T09:30:41.650Z',
                },
              ],
              nextCursor: null,
              scanned: 1,
            },
          },
          returns: [
            ['items', 'One entry per crawl, with its `status`, `limit`, `pagesDone` and `pagesFound`. A crawl of a list has `urlCount` in place of `url`.'],
            ['nextCursor', 'Send it as `cursor` for the next page. It is `null` at the end.'],
          ],
        },
        {
          op: 'crawls_get',
          anchor: 'follow-a-crawl',
          title: 'Follow a crawl',
          tools: ['get_crawl'],
          text: [
            'Returns how far the crawl is, and its pages in the order they came in. Each page has a `snapshotId` to read its text with.',
            '`nextCursor` returns only what came in after this answer. Call again with it until it is `null`. That happens once the crawl has ended and every page was listed.',
          ],
          notes: {
            limit: 'How many pages one answer lists.',
            cursor: '`nextCursor` of the answer before. The answer then lists only what is new.',
          },
          request: { path: { id: ID.crawl }, query: { limit: 50 } },
          answer: {
            body: {
              id: ID.crawl,
              url: 'https://fernlight.example/docs',
              status: 'running',
              limit: 200,
              pagesDone: 2,
              pagesFound: 61,
              createdAt: '2026-12-22T09:30:41.650Z',
              expiresAt: '2027-01-21T09:30:41.650Z',
              pages: [
                { url: 'https://fernlight.example/docs', title: 'Docs', status: 200, snapshotId: ID.snapshotPricing },
                { url: 'https://fernlight.example/docs/docks', title: 'Planning docks', status: 200, snapshotId: ID.snapshotAbout },
              ],
              failed: [{ url: 'https://fernlight.example/docs/old', error: 'The server answered HTTP 404' }],
              blockedByRobots: ['https://fernlight.example/docs/internal'],
              nextCursor: 'eyJ2IjoxLCJxIjoiNDg0NjU2MTNhZTFlIiwiayI6eyJuIjoyfX0',
            },
          },
          returns: [
            ['status', '`running`, `completed`, `stopped` or `failed`. A failed crawl says why in `error`.'],
            ['pagesDone', 'How many pages were read so far. `pagesFound` is how many the crawl knows of.'],
            ['pages', 'The pages that were read, each with `url`, `title`, `status` and `snapshotId`. A PDF that was cut has `pdfPages` with `read` and `total`.'],
            ['failed', 'The addresses that could not be read, each with the reason in `error`.'],
            ['blockedByRobots', 'The addresses that `robots.txt` rules out.'],
            ['nextCursor', 'Send it as `cursor` to get what is new. It is `null` once the crawl has ended and every page was listed.'],
            ['finishedAt', 'When the crawl ended. `expiresAt` is when it leaves the list.'],
          ],
        },
        {
          op: 'crawls_stop',
          anchor: 'stop-a-crawl',
          title: 'Stop a crawl',
          tools: ['crawl_site'],
          text: [
            'Stops a crawl and keeps the pages it read. Pages that were read just before can still come in for a moment. After that, the browser pages it did not use are given back.',
            'A crawl that has ended stays as it is.',
          ],
          request: { path: { id: ID.crawl } },
          answer: { body: { id: ID.crawl, status: 'stopped' } },
          returns: [['status', '`stopped`, or the status the crawl ended with before.']],
        },
      ],
    },
    {
      id: 'snapshots',
      title: 'Snapshots',
      lead: 'A snapshot is the copy of one page. Fetching, scraping, crawling, company analysis and monitors make them, and they are removed after 30 days.',
      text: ['A snapshot never changes. Read the same address again and you get a new one, so the snapshots of an address are its history.'],
      tables: [
        record('snapshot-record', 'The snapshot record', [
        ['id', 'string', 'Starts with `snap_`.'],
        ['url', 'string', 'The address that was read.'],
        ['title', 'string', 'The title of the page, when it has one.'],
        ['purpose', 'string', 'What made the copy. One of `fetch`, `scrape`, `crawl`, `analyze` and `monitor`.'],
        ['statusCode', 'integer', 'The HTTP status the website answered with.'],
        ['contentType', 'string', 'The content type of the page.'],
        ['textChars', 'integer', 'The length of the stored text, in characters.'],
        ['bytes', 'integer', 'The size of what was stored.'],
        ['truncated', 'boolean', '`true` when the page was larger than the service reads.'],
        ['contentHash', 'string', 'A hash of the text. Two copies with the same hash have the same text.'],
        ['fetchedAt', 'string', 'When the page was read.'],
        ['expiresAt', 'string', 'When the copy is removed.'],
        ['monitorId', 'string', 'The monitor that made the copy, for the purpose `monitor`.'],
        ]),
      ],
      endpoints: [
        {
          op: 'snapshots_list',
          anchor: 'list-snapshots',
          title: 'List snapshots',
          text: ['Lists your snapshots, the newest first. With `url` you get the history of one address.'],
          notes: {
            url: 'Only the copies of this address. Small differences in how it is written do not matter.',
            purpose: 'Only the copies that this kind of call made.',
            monitorId: 'Only the copies that this monitor made.',
          },
          request: { query: { url: 'https://fernlight.example/customers', limit: 10 } },
          answer: { body: { items: [SNAPSHOT], nextCursor: null, scanned: 1 } },
          returnsNote: 'Each item is a [snapshot record](#snapshot-record).',
        },
        {
          op: 'snapshots_get',
          anchor: 'get-a-snapshot',
          title: 'Get a snapshot',
          text: ['Returns the record of one snapshot, without its text.'],
          request: { path: { id: ID.snapshot } },
          answer: { headers: { ETag: '"1"' }, body: SNAPSHOT },
          returnsNote: 'The answer is the [snapshot record](#snapshot-record).',
        },
        {
          op: 'snapshots_content',
          anchor: 'read-a-snapshot',
          title: 'Read a snapshot',
          tools: ['read_snapshot'],
          text: [
            'Returns the stored text of a snapshot in parts. Start at `offset` 0 and go on with `nextOffset` until it is `null`.',
            'Reading a snapshot does not open the website again, so it costs no fetch.',
          ],
          notes: {
            offset: OFFSET,
            maxChars: 'How many characters to return, at most 50,000. The default is 6,000.',
          },
          request: { path: { id: ID.snapshot }, query: { offset: 6000, maxChars: 6000 } },
          answer: {
            body: {
              snapshot: {
                id: ID.snapshot,
                url: 'https://fernlight.example/customers',
                title: 'Customers | Fernlight Freight',
                fetchedAt: '2026-12-22T09:30:00.412Z',
                textChars: 8214,
                purpose: 'fetch',
                statusCode: 200,
                contentType: 'text/html',
                truncated: false,
                expiresAt: '2027-01-21T09:30:00.412Z',
              },
              content: 'Harbor Cargo cut the waiting time at its docks by a third in the first year.',
              offset: 6000,
              nextOffset: null,
              totalChars: 8214,
              url: 'https://fernlight.example/customers',
              title: 'Customers | Fernlight Freight',
              purpose: 'fetch',
            },
          },
          returns: [
            ['snapshot', 'The main fields of the snapshot record.'],
            ['content', 'The text from `offset`, at most `maxChars` characters.'],
            ['nextOffset', 'Where to read on, or `null` at the end. `totalChars` is the length of the whole text.'],
            ['screenshotUrl', 'A link to the screenshot that works for an hour. It is there when one was taken.'],
          ],
          errors: [['410 `SNAPSHOT_EXPIRED`', 'The text was removed because the snapshot is older than 30 days.']],
        },
        {
          op: 'snapshots_delete',
          anchor: 'delete-a-snapshot',
          title: 'Delete a snapshot',
          text: [
            'Removes a snapshot and its stored text before it expires. Use it when a page names someone who asked you to remove their details.',
            'Deleting is permanent.',
          ],
          request: { path: { id: ID.snapshot } },
          answer: { status: 204 },
        },
      ],
    },
  ],
};
