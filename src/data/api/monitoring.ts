// API reference, page 5 of 6: monitors and the signals they write. Facts: the
// product's docs/openapi.json, DESIGN.md section 8 and src/modules/monitors.
// The shapes of the answers are those of the product's integration tests.
// Names and values in the examples are invented.
import { monitorStatus } from '../status';
import { ID, MONITOR, SIGNAL } from './samples';
import { record } from './tables';
import type { GroupDoc } from './types';

/** Notes on the settings of a monitor. Saving and updating one take the same ones. */
const settingNotes: Record<string, string> = {
  config: 'The settings of the kind. The table of kinds lists them.',
  name: 'A name for the monitor.',
  frequency: 'How often it runs. The table of kinds lists what each kind allows, with the default first.',
  purpose: 'What the page is about. A signal from a page monitor takes its type from it. The default is `general`.',
  signalOn: '`keywords_only` raises a signal only for a change that holds one of the `keywords`. The default is `any_change`.',
  keywords: 'Words that make a change matter more. A change that holds one gets a higher strength.',
  status: '`paused` stops the monitor, and `active` lets it run again.',
};

const SIGNAL_TYPES =
  '`page_changed`, `pricing_change`, `product_launch`, `leadership_change`, `hiring`, `funding`, `acquisition`, `expansion`, `tech_change`, `news`, `feed_item`, `job_posting`, `search_result`, `keyword_match`, `monitor_error` and `other`';

/** Notes on what a call may change on a signal. */
const signalNotes = (prefix = ''): Record<string, string> => ({
  [`${prefix}status`]: 'Where the signal stands. `reviewed` means seen, `actioned` means you did something with it, and `dismissed` means it does not matter.',
  [`${prefix}notes`]: 'Your own notes on the signal. `null` clears them.',
  [`${prefix}type`]: 'A better type, when the monitor got it wrong.',
  [`${prefix}strength`]: 'A better strength, when the monitor got it wrong.',
  [`${prefix}summary`]: 'A better summary. `null` clears it.',
  [`${prefix}tags`]: 'Your own labels. They replace the ones the signal had.',
});

const status = monitorStatus();

