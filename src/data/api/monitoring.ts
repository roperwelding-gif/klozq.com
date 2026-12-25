// API reference, page 5 of 6: monitors, the signals they write, and the ways a
// signal gets out: webhooks and email alerts. Facts: the product's
// docs/openapi.json, DESIGN.md section 8 (webhooks: §8.7), src/modules/monitors
// and src/modules/alerts. How to check a signature is on /features/signal-alerts/.
// The shapes of the answers are those of the product's integration tests.
// Names and values in the examples are invented.
import { monitorStatus } from '../status';
import { ALERTS, ID, IDEMPOTENCY_KEY, MONITOR, N, SIGNAL, WEBHOOK, WEBHOOK_SECRET } from './samples';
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

/** Notes on the settings of a webhook. Creating and updating one take the same ones. */
const webhookNotes: Record<string, string> = {
  url: 'Where the signals go. It starts with `https`, uses port 443 and points to a public host. A user name or password in it is refused.',
  name: 'A name for the webhook.',
  types: 'Only signals of these types. The default, and an empty list, is all of them.',
  minStrength: 'Only signals at least this strong, from 1 to 5. The default is 1, which is all of them.',
};

/** The webhook as it is right after it was made: nothing was sent yet. */
const { lastDeliveryAt: _lastDeliveryAt, lastResult: _lastResult, ...NEW_WEBHOOK } = WEBHOOK;

const status = monitorStatus();

