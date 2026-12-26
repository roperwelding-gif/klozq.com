# klozq-site

The marketing site for **klozq**, GTM sales software for AI agents: an API and an MCP server that work next to any CRM. It has no CRM of its own and keeps no leads: the customer's agent puts them in theirs. Claude and ChatGPT connect over MCP; any other agent connects over MCP or REST. klozq is a hosted service that runs on AWS: customers connect Claude and ChatGPT by signing in, and other agents with an API key, and they install nothing. The site explains the product and sends people to the app, where anybody can make an account.

The site is static (Astro): no server, and only small scripts of its own (menus, copy buttons, the question about cookies, the offer for new accounts, the button that pauses the band of tools, the demo on the home page, the motion of the landing page for ads). Google Analytics runs only for visitors who accept it. It deploys to Render as a static site from `render.yaml`.

**Status:** all 72 pages are written (68 indexed pages, `/sign-in/`, `/create-account/`, `/find-leads/` and `/404`) and the strict build that Render runs passes. klozq itself is in open beta: anybody can make an account in the app and buy credits there. The site describes every tool, monitor and alert as finished. The owner chose that on 2026-12-24, while the last of them were being built. How a page says that a part is missing: [Keeping the status notes true](#keeping-the-status-notes-true).

- **Deploying, domains, search engines:** [DEPLOY.md](DEPLOY.md), step by step, no web experience needed
- **Building and editing pages:** [COMPONENTS.md](COMPONENTS.md)

## Stack

- **Framework:** [Astro](https://astro.build) 4, static output (`build.format: 'directory'`, `trailingSlash: 'always'`)
- **Styling:** Tailwind CSS 3 for layout utilities, plus design tokens and shared component classes in `src/styles/global.css`
- **Language:** TypeScript, strict (`npm run check`)
- **Fonts:** self-hosted with Fontsource, latin subset only: Space Grotesk 700 (headings) and JetBrains Mono 400 (code). Body text uses the system font stack. TTF copies in `src/fonts/` (OFL-1.1, licences alongside) are only for the share-card renderer.
- **Share cards:** rendered at build time with `@resvg/resvg-wasm`
- **Hosting:** Render static site (`render.yaml`), Node 22
- **JavaScript on the page:** `src/scripts/nav.ts` (menus), `src/scripts/consent.ts` (the question about cookies), `src/scripts/copy-code.ts` (copy buttons), `src/scripts/offer.ts` (the offer for new accounts, on the home page and the landing page for ads), `src/scripts/motion.ts` (the button "Pause motion", on the two pages that show the band of tools), `src/scripts/demo.ts` (the demo on the home page) and, on the landing page for ads only, `src/scripts/landing.ts` (what moves there). The pages work without them, and only the demo needs its script.

`npm audit` reports advisories for Astro 4 and its build tools (Vite, esbuild, sharp, zod). By their titles they concern server features, untrusted input in templates, image processing and the development server. This site is static files built from its own content, so visitors never reach that code. Still, plan the move to a current Astro version (a breaking upgrade), and keep the development server on your own machine, which is its default.

## Local development

Requires Node 22 (`.nvmrc`).

```bash
npm install              # once (Render runs npm ci)
npm run dev              # http://localhost:4321, live reload
npm run build            # static build into ./dist, then the postbuild checks
npm run preview          # serve ./dist at http://localhost:4321
npm run check            # astro check: types and templates, expect 0 errors
STRICT=1 npm run build   # what Render runs: warnings become failures
```

Other scripts:

```bash
npm run icons            # regenerate the favicons and logo.png from src/lib/mark.mjs
npm run indexnow         # after a deploy: tell IndexNow engines the sitemap changed
npm run api:sync         # refresh the OpenAPI file behind the API reference (see "The API reference")
```

`npm run dev` does not run the postbuild checks. Run `npm run build` before you call a page done.

## Repo layout

```
klozq-site/
├── astro.config.mjs        # site URL, URL policy, sitemap, seo-manifest hook
├── site.config.mjs         # SITE_URL and isStrictBuild(), shared by config, scripts and src
├── render.yaml             # Render Blueprint: build, env vars, security and cache headers
├── tailwind.config.mjs     # colors, fonts and widths (mirrors the CSS tokens)
├── CLAUDE.md               # notes that Claude Code reads at the start of every session
├── COMPONENTS.md           # component reference and the page workflow
├── DEPLOY.md               # how to put the site online, for the owner
├── public/                 # favicons, logo.png, IndexNow key file
├── scripts/
│   ├── check-seo.mjs       # postbuild guard (see "SEO plumbing")
│   ├── normalize-sitemap.mjs
│   ├── indexnow.mjs
│   └── sync-openapi.mjs    # npm run api:sync
├── tools/
│   ├── make-icons.mjs      # npm run icons
│   └── screenshots/        # local screenshots, never committed
└── src/
    ├── components/         # shared building blocks, plus one folder per page group
    ├── layouts/            # BaseLayout (every page), PostLayout (blog posts), ApiLayout (a page of endpoints), LandingLayout (the landing page for ads)
    ├── data/
    │   ├── site.ts         # SITE: name, tagline, trademark line. ACCESS: the words for making an account. LEGAL and FOUNDER: who runs the site
    │   ├── status.ts       # what the product cannot do yet
    │   ├── study.ts        # the counts of the study of 30 websites, for its post and the home page
    │   ├── demo.ts         # the demo on the home page: its sample profiles, its example and the shape of an answer
    │   ├── nav.ts          # every route: label, group, parent hub, menus, footer
    │   ├── seo/            # per-route SEO entries, split by group, + KEYWORDS.md
    │   ├── tools.ts        # the 31 MCP tools, 17 prompts, scopes and hints
    │   ├── api/            # the API reference: the product's OpenAPI file, plus the texts and examples per endpoint
    │   ├── posts.ts        # blog post metadata
    │   ├── llms.ts         # narrative blocks for /llms.txt
    │   └── crawlers.ts     # the crawlers that /robots.txt welcomes by name
    ├── lib/                # schema.ts (JSON-LD), og.ts (share cards), app.ts and demo.ts (addresses of the product), api-catalog.ts, demo-words.ts (what the card of the demo says), founder-picture.ts, security-txt.ts, auth-md.ts, icons.ts, mark.mjs, text.ts, types.ts
    ├── pages/              # one .astro per route, plus llms.txt, robots.txt, security.txt, auth.md, the API catalog, site.webmanifest and og/ endpoints
    ├── scripts/            # the client scripts listed above
    ├── fonts/              # TTFs for the share-card renderer
    └── styles/             # global.css (tokens, tones, base styles, component classes) and landing.css (the landing page for ads only)
```

## Environment variables

Astro bakes `PUBLIC_*` values into the HTML at build time, so a change needs a rebuild and redeploy. Copy `.env.example` to `.env` for local values.

| Variable | Used for | Default |
|---|---|---|
| `SITE_URL` | Public origin for canonicals, the sitemap, share-card URLs, `robots.txt` and `llms.txt`. Read from the process environment by `site.config.mjs` (not from `.env`). `render.yaml` sets it to `https://klozq.com`. To build for another address: `SITE_URL=https://example.com npm run build`. | `https://klozq.com` (on Render without `SITE_URL`: the onrender.com address) |
| `PUBLIC_APP_URL` | Address of the app, without a slash at the end. Every "Sign in" button and the links to the page for a new account use it (`src/lib/app.ts`). Set in `render.yaml`. | `https://app.klozq.com` |
| `PUBLIC_DEMO_URL` | Address of the product's API, without a path. It answers the demo on the home page and switches it on (`src/lib/demo.ts`). Set in `render.yaml`. Read [The demo on the home page](#the-demo-on-the-home-page) before changing it. | Empty: no demo, and `/privacy/` and `/security/` don't mention one. Anything else than an address stops the build |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console ownership meta tag | Empty: no tag |
| `PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools ownership meta tag | Empty: no tag |
| `PUBLIC_GTM_ID` | Google Tag Manager container id (`GTM-XXXXXXX`), loaded only after a visitor accepts cookies. Set in `render.yaml`. Read "Analytics" before changing it. | Empty: no question about cookies and nothing from Google. Anything else than a container id stops the build |
| `NODE_VERSION` | Node major version on Render | `22` (in `render.yaml`) |
| `STRICT`, `CI`, `RENDER` | `STRICT=1`, `CI=true` or `RENDER=true` (Render sets it) make the build strict | Not strict locally |

### Strict builds

`isStrictBuild()` in `site.config.mjs` is true when `RENDER=true`, `CI=true` or `STRICT=1`. In a strict build:

- `validateSEO()` (in `src/data/seo/index.ts`) throws instead of warning: missing entries, title and description lengths, duplicates, keyword rules.
- `scripts/check-seo.mjs` treats its warnings as failures: en or em dashes in copy, and a sitemap URL without a `lastmod`.

A strict build passes today. If one fails on Render, the last good version of the site stays online and the build log names the page and the problem. Run `STRICT=1 npm run build` before you push to see it first.

## The brand constant

The product name lives in one place: `SITE.name` in `src/data/site.ts` (`SITE.slug` for machine identifiers such as the MCP server name and the `KLOZQ_API_KEY` example). Components, SEO entries, share cards, the web manifest, `llms.txt` and the logo wordmark all read it. The name appears literally only in `site.ts`, `render.yaml` (service name), `package.json`, the fallback URL in `site.config.mjs`, comments and documentation. Write `${SITE.name}` in new code and copy, never the literal.

The mark (a white lightning bolt) is defined once in `src/lib/mark.mjs`. It stands alone on dark backgrounds, and sits on the violet tile in the favicon, app icon and `logo.png`, which can land on white. It is used by `Mark.astro`, the share cards and `tools/make-icons.mjs`. Change it there, then run `npm run icons`.

## Keeping the status notes true

The site describes the whole design of klozq and says which parts are not finished. Both lists in `status.ts` are empty now, so no page says that a part is missing. When a tool or a kind of monitor ships in the product:

1. Take it off `PENDING_TOOLS` or `PENDING_MONITORS` in `src/data/status.ts`. The "Not ready yet" marks in the tool reference, the sentences on the pages that come from `stillBeingFinished()` and `monitorStatus()`, and the status line in `/llms.txt` follow by themselves.
2. Run `grep -rn "STATUS" src`. Every sentence that describes the state in its own words has a comment starting with `STATUS`. Change the ones that are out of date.
3. Give the changed pages a new `updated` date in `src/data/seo/`. A blog post has the date a second time, as `updated` in `src/data/posts.ts`: give both the same day, or the build fails.

Check a claim against the product's code, not only its documents, before you put it on a page.

## The API reference

`/api/` and the eight pages under it describe the REST API of klozq: every endpoint with its fields, an example request, an example answer and its errors. The footer links to it from the column "Developers" (`FOOTER_COLUMNS` in `src/data/nav.ts`). The header does not. To add it there, put `'/api/'` in `TOP_LINKS` or in a column of `MENUS` in the same file, and look at the header at 1024 pixels wide afterwards.

| Page | What it holds | Where its content lives |
|---|---|---|
| `/api/` | The start: the two things you need from the app, a first request, and every endpoint by page | `src/pages/api/index.astro` |
| `/api/requests/` | What all calls share: the key, JSON, ids and times, lists with cursors, safe retries, versions | `src/pages/api/requests.astro` |
| `/api/errors/` | The error answer, every code, why a page is refused, the limits and what to retry | `src/pages/api/errors.astro` |
| `/api/companies/`, `scraping/`, `enrichment/`, `people/`, `monitoring/`, `account/` | The endpoints, one block each | `src/data/api/<page>.ts`, rendered by `src/layouts/ApiLayout.astro` |

**Two sources, joined at build time.** `src/data/api/openapi.json` is a copy of the product's own OpenAPI document (`docs/openapi.json` in the GTM-API repository). Methods, paths, scopes, field names, types, limits and allowed values are read from it (`src/data/api/spec.ts`) and never typed by hand. The texts, the examples and the notes on the answers are written by hand, per page, in `src/data/api/<page>.ts`. `src/data/api/reference.ts` joins the two and stops the build when they disagree:

- an endpoint of the document has no text, or a text names an endpoint that is gone
- a note names a field that the endpoint does not have, or a field has no description at all
- an example request does not fit the document: an unknown field, a wrong type, a value outside the limits, a missing required field
- a text has a dash, the word "tenant", a claim that something is free, or the name of a data provider
- the number of endpoints differs from the one in the title of `/api/` (`src/data/seo/api.ts`)

The example answers are checked by hand, not by the build: the document describes most answers only loosely. They follow the product's code and recorded answers, with invented names on `.example` domains (`src/data/api/samples.ts`).

**When the product's API changes:**

1. In the product's repository, run `npm run openapi`.
2. Here, run `npm run api:sync`. It reads `../gtm-api/docs/openapi.json`, or the checkout or file you name (`npm run api:sync -- <path>`), and prints which endpoints came and went. `npm run api:sync -- --check` only says whether the copy is current.
3. Run `npm run build`. It names every text and example that no longer fits. A new endpoint needs an entry in the `endpoints` of a section in `src/data/api/<page>.ts`: `op` is its `operationId`, `anchor` its id on the page.
4. Give the changed pages a new `updated` date in `src/data/seo/api.ts`.

Three things the document gets wrong today, which the reference corrects. Making an API key answers `201` and so does saving a new monitor, where the document says `200` (`answer.status` in the page's data). Following a crawl answers with the crawl and its `pages`, where the document says a page of a list (`NOT_A_LIST` in `reference.ts`). Fix them in the product, then take the corrections out.

The reference never prints the address of the service. Only the API catalog does, because it is for software (`src/lib/api-catalog.ts`). The examples read it from `$KLOZQ_API_URL`, which is the API address from the app, under Connect. Tools that are not ready carry the same "Not ready yet" mark as in the tool reference, from `src/data/status.ts`.

## URL policy

- Every page is a folder with an `index.html` (`build.format: 'directory'`) and is served and linked **with a trailing slash**: `/features/lead-sourcing/`. Static hosts, Render included, serve a folder's `index.html` for that URL, so this form needs no rewrites.
- Internal links are root-relative and end with `/` (`/how-it-works/`), or with a fragment after the slash (`/tools/#scrape_page`). Never link `.html` files or relative paths. `check-seo` fails the build otherwise.
- Canonical URL = `SITE_URL` + route; the home page is `SITE_URL/`.
- `/404` is built to `dist/404.html`, carries `noindex` and has no canonical. `/sign-in/`, `/create-account/` and `/find-leads/` (the landing page for ads) carry `noindex`, and stay out of the sitemap and `/llms.txt`.
- A new route needs three things in the same change: an entry in `src/data/nav.ts`, an SEO entry in the right `src/data/seo/<group>.ts`, and the `.astro` file. The build fails if they disagree.
- Never rename or remove a published URL without a redirect in `render.yaml` (`routes:`). `/beta/` and `/thanks/` went that way when the waitlist closed.

## SEO plumbing

Everything a crawler, an AI agent or a link-preview scraper reads is generated from `src/data/seo/` and `src/data/nav.ts`, then checked after every build.

| Surface | Where it comes from | Notes |
|---|---|---|
| `<title>`, meta description, canonical, Open Graph and Twitter tags | `src/components/SEO.astro`, via `BaseLayout`, reading `getSEO(route)` | Entries are split by group (`seo/core.ts`, `security.ts`, `features.ts`, `integrations.ts` incl. `/tools/`, `api.ts`, `use-cases.ts`, `blog.ts`, `company.ts`) and merged in `seo/index.ts`. Titles get the ` · klozq` suffix (from `SITE.name`) unless the title already names the product. Indexable pages allow large image previews (`max-image-preview:large`). No `twitter:site` while `SITE.twitter` is null. |
| SEO rules | `validateSEO()` in `src/data/seo/index.ts`, run at build | Full title 50 to 60 characters, description 140 to 155, unique titles, descriptions and primary keywords, keyword inside the title, share-card headline at most 60 characters, nav and SEO map in step, no dashes, claim lint. The lint lets one thing be called free: the credits of a new account, in the words of `FREE_CREDITS` in `src/data/site.ts`. Warns locally, throws in strict builds. |
| Keyword map | `src/data/seo/KEYWORDS.md` | One primary keyword per indexable page. The page's `<h1>` must contain it too (checked after build). |
| Share cards (`og:image`) | `src/lib/og.ts` + `src/pages/og/[slug].png.ts` | One 1200x630 PNG per route, rendered at build with the TTFs in `src/fonts/`. Eyebrow = `section`, headline = `og` from the SEO entry. The cards of the home page and of the landing page for ads also carry a drawing (`src/lib/layer-stack.ts`). Filenames carry a hash of the card, so new copy gives a new URL and link previews refresh on their own. |
| Structured data (JSON-LD) | `src/lib/schema.ts` | Organization and WebSite on every page (logo `public/logo.png`, no `sameAs` while `SITE.sameAs` is empty); BreadcrumbList on every indexable page except home (from `BaseLayout`); SoftwareApplication on home, with the four credit packs as its offers (`CREDIT_PACKS` in `src/data/site.ts`); CollectionPage on the hubs; TechArticle on how it works, get started, security, the tool reference, the integration guides, the pages of the API reference and the three use cases, with `datePublished` from the `published` date of the SEO entry; WebPage on the feature pages, the crawler's page and the legal pages, and AboutPage on about, with the founder as a Person next to it; FAQPage from `<FAQ schema>`; BlogPosting from `PostLayout`. So every indexable page has a node of its own. The Organization names its `founder`, and its `legalName` and `address` once `LEGAL` has them. The author of a post is the person in its `author` field (`src/data/posts.ts`), and the Organization without one. A person is one node. With a `path` its `@id` and `url` are the place on this site that says who they are (`/about/#founder`), and a `url` elsewhere joins `sameAs`. Without a `path`, that `url` is the link to the person's profile. The bio is its `description`, and on `/about/` the founder's picture is its `image`. Each is left out when it is not set. Every other page names the Organization. The image is the page's share card. Only true statements: no ratings or reviews, and no price that the page itself does not state. |
| Breadcrumbs | `crumbsFor()` in `src/data/nav.ts`, rendered by `BaseLayout` | Visible trail plus BreadcrumbList on every page except home. |
| `/sitemap.xml` | `@astrojs/sitemap` in `astro.config.mjs`, folded into one file by `scripts/normalize-sitemap.mjs` | `lastmod` from each entry's `updated` date, written as a plain day such as `2026-12-23` (bump it only for real content changes). A blog post shows its own `updated` date from `src/data/posts.ts`, which has to be the same day. `noindex` routes are left out. |
| `/llms.txt` | `src/pages/llms.txt.ts` from the SEO entries (`linkText`, `llms`), the nav groups and `src/data/llms.ts` | llmstxt.org shape, v2.1. The last section, "Files for crawlers and scanners", was "Optional" until v2.1 dropped that name. Every page points to the file with `<link rel="describedby" href="/llms.txt">` from `SEO.astro`. The build fails if a page has no SEO entry or an entry has no page. Its paragraph "Crawlers and agents" (`crawlers` in `src/data/llms.ts`) says what `/robots.txt` does, so change the two together. |
| `/robots.txt` | `src/pages/robots.txt.ts`, with the names from `src/data/crawlers.ts` | Nobody is kept out. The first group lets every crawler read every page. The crawlers on the list are welcomed by name as well, each with the same `Allow: /`: search engines, AI search and assistants, AI training, archives, ad checks, link previews, SEO tools and company data. There is no `Disallow` and no `Crawl-delay`. The header of `crawlers.ts` says which names belong on the list, and the header of `robots.txt.ts` which shape the file keeps and why. To keep a path out of crawlers one day, give every group the same rule and change the check in `scripts/check-seo.mjs` with it. Then correct the sentences that say every page is open: `HEADER` in `src/pages/robots.txt.ts`, `crawlers` in `src/data/llms.ts`, the line for robots.txt at the end of `src/pages/llms.txt.ts`, and step 8 of `DEPLOY.md`. The `Sitemap:` line is the last line and follows `SITE_URL`. There is deliberately no `public/robots.txt`. |
| `/.well-known/security.txt` and `/security.txt` | `src/lib/security-txt.ts`, served by the two endpoints in `src/pages/` | Where to report a security issue (RFC 9116): `LEGAL.email`, and a link to "Report a security issue" on `/security/`. `Expires` is a year less a day after the build, so every deploy renews it. Deploy at least once a year. |
| `/.well-known/api-catalog` | `src/lib/api-catalog.ts` | The APIs of the product for software (RFC 9727): the REST API and the MCP server, each with its address, its OpenAPI file, its pages here and the health check. The paths at the product come from the copy of its OpenAPI document. The file has no extension, so `render.yaml` sets its `Content-Type`. |
| `/auth.md` | `src/lib/auth-md.ts`, served by `src/pages/auth.md.ts` | How an AI agent gets access: a person signs in, or gives it an API key. The format is a convention that scanners such as isitagentready.com look for (auth-md.com). It says that an agent can't register itself, because the product has no endpoint for that. `render.yaml` sets its type to `text/markdown`. Change it when the product changes who can sign in, how a key is made, a scope or an error. |
| `/site.webmanifest` and icons | `src/pages/site.webmanifest.ts` (from `SITE`), `tools/make-icons.mjs` | `favicon.svg`, `favicon.ico`, `favicon-48.png`, `apple-touch-icon.png`, `logo.png` in `public/`. |
| Verification tags | `PUBLIC_GOOGLE_SITE_VERIFICATION`, `PUBLIC_BING_SITE_VERIFICATION` | Rendered only when set. |
| Build guard | `scripts/check-seo.mjs` (postbuild), reading `.astro/seo-manifest.json` written by `astro.config.mjs` | Fails on: sitemap problems; a page without exactly one `<title>` and one `<h1>`, or whose title, description or keyword differ from the SEO map; canonical or `og:url` not equal to the sitemap URL; a missing or wrong-size share card; JSON-LD that does not parse, claims ratings or reviews, offers a price that the page does not state, or gives a `dateModified` that differs from the page's date in the sitemap; an indexed page without the Organization, the WebSite or a JSON-LD node of its own; missing breadcrumbs; heading levels that skip; any inline executable script or `on*=` handler; any script, stylesheet, font or image from another origin, also inside CSS; images without `alt`, `width` and `height`; internal links without a target or without the trailing slash; fragment links to missing ids; a demo that the Content-Security-Policy in `render.yaml` would block; strings from the template this site was adapted from (an author's full name and profile address in `BYLINES` are allowed); `llms.txt`, `security.txt` and `auth.md` drift; an API catalog that is incomplete, links to a page that was not built, or has no `Content-Type` in `render.yaml`; a `Link` header of the home page without one of its four relations, or with a link to a file that was not built; a `robots.txt` that keeps a crawler out, gives one group a rule of its own, or leaves the shape described in `src/pages/robots.txt.ts`. Warns (fails when strict) on dashes and on a sitemap URL without a `lastmod`. Advisory only: word counts, risky claims, and a privacy policy that names nobody while `LEGAL` is empty. |
| IndexNow | `npm run indexnow` after a deploy (`scripts/indexnow.mjs`, key file in `public/`) | Tells Bing, Yandex, Naver, Seznam and Yep that the sitemap changed. Google reads the sitemap instead. |

## The app

People make an account, sign in, let Claude connect, make their API keys, buy credits and see their usage in an app at `app.klozq.com`. It is part of the product's code (the GTM-API repository), not of this site. `src/lib/app.ts` has its address, and `PUBLIC_APP_URL` in `render.yaml` can name another one.

**Anybody can make an account**, without an invitation. The app's sign-in page starts one for an address it does not know, so the site has one call to action, the button "Sign in" (`SignInButton.astro`): in the header, in the heroes, in the closing band and in the footer of the pages without one. There is no "Sign up" next to it. The landing page for ads has a button of its own: see [The landing page for ads](#the-landing-page-for-ads). So does [the offer for new accounts](#the-offer-for-new-accounts) on the home page and on that landing page. Running text links to the app's page for a new account (`CREATE_ACCOUNT` in `src/lib/app.ts`). The words for all of this are `ACCESS` in `src/data/site.ts`. `/sign-in/` and `/create-account/` have no content of their own: `src/layouts/ForwardLayout.astro` sends the visitor on to the same page of the app, because Render applies no redirect rule to a path that has a file. Signing in stays on the app's own address, where its cookie is safe.

**What the pages say has to follow the app**: the privacy policy (what an account keeps, also before it is finished, the connected apps, the sign-in cookie, the emails through Resend), the terms (their parts "Your account" and "Your responsibilities"), `/security/` (the rows about accounts, "Connected apps" and "Signing in to the app"), the answers "How do I make an account?" and "I can't sign in" on `/faq/`, and the steps that send people to the app's pages **API keys**, **Credits** and **Connect** (`/get-started/` and the guides under `/integrations/`). The app invites nobody while `/privacy/` does not contain its address.

**Claude and ChatGPT connect by signing in.** The person signs in to klozq and presses **Allow**, and needs no API key. Only the apps in `src/modules/connections/apps.ts` of the product's code can do that: Claude (claude.ai and Claude Desktop), Claude Code and ChatGPT. Every other agent sends an API key. What a connected app can do and how it ends stands on `/integrations/`, under "Connected apps", and how it works inside on `/security/`. When another app joins the list, search `src` for "signing in", "you sign in", "Claude and Claude Code", "Claude Code and ChatGPT" and "Claude or ChatGPT". These say which apps can: the home page, the FAQ, `/get-started/`, `/how-it-works/`, `/integrations/`, `/use-cases/`, `/tools/`, `/security/`, the terms, `/api/account/`, the post `mcp-for-sales-teams`, the landing page for ads, the footer and `src/data/llms.ts`. The guides print the MCP address, which is the same for every customer (`MCP_URL` in `src/lib/app.ts`).

**The product decides who can make an account, not this site**: its settings `signUpMailsPerDay` and `paymentProvider`, per stage. If accounts go back to invitations, change in one push: `ACCESS`, `SITE.status` and `SITE.stage` in `src/data/site.ts`, the label of `SignInButton` and of `landing/StartButton`, and every sentence that says that anybody can make an account. Search `src` for "Anybody", "anybody" and "invitation": the FAQ, `/get-started/`, the terms, the privacy policy, `/security/`, `src/data/llms.ts`, the landing page for ads and the SEO entries of `/sign-in/` and `/create-account/` say so. In that mode the app's sign-in page links to `/beta/` on this site ("Join the waitlist"), which `render.yaml` now sends to `/get-started/`, so that page has to say how people get in.

**Payments are on.** Credits are sold in the app, with Stripe as the seller. These follow the product: `/privacy/` (what an account keeps, what Stripe gets, the cookies of its checkout), the terms (their part "Buying credits", which no lawyer has read yet), `/security/` (the rows "Credits" and "A payment company"), and the answers about price on the home page, `/faq/`, `/get-started/` and the landing page for ads. The website names the packs (20, 50, 100 and 150 dollars), what a dollar buys (1,000 credits), what a new account starts with (1,000 free credits: see [The offer for new accounts](#the-offer-for-new-accounts)) and what costs no credits. Those are fixed in the product's code (`src/core/prices.ts` and DESIGN §19). The home page's JSON-LD lists the same packs as offers in US dollars, from `CREDIT_PACKS` in `src/data/site.ts`: change it together with those answers. It gives no price of a call: those follow the owner's settings, and the app lists them. No page names Stripe. The website says "a payment company", as it does for the other companies klozq works with.

## The demo on the home page

**The demo is off.** On 25 December 2026 the owner took it off the home page, so `PUBLIC_DEMO_URL` in `render.yaml` is `""`. Don't switch it on again without asking. The rest of this part describes the demo as it is when it is on.

Above "Tested on 30 company websites", a visitor enters the website of a company. The product reads it, looks the company up at its data providers and scores it against three sample profiles, without an account. The card next to the field shows the answer, and an invented company until there is one.

- **It is short on purpose.** On 24 December 2026 the owner took a longer version off the page, with two large cards below "What klozq does", because it distracted. This one is the design they chose after that: one heading, one field and one card. So don't add to it without asking.
- **The product answers, not this site.** The browser sends the website to `POST /v1/demo/company` of the API at `PUBLIC_DEMO_URL`. That route needs no key and answers only klozq.com. It counts the runs per visitor and per day and keeps nothing about the company. `docs/DESIGN.md` §20 in the GTM-API repository describes it, and its README ("The demo on the website") has the limits and what a run costs the owner.
- **There are two switches, and their order matters.** To switch the demo on, first deploy the product with `demoRunsPerDay` above 0, then set `PUBLIC_DEMO_URL` here. To switch it off, first set `PUBLIC_DEMO_URL` to `""` here, then switch it off in the product. The other way round, the page shows a form that answers "The demo isn't available right now."
- **What else follows the switch.** The part "The demo on the home page" on `/privacy/` and the lines about the demo on `/security/` are there only while `PUBLIC_DEMO_URL` is set. Give those two pages a new `updated` date when you switch it.
- **The browser has to be allowed to ask.** The address stands in `connect-src` of the Content-Security-Policy in `render.yaml`. `check-seo` stops the build when it is missing there. The second policy, in `src/scripts/consent.ts`, takes it from `PUBLIC_DEMO_URL`.
- **The sample profiles are named in both repositories**, with the same ids and words: `DEMO_PROFILES` in `src/data/demo.ts` here, and `src/modules/demo/profiles.ts` there. The page needs a score for every profile it shows. So a new one goes into the product first, and one that goes leaves this site first.
- **An answer is text from the web.** `src/scripts/demo.ts` writes it into the page as text and never as HTML, and only http and https addresses become links (`pagesOf()` in `src/lib/demo-words.ts`). Keep it that way.
- **The sentence on the card comes from the reasons in the answer.** The product words them for agents, such as `3 open jobs (target 5)`, and `src/lib/demo-words.ts` reads the numbers out of them. When their wording changes in the product (`src/modules/icp/score.ts` there), change it here too.
- **What is counted.** The product's logs say how many runs there were. Google Analytics gets the clicks on "Make an account" (`cta_click` with `demo`), and never what somebody enters.

To try it on your own computer, run the product there and point a build of this site to it. That product reads real websites and has no data providers, so most companies get too little data for a score:

```bash
# in the GTM-API repository
DEMO_RUNS_PER_DAY=100 DEMO_RUNS_PER_VISITOR=100 CORS_ALLOW_ORIGINS=http://localhost:4321 npm run dev
# here, in a second terminal
PUBLIC_DEMO_URL=http://localhost:3000 npm run build && npm run preview
```

## The landing page for ads

`/find-leads/` is where an ad sends people. It is one page with one thing to do, which is to make an account.

- **Nobody finds it without an ad.** It is `noindex`, no menu lists it and no page links to it. So it takes no search term from the home page.
- **It has no menu and no links to other pages.** The header jumps to parts of the page. Every button says "Create your account" and opens the app's page for a new account (`CREATE_ACCOUNT` in `src/lib/app.ts`). The footer keeps what an ad platform asks for: the contact address, `/privacy/`, `/terms/` and "Cookie settings".
- **It says nothing new.** Every claim already stands on another page, mostly in the same words. When the home page, `/faq/`, `/get-started/`, `/features/icp-scoring/`, `/integrations/crm/` or `/terms/` changes, read this page again.
- **It moves.** Parts come in as they scroll into view, the example in the hero plays once, and a few things keep moving until the visitor presses "Pause motion". A visitor who asked their system for less motion gets a still page. So does a browser without JavaScript. The home page shows one of these parts too: the band of tool names under its hero, with the same button and the same rules. The light in the offer's bar swells for a few seconds when either page opens. Nothing else on the site moves.
- **It shows the offer for new accounts**, in the same bar and pop-up as the home page: see [The offer for new accounts](#the-offer-for-new-accounts).
- **It counts the clicks on its buttons**, for visitors who accepted cookies: see [Analytics](#analytics).

The files: `src/pages/find-leads.astro` (the text), `src/layouts/LandingLayout.astro`, `src/components/landing/`, `src/styles/landing.css` and `src/scripts/landing.ts`. The styles and the script load on this page only. The band of tools is the exception: `landing/ToolMarquee.astro` brings its styles and `src/scripts/motion.ts` along, because the home page shows it too. [COMPONENTS.md](COMPONENTS.md#the-landing-page-for-ads) has the rules, and says how to make a second page for another ad. DEPLOY.md, step 13, is the owner's side of it.

The page has no tag of an ad platform, so Google Ads, Meta and LinkedIn cannot count the accounts that an ad led to. [Analytics](#analytics) says what such a tag needs first.

## The offer for new accounts

A new account starts with 1,000 free credits during the open beta. The home page and the landing page for ads say so in a bar above the header (`OfferBar.astro`) and in a pop-up (`OfferPopup.astro`), and the home page also in its closing band (`CTABand.astro` with `offer`). All of them lead to the app's page for a new account. The link preview of the landing page names the offer too, and its share card shows the stack of plates from the pop-up. `OFFER` in `src/data/site.ts` has the number, and `null` there takes them all away.

- **The app gives the credits, not this site.** The number has to be the one that the product gives: `WELCOME_CREDITS` in `src/core/prices.ts` of the GTM-API repository, live since 24 December 2026. Other pages say it in their own words, and `OFFER` does not change those: `ACCESS` in `src/data/site.ts`, `/terms/` ("Your account"), `/get-started/`, `/find-leads/`, the answers about price on the home page and `/faq/`, and `src/data/llms.ts`. When the number changes or the offer ends, search `src` for "free credits" and "free ones".
- **It is the one thing the site calls free.** For anything else that word stays out.
- **The pop-up opens 3 seconds after the page, once per visitor.** The owner chose that on 25 December 2026. Before, it came on every visit. The two pages count together: somebody who saw it on one doesn't see it on the other, and a bar closed on one is closed on both. It waits for nothing: no scrolling, and no answer about cookies. The browser remembers that it was shown, with no end date, so somebody who clears their browser data or uses another browser sees it again. A browser that blocks storage never shows it. The bar stays closed for a month. `src/scripts/offer.ts` has both. Google advises against large pop-ups ([its page about them](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials)), so look here first when the home page drops in search.
- **The form in the pop-up sends nothing.** It takes the address to the app behind a `#`, as the app's own invitations do, so no server and no log sees it.
- `/privacy/#cookies` says what the browser remembers, so it changes in the same commit.

## The old waitlist

Until anybody could make an account, a waitlist form on `/beta/` and in the closing band sent email addresses to [Web3Forms](https://web3forms.com), which mailed them to `hello@klozq.com`. The form, its script, `/beta/` and `/thanks/` are gone, and `render.yaml` sends those two addresses to `/get-started/`.

The addresses that people left are still in that inbox and at Web3Forms. `/privacy/` makes promises about them, in "The beta waitlist", "Who handles it" and "How long we keep it": we write to them only about the beta, we take an address off on request, and we ask Web3Forms to delete its copy. Keep those parts until the list and the copy at Web3Forms are deleted (DEPLOY.md, step 7). Then take them out in one commit, with the mention in the SEO entry of `/privacy/` (`src/data/seo/company.ts`).

**Still to do:** fill in the rest of `LEGAL` in `src/data/site.ts` (`email` is set: the footer, several pages, `llms.txt` and the search data show it): the legal name and address of whoever runs the site, the legal basis for what the website and the app keep, and whose law applies to the terms. `/privacy/` and `/terms/` show each field once it is set. Until then they leave it out, and every build prints a reminder. Strangers now make accounts and accept the terms, so this is due. No lawyer has read what `/terms/` and `/privacy/` say since sign-up opened to everybody. Only the owner can supply these, so never fill in a guess.

**Also for the owner:** `FOUNDER` in the same file. The name and the role are set, and they show on `/about/`, in the bylines, on `/faq/` and the home page. The `bio` is set too, and shows on `/about/` and at the end of the founder's posts. On `/about/` it runs on from the sentence that names the founder, as one paragraph: the owner wants it that way. It holds what the owner has said and no more: sales, the tools, GTM engineering, and why he built the product. Years, employers, job titles and the names of the tools go in once the owner gives them. Still empty is `sameAs` (the founder's own public profiles). `SITE.sameAs` takes the product's profiles. `/about/` links each profile once it is set, and the search data lists it. Add only profiles that exist, and add each address to `BYLINES` in `scripts/check-seo.mjs` too: the build guard stops on the founder's first name unless the full name or a listed address holds it.

**The founder's picture** is a file and not a field: `src/assets/founder.jpg`, an illustrated portrait that the owner supplied. `/about/` shows it in the round frame next to "Who runs klozq", and the founder's JSON-LD names it. To change it, replace the file with another picture from the owner (`.jpeg`, `.png`, `.webp` and `.avif` work too). The frame is a circle, so make it a square with the head in the middle. Never put a stand-in there: without the file the frame shows the founder's initials. The alt text starts with what the picture is (`FOUNDER_PICTURE_KIND`, now "Illustrated portrait"), so change that when a photograph takes its place. Astro makes the versions that the site serves (a small WebP for the page and a JPEG for the search data), and the original stays out of `dist/`, with the place and the camera that a phone writes into a photo. Those stay in the file in this repository, which is public, so take them out before you commit it. Keep the name `founder`: the build guard stops on the first name in a file name too. `src/lib/founder-picture.ts` and `src/components/company/Portrait.astro` have the details.

## Before the first customer connects

klozq does not store the companies, people and emails it finds. It does keep ICP profiles, monitors, signals (90 days) and copies of the pages it read (30 days) in its own AWS account, and a page copy or a signal can name people. The site says who can reach that and that no agreement about it exists yet. Only the owner can supply what is missing, so never fill in a guess or promise a date:

- terms for the service, beyond the beta part of `/terms/`
- a data processing agreement, with the companies that handle the data (AWS, Brave Search while klozq's own search is switched on, Findymail for people, emails, phone numbers and company data, DataForSEO for lists and search traffic, Exa for revenue and funding, people by description, answers and research jobs, and Firecrawl for scraping, mapping, crawling and pages that need a browser; its activity logs keep the page content unless Zero Data Retention, part of its Enterprise plan, is on, and `/privacy/`, `/security/` and `src/data/llms.ts` say so)
- the AWS region
- what happens to the data when a customer leaves

When one of these exists, change the places that say it does not: the section "What the klozq service keeps" on `/privacy/`, the clauses of `/terms/`, and the answers "Where is my data, and who can see it?" and "Is everything ready today?" on `/faq/`. The comment at the top of each file names what to keep.

## Security headers

`render.yaml` sets a strict Content-Security-Policy (only this origin, plus the product's API for the demo and the addresses of Google Tag Manager, Google Analytics and Microsoft Clarity), HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY` and a `Permissions-Policy`. The API catalog gets a `Content-Type` and a `Link` header of its own. The site is built for that policy: no inline scripts (JSON-LD data blocks are not executed) and no third-party resources in the pages themselves. `vite.build.assetsInlineLimit` in `astro.config.mjs` puts small page stylesheets in the HTML, which the policy allows (`style-src 'unsafe-inline'`), and never scripts, fonts or images. `check-seo` fails the build if any of that regresses.

Render reads `render.yaml` only for services created from it as a Blueprint. If the service is created by hand, copy the headers into the dashboard (Settings, Headers) as well.

## Link header for agents

The home page answers with a `Link` header that names four files for machines, so an agent finds them without reading the page ([RFC 8288](https://www.rfc-editor.org/rfc/rfc8288), [RFC 9727, section 3](https://www.rfc-editor.org/rfc/rfc9727#section-3)):

| Relation | Leads to |
|---|---|
| `api-catalog` | `/.well-known/api-catalog`, the list of APIs |
| `service-desc` | `https://api.klozq.com/v1/openapi.json`, the OpenAPI file, which the product serves |
| `service-doc` | `/api/`, the API reference |
| `describedby` | `/llms.txt` |

It is one rule in `render.yaml`, for the path `/` only. `check-seo` fails the build when a relation is missing or when a link leads to a file of this site that was not built. It does not ask the API for the OpenAPI file: if that address ever changes, change it here too.

## Analytics

Google Tag Manager, container `GTM-P28LGKFV`, and only after the visitor says yes. It holds Google Analytics, which counts visits, and Microsoft Clarity, which records them. `PUBLIC_GTM_ID` in `render.yaml` switches it on. DEPLOY.md, step 12, says how the owner sets them up.

Google Analytics also made a container by itself, `GTM-TX46QNJT`, with only Google Analytics in it. The site used that one until 26 December 2026, which is why tags in the other one did nothing. Never load both: every visit would count twice.

How it works:

- `src/components/CookieConsent.astro` asks. `src/scripts/consent.ts` acts on the answer. Until "Accept", the page requests nothing from Google or Microsoft and sets no cookies.
- After a yes, the script sets Google's consent mode (statistics allowed; ad storage, ad user data and ad personalization denied), gives the start signal of Google's own install code (`gtag('js', new Date())`), and loads the container.
- Clarity gets a signal of its own: `clarity('consentv2', …)`, with analytics allowed and ads denied. It needs that. Outside Europe it starts as if ads were allowed, and it looks at Google's consent mode only when that changes.
- The answer is in `localStorage` (`klozq-analytics`), for six months. "Cookie settings" in the footer (`data-consent-open`) asks again.
- The answer carries the number of the question, `QUESTION` in `consent.ts`. Raise it when the question asks for more than before. A yes to an older question is then asked again, and a no stays a no.
- A script that has run cannot be unloaded. So after a no that follows a yes, `consent.ts` adds a second Content-Security-Policy to the page, and the browser refuses everything to Google and Microsoft from then on. The `_ga`, `_clck` and `_clsk` cookies are deleted, and the next page starts without either. The page is not loaded again. That second policy allows only the site's own address for scripts, and that and the product's API for connections (the demo): if the site ever uses another service in `render.yaml`, add it there as well.
- A browser that blocks storage counts as a no. Without JavaScript nothing is asked and nothing loads.
- The two buttons look the same on purpose: refusing has to be as easy as accepting.
- The landing page for ads reports a click on one of its "Create your account" buttons: the event `cta_click`, with `cta_place` (`header`, `hero`, `steps`, `price`, `closing` or `dock`). `track()` in `consent.ts` does that, called from `src/scripts/landing.ts`, and only after a yes. The offer reports its clicks the same way on both pages, with `bar` or `popup`, and with `closing` for the home page's closing band (`src/scripts/offer.ts`). So does the demo, with `demo`. Google Analytics gets the event once a tag in the container sends it: DEPLOY.md, step 13.

`/privacy/#cookies` describes all of this and what Google and Microsoft get, so it changes in the same commit. It names Microsoft and links its privacy statement, because the [terms of Clarity](https://clarity.microsoft.com/terms) (4.4) ask for that. They also let Microsoft use the data for its own ads, so the page says so. It is true as long as Tag Manager holds nothing but Google Analytics and Microsoft Clarity, and in Google Analytics:

- Google signals, links to Google Ads and the collection of user-provided data stay off
- in the account's data sharing settings, "Google products & services" stays off
- data retention is 2 or 14 months, the two settings a standard property has

And in Microsoft Clarity:

- it is not connected to Microsoft Advertising
- the site keeps blocking `c.clarity.ms` for images (`img-src` in `render.yaml`), the request that sets Microsoft's advertising cookie
- fields stay masked, which Clarity does in every masking mode

Another tag (Google Ads, Meta, LinkedIn) needs four changes in one go: the question, with a new `QUESTION` number, the consent settings and the cookies to delete in `consent.ts`, the privacy policy, and its addresses in the Content-Security-Policy in `render.yaml`, which blocks it until then. A conversion tag for the landing page for ads is such a tag. The container also holds a LinkedIn tag without a trigger, so it never runs. Give it one only together with those changes. Custom HTML tags and custom JavaScript variables stay blocked: they would need `'unsafe-inline'` or `'unsafe-eval'`.

To switch off only Clarity, pause its tag in Tag Manager, and take Microsoft out of the question, the privacy policy and the Content-Security-Policy. To switch all analytics off, set `PUBLIC_GTM_ID` to `""` and take the parts about Google and Microsoft out of the privacy policy, its SEO entry (`src/data/seo/company.ts`) and the Content-Security-Policy.

## Accessibility and performance notes

- Skip link, one `<h1>` per page, headings in order, visible focus rings, `prefers-reduced-motion` respected, menus usable by keyboard and without JavaScript (the small-screen "Menu" link falls back to the footer navigation).
- Accessibility checks with axe (WCAG 2.2 AA and best practices) find nothing on any page, at 390 and 1440 pixels wide. Run them again after a change to colors or components.
- A page waits for one shared stylesheet, and the landing page for ads for a second one of its own. Only two font files load on a typical page (Space Grotesk 700 and JetBrains Mono 400, preloaded). Hashed assets in `/_astro/` and share cards in `/og/` are cached for a year; pages use Render's default.