export const monitoring: GroupDoc = {
  route: '/api/monitoring/',
  h1: 'Website change monitoring API',
  lead: 'The website change monitoring API watches companies for you. A monitor reads a page, a feed, a job board, a search or a website on a schedule. Every change that matters becomes a signal you can list and mark as handled.',
  covers: 'Save, run, pause and delete monitors, watch a company with a set of monitors, and list and triage signals.',
  related: ['/api/', '/api/scraping/', '/api/requests/', '/features/signal-monitoring/'],
  sections: [
    {
      id: 'monitors',
      title: 'Monitors',
      lead: 'A monitor checks one thing on a schedule and writes a signal when it changes. A workspace can have 500 monitors, and 20 of them can be web searches.',
      text: [
        ...(status ? [status] : []),
        'The first run of a monitor is a baseline and raises nothing. So is the first run after its `config` changes.',
        'After five failed runs in a row, the status of a monitor becomes `error` and it stops. Set its status to `active` to let it run again.',
      ],
      tables: [
        {
          anchor: 'monitor-kinds',
          title: 'Kinds of monitor',
          text: ['`kind` says what a monitor reads, and `config` holds the settings of that kind.'],
          columns: ['Kind', 'What it watches', 'Config', 'Runs'],
          rows: [
            [
              '`page`',
              'One page. A change smaller than `minChangeChars` characters does not count.',
              '`url`, and optionally `selector`, a CSS selector for the part to watch, and `minChangeChars`, which is 50 by default.',
              '`daily`, `hourly` or `weekly`',
            ],
            ['`feed`', 'An RSS or Atom feed. Every new item is a signal.', '`url`', '`daily`, `hourly` or `weekly`'],
            [
              '`jobs`',
              'The job board of a company. New roles become one `hiring` signal per run.',
              '`provider` and `boardToken`, or a `careersUrl` that is resolved to the job board when you save.',
              '`daily` or `weekly`',
            ],
            ['`search`', 'A web search. Every new result is a signal.', '`query`, and optionally `freshness`, which is `day`, `week` or `month`.', '`daily` or `weekly`'],
            [
              '`website`',
              'The homepage, pricing page and careers page of a company, for new technologies, more open roles and new key pages.',
              'An empty object. The monitor needs a `domain`.',
              '`weekly` or `daily`',
            ],
          ],
        },
        record('monitor-record', 'The monitor record', [
          ['id', 'string', 'Starts with `mon_`.'],
          ['kind', 'string', 'What it reads. One of `page`, `feed`, `jobs`, `search` and `website`.'],
          ['config', 'object', 'The settings of that kind, with the defaults filled in.'],
          ['domain', 'string', 'The company the monitor is about. Its signals carry the same domain.'],
          ['name', 'string', 'The name you gave it.'],
          ['frequency', 'string', '`hourly`, `daily` or `weekly`.'],
          ['purpose', 'string', 'One of `general`, `pricing`, `product`, `leadership`, `careers`, `news` and `tech`.'],
          ['signalOn', 'string', '`any_change` or `keywords_only`.'],
          ['keywords', 'array', 'The words that make a change matter more.'],
          ['status', 'string', '`active`, `paused` or `error`.'],
          ['nextRunAt', 'string', 'When it runs next.'],
          ['lastRunAt', 'string', 'When it ran last. `lastStatus` says how that went, and `lastError` why it failed.'],
          ['lastSnapshotId', 'string', 'The page copy of the last run, when one was kept.'],
          ['runCount', 'integer', 'How often it ran. `signalCount` is how many signals it wrote.'],
          ['consecutiveFailures', 'integer', 'How many runs failed in a row. At five the monitor stops.'],
        ]),
      ],
      endpoints: [
        {
          op: 'monitors_list',
          anchor: 'list-monitors',
          title: 'List monitors',
          tools: ['list_monitors'],
          text: ['Lists your monitors, the newest first.'],
          notes: {
            status: 'Only monitors with this status.',
            kind: 'Only monitors of this kind.',
            domain: 'Only monitors about this company, for example `example.com`.',
          },
          request: { query: { domain: 'quillroute.example' } },
          answer: { body: { items: [MONITOR], nextCursor: null, scanned: 1 } },
          returnsNote: 'Each item is a [monitor record](#monitor-record).',
        },
        {
          op: 'monitors_save',
          anchor: 'save-a-monitor',
          title: 'Save a monitor',
          tools: ['save_monitor'],
          text: [
            'Creates a monitor. When a monitor with the same `kind`, `config` and `domain` exists, the call updates that one, so sending it twice makes nothing twice.',
            'It answers `201` when it created a monitor and `200` when one was there already. `status` in the answer says which.',
          ],
          notes: {
            ...settingNotes,
            kind: 'What the monitor reads.',
            domain: 'The company the monitor is about. For a page or a careers page, the default is the domain of its address. A `website` monitor needs it.',
          },
          request: {
            body: {
              kind: 'page',
              config: { url: 'https://quillroute.example/pricing' },
              name: 'Quillroute pricing',
              purpose: 'pricing',
              keywords: ['enterprise'],
            },
          },
          answer: {
            status: 201,
            body: {
              status: 'created',
              monitor: {
                id: MONITOR.id,
                kind: MONITOR.kind,
                config: MONITOR.config,
                domain: MONITOR.domain,
                name: MONITOR.name,
                frequency: MONITOR.frequency,
                purpose: MONITOR.purpose,
                signalOn: MONITOR.signalOn,
                keywords: MONITOR.keywords,
                status: 'active',
                runCount: 0,
                signalCount: 0,
                consecutiveFailures: 0,
                nextRunAt: MONITOR.createdAt,
                createdAt: MONITOR.createdAt,
                updatedAt: MONITOR.createdAt,
                createdBy: MONITOR.createdBy,
                updatedBy: MONITOR.createdBy,
                version: 1,
              },
            },
          },
          returns: [
            ['status', '`created`, `updated` or `unchanged`.'],
            ['monitor', 'The monitor record.'],
            ['changedFields', 'With `updated`, the names of the fields that changed.'],
          ],
          errors: [
            ['422 `INVALID_STATE`', 'A `careersUrl` has no job board the service can read.'],
            ['422 `QUOTA_EXCEEDED`', 'The workspace has as many monitors as it may have.'],
          ],
        },
        {
          op: 'monitors_watch',
          anchor: 'watch-companies',
          title: 'Watch companies',
          tools: ['watch_companies'],
          text: [
            'Sets up a set of monitors for up to 10 companies. It reads each website once, then saves the monitors that `watch` asks for.',
            'Sending it again creates nothing twice. A monitor that exists keeps its name, purpose and pause, and only a `frequency` in the call changes it.',
            'It costs up to 5 fetches per company. With `complete` set to `false`, call again with the domains in `remaining`.',
          ],
          notes: {
            domains: 'The websites of the companies, for example `example.com`.',
            watch: 'What to watch. `website`, `jobs` and `news` are the default, and `blog` and `pricing` are there on request.',
            frequency: 'How often the monitors run. By default the website monitor runs weekly and the others daily.',
          },
          request: { body: { domains: ['fernlight.example'], watch: ['website', 'jobs', 'pricing'] } },
          answer: {
            body: {
              companies: [
                {
                  domain: 'fernlight.example',
                  monitors: [
                    { watch: 'website', kind: 'website', id: ID.monitorWebsite, status: 'created' },
                    { watch: 'pricing', kind: 'page', id: ID.monitorPricing, status: 'created' },
                  ],
                  skipped: [{ watch: 'jobs', reason: 'no_ats_detected' }],
                },
              ],
              complete: true,
            },
          },
          returns: [
            ['companies', 'One entry per domain, with the `monitors` that were saved and what was `skipped`.'],
            ['monitors', 'Each has the `watch` it serves, its `kind`, its `id` and a `status` of `created`, `updated` or `unchanged`. `monitorStatus` is there when the monitor is not active.'],
            ['skipped', 'Each has the `watch` and a `reason`, such as `no_ats_detected`, `no_feed`, `no_pricing_page` or `website_unreachable`.'],
            ['complete', '`false` when the time or a limit ran out. `remaining` then lists the companies that were not reached.'],
          ],
        },
        {
          op: 'monitors_get',
          anchor: 'get-a-monitor',
          title: 'Get a monitor',
          text: ['Returns one monitor.'],
          request: { path: { id: ID.monitor } },
          answer: { headers: { ETag: '"9"' }, body: MONITOR },
          returnsNote: 'The answer is the [monitor record](#monitor-record).',
        },
        {
          op: 'monitors_update',
          anchor: 'update-a-monitor',
          title: 'Update a monitor',
          tools: ['save_monitor'],
          text: [
            'Changes the settings you send. Set `status` to `paused` to stop a monitor, and to `active` to let it run again. It then runs soon.',
            'A change of `config` needs the `web` scope as well, and makes the next run a new baseline. `kind` and `domain` cannot change.',
          ],
          notes: {
            ...settingNotes,
            name: 'A name for the monitor. `null` clears it.',
            config: 'New settings of the same kind. The table of kinds lists them.',
          },
          request: { path: { id: ID.monitor }, headers: { 'If-Match': '"9"' }, body: { status: 'paused' } },
          answer: {
            headers: { ETag: '"10"' },
            body: (() => {
              const { nextRunAt: _nextRunAt, ...rest } = MONITOR;
              return { ...rest, status: 'paused', updatedAt: '2026-12-22T09:30:00.412Z', updatedBy: MONITOR.createdBy, version: 10 };
            })(),
          },
          returnsNote: 'The answer is the [monitor record](#monitor-record) after the change.',
        },
        {
          op: 'monitors_delete',
          anchor: 'delete-a-monitor',
          title: 'Delete a monitor',
          tools: ['save_monitor'],
          text: ['Removes a monitor. Deleting is permanent. The signals it wrote stay, and keep its id.'],
          request: { path: { id: ID.monitor } },
          answer: { status: 204 },
        },
        {
          op: 'monitors_run',
          anchor: 'run-a-monitor',
          title: 'Run a monitor now',
          tools: ['run_monitor'],
          text: ['Reads and compares now, in place of waiting for the schedule. The answer holds the signals this run wrote.'],
          request: { path: { id: ID.monitor } },
          answer: {
            body: {
              status: 'changed',
              signals: [
                {
                  id: SIGNAL.id,
                  type: SIGNAL.type,
                  title: SIGNAL.title,
                  strength: SIGNAL.strength,
                  status: SIGNAL.status,
                  domain: SIGNAL.domain,
                  detectedAt: SIGNAL.detectedAt,
                  url: SIGNAL.url,
                },
              ],
            },
          },
          returns: [
            ['status', '`baseline` for a first run, `ok` when nothing changed, `changed` with signals, or `error`, `blocked` or `deferred`. A deferred run is tried again later and does not count as a failure.'],
            ['signals', 'The signals of this run, each with its main fields.'],
            ['snapshotId', 'The page copy of this run, when one was kept.'],
            ['error', 'Why the run failed.'],
          ],
          errors: [['409 `MONITOR_BUSY`', 'A run of this monitor is going on. Wait a moment and try again.']],
        },
      ],
    },
    {
      id: 'signals',
      title: 'Signals',
      lead: 'A signal says that something changed at a company. Only monitors write signals, each change is reported once, and a signal is removed after 90 days.',
      tables: [
        record('signal-record', 'The signal record', [
          ['id', 'string', 'Starts with `sig_`.'],
          ['type', 'string', `What happened. One of ${SIGNAL_TYPES}.`],
          ['title', 'string', 'The change in one line.'],
          ['summary', 'string', 'More about the change, when there is more to say.'],
          ['strength', 'integer', 'From 1 to 5. A higher number matters more.'],
          ['status', 'string', '`new`, `reviewed`, `actioned` or `dismissed`.'],
          ['detectedAt', 'string', 'When the monitor saw the change.'],
          ['domain', 'string', 'The company the signal is about.'],
          ['url', 'string', 'The page that changed, or the item that is new.'],
          ['monitorId', 'string', 'The monitor that wrote it. The id stays when the monitor is deleted.'],
          ['snapshotId', 'string', 'The page copy behind the signal, when one was kept.'],
          ['data', 'object', 'The details of the change, by type. A page change has the `added` and `removed` lines.'],
          ['tags', 'array', 'Your own labels.'],
          ['notes', 'string', 'Your own notes.'],
          ['classifiedBy', 'string', 'Who corrected the `type` or the `strength`, when somebody did.'],
        ]),
      ],
      endpoints: [
        {
          op: 'signals_list',
          anchor: 'list-signals',
          title: 'List signals',
          tools: ['list_signals'],
          text: ['Lists signals, the newest first. Without `status` you get the new ones only.'],
          notes: {
            status: 'Only signals with this status. `any` returns all of them.',
            domain: 'Only signals about this company, for example `example.com`.',
            monitorId: 'Only signals from this monitor.',
            type: 'Only signals of this type.',
            minStrength: 'Only signals at least this strong, from 1 to 5.',
            since: 'Only signals detected on or after this day or time.',
          },
          request: { query: { minStrength: 3, since: '2026-12-15' } },
          answer: { body: { items: [SIGNAL], nextCursor: null, scanned: 1 } },
          returnsNote: 'Each item is a [signal record](#signal-record).',
        },
        {
          op: 'signals_get',
          anchor: 'get-a-signal',
          title: 'Get a signal',
          text: ['Returns one signal.'],
          request: { path: { id: ID.signal } },
          answer: { headers: { ETag: '"1"' }, body: SIGNAL },
          returnsNote: 'The answer is the [signal record](#signal-record).',
        },
        {
          op: 'signals_update',
          anchor: 'update-a-signal',
          title: 'Update a signal',
          text: ['Changes the status, the notes or the tags of one signal, or corrects its type, strength or summary.'],
          notes: signalNotes(),
          request: { path: { id: ID.signal }, body: { status: 'actioned', notes: 'Sent to the account owner' } },
          answer: {
            headers: { ETag: '"2"' },
            body: { ...SIGNAL, status: 'actioned', notes: 'Sent to the account owner', updatedAt: '2026-12-22T09:30:00.412Z', updatedBy: MONITOR.createdBy, version: 2 },
          },
          returnsNote: 'The answer is the [signal record](#signal-record) after the change.',
        },
        {
          op: 'signals_triage',
          anchor: 'triage-signals',
          title: 'Triage signals',
          tools: ['update_signal'],
          text: [
            'Applies one change to up to 50 signals. Each signal gets its own result, so one that fails does not stop the others.',
          ],
          notes: {
            ids: 'The ids of the signals to change.',
            patch: 'The change to apply to each of them.',
            ...signalNotes('patch.'),
          },
          request: { body: { ids: [ID.signal, ID.signalOlder], patch: { status: 'reviewed' } } },
          answer: {
            body: {
              results: [
                { id: ID.signal, status: 'updated', record: { ...SIGNAL, status: 'reviewed', updatedAt: '2026-12-22T09:30:00.412Z', updatedBy: MONITOR.createdBy, version: 2 } },
                { id: ID.signalOlder, status: 'error', error: { code: 'NOT_FOUND', message: 'Signal not found' } },
              ],
            },
          },
          returns: [
            ['results', 'One entry per id, in the order you sent them.'],
            ['status', '`updated`, `unchanged` or `error`.'],
            ['record', 'The signal record after the change.'],
            ['error', 'For a failed one, the `code` and the `message`.'],
          ],
        },
      ],
    },
  ],
};