export const monitoring: GroupDoc = {
  route: '/api/monitoring/',
  h1: 'Website change monitoring API',
  lead: 'The website change monitoring API watches companies for you. A monitor reads a page, a feed, a job board, a search or a website on a schedule. Every change that matters becomes a signal. You can list the signals, or get each one by webhook or email.',
  covers: 'Save, run, pause and delete monitors, watch a company with a set of monitors, list and triage signals, and get them by webhook or email.',
  related: ['/api/', '/api/requests/', '/features/signal-monitoring/', '/features/signal-alerts/'],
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
    {
      id: 'webhooks',
      title: 'Webhooks',
      lead: 'A webhook sends each new signal to your own server, about two minutes after the monitor found it.',
      text: [
        'All of these calls need the `write` scope, reading included, because the address of a webhook can be a secret. A workspace can have 10 webhooks.',
        'A webhook starts with the signals that are new after you make it. For older ones, list the signals with `status=any` and `since`.',
        'You get an email for each new webhook, for each new address, and when a webhook is switched off.',
      ],
      tables: [
        {
          anchor: 'webhook-request',
          title: 'What your server gets',
          text: [
            'One `POST` per signal, in the Standard Webhooks format. [The page about signal alerts](/features/signal-alerts/#webhooks) shows a whole request and how to check its signature.',
          ],
          columns: ['Part', 'What it holds'],
          rows: [
            ['`webhook-id`', 'The id of the signal. It is the same on every try, so use it to skip a signal you have already.'],
            ['`webhook-timestamp`', 'When this try was sent, in seconds since 1970.'],
            ['`webhook-signature`', '`v1,` and an HMAC-SHA256 of the id, the timestamp and the body. For 24 hours after a new secret there are two, with a space between them.'],
            ['`user-agent`', `It starts with \`${N}Webhook/1.0\`.`],
            ['`type`', 'In the body. `signal.detected`, or `webhook.test` for a test.'],
            ['`timestamp`', 'In the body. When the monitor saw the change.'],
            ['`data`', 'In the body. The `id`, `type`, `title`, `strength` and `detectedAt` of the signal. `summary`, `domain`, `url`, `monitorId` and `occurredAt` are there when they are known.'],
          ],
        },
        {
          anchor: 'webhook-retries',
          title: 'Answers and retries',
          text: ['Signals can arrive twice and in any order.'],
          columns: ['Your server', 'What happens'],
          rows: [
            ['Answers `2xx` within 10 seconds', 'The signal is delivered.'],
            ['Answers anything else, or takes longer', 'It is sent again after 1, 5 and 30 minutes, and after 2, 6, 12 and 24 hours. A redirect counts as a failure and is not followed.'],
            ['Takes nothing for almost two days', 'The webhook is switched off, with `failing` as the reason. Set its status to `active` when your server works again.'],
            ['Answers `410`', 'The webhook is switched off right away, with `gone` as the reason.'],
          ],
        },
        record('webhook-record', 'The webhook record', [
          ['id', 'string', 'Starts with `wh_`.'],
          ['url', 'string', 'The address the signals go to.'],
          ['name', 'string', 'The name you gave it.'],
          ['types', 'array', 'The types of signals it gets. An empty list means all of them.'],
          ['minStrength', 'integer', 'It gets signals at least this strong, from 1 to 5.'],
          ['status', 'string', '`active`, `paused` or `disabled`. Only the service sets `disabled`.'],
          ['lastDeliveryAt', 'string', 'When your server last took a signal.'],
          ['lastResult', 'integer or string', 'How the last try went. It is the HTTP status, or `timeout`, `connection`, `tls` or `blocked_address`.'],
          ['disabledReason', 'string', 'Why it was switched off, as `failing` or `gone`.'],
        ]),
      ],
      endpoints: [
        {
          op: 'webhooks_list',
          anchor: 'list-webhooks',
          title: 'List webhooks',
          text: ['Lists your webhooks, the newest first. A secret is never in the list.'],
          request: {},
          answer: { body: { items: [WEBHOOK], nextCursor: null, scanned: 1 } },
          returnsNote: 'Each item is a [webhook record](#webhook-record).',
        },
        {
          op: 'webhooks_create',
          anchor: 'create-a-webhook',
          title: 'Create a webhook',
          text: [
            'Makes a webhook and returns its signing secret once. Store the secret right away, because nothing can show it again.',
            'A retry with the same `Idempotency-Key` makes no second webhook. It answers `409 IDEMPOTENCY_IN_PROGRESS`, with the id of the first one in `details.primaryRef`. If you lost that secret, give the webhook a new one.',
          ],
          notes: {
            ...webhookNotes,
            'Idempotency-Key': 'A key of your own for this request. A retry with the same key makes no second webhook. It answers `409`, because the secret is shown only once.',
          },
          request: {
            headers: { 'Idempotency-Key': IDEMPOTENCY_KEY },
            body: { url: WEBHOOK.url, name: WEBHOOK.name, types: WEBHOOK.types, minStrength: WEBHOOK.minStrength },
          },
          answer: { status: 201, headers: { ETag: '"1"' }, body: { webhook: NEW_WEBHOOK, secret: WEBHOOK_SECRET } },
          returns: [
            ['webhook', 'The webhook record.'],
            ['secret', 'The signing secret. It starts with `whsec_`.'],
          ],
          errors: [
            ['422 `QUOTA_EXCEEDED`', 'The workspace has 10 webhooks already.'],
            ['429 `RATE_LIMITED`', 'You gave 20 new addresses today, which is the limit for one day.'],
          ],
        },
        {
          op: 'webhooks_get',
          anchor: 'get-a-webhook',
          title: 'Get a webhook',
          text: ['Returns one webhook, without its secret.'],
          request: { path: { id: ID.webhook } },
          answer: { headers: { ETag: '"1"' }, body: WEBHOOK },
          returnsNote: 'The answer is the [webhook record](#webhook-record).',
        },
        {
          op: 'webhooks_update',
          anchor: 'update-a-webhook',
          title: 'Update a webhook',
          text: ['Changes the settings you send. A webhook that was paused or switched off starts with what is new from the moment you set it to `active`.'],
          notes: {
            ...webhookNotes,
            name: 'A name for the webhook. `null` clears it.',
            status: '`paused` stops the webhook, and `active` starts it again.',
          },
          request: { path: { id: ID.webhook }, headers: { 'If-Match': '"1"' }, body: { status: 'paused' } },
          answer: {
            headers: { ETag: '"2"' },
            body: { ...WEBHOOK, status: 'paused', updatedAt: '2026-12-22T09:30:00.412Z', version: 2 },
          },
          returnsNote: 'The answer is the [webhook record](#webhook-record) after the change.',
        },
        {
          op: 'webhooks_delete',
          anchor: 'delete-a-webhook',
          title: 'Delete a webhook',
          text: ['Removes a webhook with its address and its secret. Deleting is permanent.'],
          request: { path: { id: ID.webhook } },
          answer: { status: 204 },
        },
        {
          op: 'webhooks_rotate_secret',
          anchor: 'rotate-a-webhook-secret',
          title: 'Make a new secret',
          text: ['Gives a webhook a new signing secret and returns it once. For 24 hours each request is signed with the old one as well, so you can swap it without losing a signal.'],
          notes: { 'Idempotency-Key': 'A key of your own for this request. A retry with the same key makes no second secret. It answers `409`, because the secret is shown only once.' },
          request: { path: { id: ID.webhook } },
          answer: {
            headers: { ETag: '"2"' },
            body: { webhook: { ...WEBHOOK, updatedAt: '2026-12-22T09:30:00.412Z', version: 2 }, secret: WEBHOOK_SECRET },
          },
          returns: [
            ['webhook', 'The webhook record.'],
            ['secret', 'The new signing secret.'],
          ],
        },
        {
          op: 'webhooks_test',
          anchor: 'test-a-webhook',
          title: 'Test a webhook',
          text: ['Sends a signed `webhook.test` request right away and says how your server answered. It works for a paused webhook too, and you can send 10 a minute.'],
          request: { path: { id: ID.webhook } },
          answer: { body: { result: 200, ms: 184 } },
          returns: [
            ['result', 'The HTTP status, or `timeout`, `connection`, `tls` or `blocked_address`.'],
            ['ms', 'How long your server took, in milliseconds.'],
          ],
        },
      ],
    },
    {
      id: 'alerts',
      title: 'Email alerts',
      lead: 'Signal alerts by email are off until you switch them on. They go only to the address that signs in to the workspace, and they start with the signals that are new from then on.',
      text: ['Your agent can change the same settings with the [`save_alerts`](/tools/#save_alerts) tool.'],
      tables: [
        {
          anchor: 'alert-settings',
          title: 'The alert settings',
          columns: ['Field', 'Type', 'What it holds'],
          rows: [
            ['`email`', 'string', '`off`, `instant` or `daily`. With `instant` you get at most one email an hour and 5 a day. `daily` sends one at 12:00 UTC.'],
            ['`types`', 'array', 'The types of signals you get. An empty list means all of them.'],
            ['`minStrength`', 'integer', 'You get signals at least this strong, from 1 to 5.'],
            ['`lastMailAt`', 'string', 'When the last alert was sent.'],
          ],
        },
      ],
      endpoints: [
        {
          op: 'alerts_get',
          anchor: 'get-alert-settings',
          title: 'Get the alert settings',
          text: ['Returns when you get signals by email, and which ones.'],
          request: {},
          answer: { body: ALERTS },
          returnsNote: 'The answer is [the alert settings](#alert-settings).',
        },
        {
          op: 'alerts_save',
          anchor: 'change-alert-settings',
          title: 'Change the alert settings',
          tools: ['save_alerts'],
          text: ['Changes the settings you send and leaves the others as they are.'],
          notes: {
            email: 'When to email you. `instant` sends an alert soon after a signal is found, and `daily` once a day. `off` stops the alerts.',
            types: 'Only signals of these types. The default, and an empty list, is all of them.',
            minStrength: 'Only signals at least this strong, from 1 to 5. The default is 3.',
          },
          request: { body: { email: 'daily', minStrength: 3 } },
          answer: { body: ALERTS },
          returnsNote: 'The answer is [the alert settings](#alert-settings) after the change.',
          errors: [['422 `INVALID_STATE`', 'Nobody signs in to this workspace, so there is no address to write to.']],
        },
      ],
    },
  ],
};
