# Components and conventions

Everything a page needs is in `src/components/`, `src/layouts/`, `src/data/` and `src/lib/`. The shared pieces sit directly in `src/components/` and are documented one by one below. Each group of pages also has a folder of its own there (`core/`, `features/`, `integrations/`, `api/`, `usecases/`, `blog/`, `company/`, `landing/`): see [Page-group components](#page-group-components). Build pages from these pieces; if something is missing, add a component (and a line in this file) rather than one-off markup in a page.

Imports use the `~/` alias for `src/`:

```astro
---
import BaseLayout from '~/layouts/BaseLayout.astro';
import Section from '~/components/Section.astro';
import { SITE } from '~/data/site';
---
```

## Ground rules

- **One layout.** Every page renders inside `BaseLayout` (posts inside `PostLayout` and the landing page for ads inside `LandingLayout`, which both wrap it). Never add `<main>`, `<header>`, `<footer>`, `<html>` or `<head>` content in a page.
- **One `<h1>`**, from `PageHero` (or `PostLayout`). It must contain the page's primary keyword from its SEO entry. Then `h2` per section (`Section title`), `h3` inside. Never skip a level.
- **Links** are root-relative and end with `/`: `/features/lead-sourcing/`, `/tools/#scrape_page`. Link text says where it goes ("Read the get-started guide", not "click here"). Every page links to its hub and 2 to 4 related pages; hubs link every spoke.
- **The name** is `SITE.name` (in copy: `` `${SITE.name} finds...` ``), never the literal. Machine identifiers use `SITE.slug`; env var examples use `ENV_PREFIX` (`KLOZQ_API_KEY`).
- **Next to any CRM, never one itself.** klozq has no CRM and keeps no leads. The reader connects klozq and their own CRM to the same agent; the agent checks who is already in the CRM, klozq finds the ones who are not, and the agent writes the good ones into the CRM. klozq never connects to the CRM. Say "companies" and "people". CRM names are plain text, never logos, and never "partner" or "official". Example sessions show the CRM's side as calls named `your CRM: search`, `your CRM: create` and `your CRM: note`.
- **Scraping and crawling are klozq features.** Never name Firecrawl, which loads the pages that need a browser: the website names none of the companies that klozq is built on. Do not claim that klozq built or runs the browsers either.
- **"Live" means read at the moment the agent asks.** True for `fetch_page`, `scrape_page`, the pages of a crawl while it runs, `analyze_company`, the homepages that `find_companies` reads, and `run_monitor`. Not for `web_search` (a search index), `map_site` (a quick list), `list_signals` (the last check of a monitor, kept for 90 days), `read_snapshot` (a copy, up to 30 days old) and `find_emails` (a lookup): there, say how old it can be. Never promise "real time", "instant" or "always up to date", and give no speed in seconds. Live web intelligence is what the five jobs are built on, not a sixth job: five stays five.
- **A hosted service.** Its makers build it and run it on AWS. Readers connect Claude, Claude Code and ChatGPT by signing in, and every other agent with an API key and the addresses from the app. Only those three can sign in, so never write that nobody needs a key. Never write an install, deploy or AWS step for them, and never say that data stays in their own account or that nobody else can reach it. Print the service's address only as `MCP_URL` (`src/lib/app.ts`), in `/get-started/`, the two Claude guides and the ChatGPT guide. Other examples read it from a variable (`$API_URL`, `$MCP_URL`). Never name AWS on the site, and give no region, uptime figure or SLA.
- **An open beta.** Anybody can make an account in the app, without an invitation, and buys credits there. Take the state from `SITE.status` and `SITE.stage`, and the words about making an account from `ACCESS`, all in `src/data/site.ts`. The one call to action is "Sign in": `SignInButton`, which opens the app's sign-in page, where a new email address starts an account. The landing page for ads has a button of its own: see [The landing page for ads](#the-landing-page-for-ads). So has the offer for new accounts on the home page and on that landing page (`OfferBar`). In a sentence, link to the app's page for a new account (`CREATE_ACCOUNT` in `src/lib/app.ts`). Promise no date, and say nothing about customers, users or how many accounts there are. The app decides who gets in: README.md, "The app".
- **Claims:** nothing is "free", except the credits that a new account starts with (README.md, "The offer for new accounts"). No customers, logos, testimonials, metrics, ratings, certifications or partnerships. **Prices:** only the packs of credits (20, 50, 100 and 150 dollars), what a dollar buys (1,000 credits) and what costs no credits. Never the price of a call: the app lists those, and they can change. Claude: "works with Claude", never endorsement. Only claims that the product's code supports. Its docs speak to the people who run klozq, so never copy a deploy step, a setting or an AWS cost from them.
- **Wording:** see [Copy rules](#copy-rules).
- **Tones** alternate down a page: a dark `PageHero`, then `light` and `muted` sections, an occasional `dark` band, and the `CTABand` (dark) last.
- **No inline scripts.** Behavior goes in `src/scripts/*.ts`, imported from a component's `<script>` tag (Astro bundles it into an external file). Pass configuration through `data-` attributes. JSON-LD goes through the schema helpers.
- **No third-party resources** (fonts, images, scripts, embeds). Images go in `public/` or next to the page with `width`, `height` and `alt`. A picture of a person goes in `src/assets/` and through Astro's `<Image>`, which sets both sizes and makes a small WebP: see `company/Portrait`.

## Copy rules

The owner wants short, plain text that does not read as if a machine wrote it.

- **Say it once.** Every fact has one page. Other pages give one short sentence and a link, or leave it out. How agent, klozq and CRM work together: `/how-it-works/`. The CRM: `/integrations/crm/`. What is stored: `/security/` and `/privacy/`. robots.txt, LinkedIn and logins: `/features/web-scraping/`. Connected apps, keys and scopes: `/integrations/` and `/tools/`. Email alerts, webhooks and MCP events: `/features/signal-alerts/`, with every field on `/api/monitoring/`. Making an account and what credits cost: `/faq/`, step 1 of `/get-started/` and the closing band.
- **Normal sentences,** mostly 8 to 18 words and never above 25. No fragments for effect. Contractions are fine.
- **Headings name the subject** in one to seven words that a customer would search for. No slogans, no wordplay. Questions only in the FAQ. No small label above a heading, except "Open beta" on the home page and on the landing page for ads.
- **No em dash or en dash, and nothing that stands in for one.** No colon, semicolon or middle dot in the middle of a sentence. A colon goes before a list, code or an example.
- **Say what it does.** No "not X but Y", "instead of guessing" or "No X. No Y." Say what it does not do only where people would expect that it does.
- **No sentence that only sums up, announces or jokes.** Cut "That is why", "Here is what" and "In short". Software does not know, decide or have manners.
- **No stock words** such as seamless, unlock, leverage, robust, effortless, powerful, ensure, tailored or at scale. No lists of three for the rhythm.
- **A caveat once,** where it matters. For unfinished tools use `stillBeingFinished()` from `src/data/status.ts`, once per page.
- **Say "workspace".** "Tenant" is for `/security/` and the developer pages, explained once.
- **Length:** a page has two to five sections, and most pages stay between 300 and 800 words.

## How to add or change a page

To change a page, edit `src/pages/<route>.astro` and do steps 2 and 4. To add one, do all four:

1. **Route entry.** Add the path (with trailing slash) to `NAV` in `src/data/nav.ts` with `label`, `group`, `blurb`, `icon` and `parent` (its hub). Add it to `MENUS` or `FOOTER_COLUMNS` if it belongs there, and link it from its hub.
2. **SEO entry.** Add (or update) the route in the right group file: `src/data/seo/core.ts` (home, how it works, get started), `security.ts`, `features.ts`, `integrations.ts` (includes `/tools/`), `api.ts` (the API reference), `use-cases.ts`, `blog.ts` or `company.ts` (FAQ, about, legal, utility pages). Fields (see `src/data/seo/types.ts`):
   - `title`: the full `<title>` must be 50 to 60 characters and contain `primaryKeyword`. The suffix " · klozq" is added unless the title already names klozq
   - `description`: 140 to 155 characters, unique, with a reason to click
   - `primaryKeyword`: unique across the site (record it in `src/data/seo/KEYWORDS.md`)
   - `section` (share-card eyebrow), `og` (share-card headline, at most 60 characters), `linkText` and `llms` (its line in `/llms.txt`), `updated` (YYYY-MM-DD; change it when the content really changes), and on a guide or reference page `published` (YYYY-MM-DD, the day the page first went online; it becomes the `datePublished` of its TechArticle, so leave it out when you don't know the day)
3. **The page.** Create `src/pages/<route>.astro`. For a blog post, add its metadata to `src/data/posts.ts` and write the article inside `PostLayout`.

   ```astro
   ---
   import BaseLayout from '~/layouts/BaseLayout.astro';
   import PageHero from '~/components/PageHero.astro';
   import Section from '~/components/Section.astro';
   import FeatureList from '~/components/FeatureList.astro';
   import RelatedLinks from '~/components/RelatedLinks.astro';
   import CTABand from '~/components/CTABand.astro';
   import SignInButton from '~/components/SignInButton.astro';
   import { SITE } from '~/data/site';
   import { getSEO } from '~/data/seo';
   import { techArticle } from '~/lib/schema';

   const route = '/get-started/';
   const seo = getSEO(route);
   const h1 = `Get started with ${SITE.name}`;
   ---

   <BaseLayout jsonLd={techArticle({ route, headline: h1, description: seo.description, datePublished: seo.published, dateModified: seo.updated! })}>
     <PageHero
       title={h1}
       lead="There is nothing to install. You connect Claude by signing in."
     >
       <SignInButton />
     </PageHero>

     <Section tone="light" title="What you need">
       <FeatureList items={[{ title: 'An agent', body: 'Claude, or any other that speaks MCP or REST.', icon: 'agent' }]} />
     </Section>

     <Section tone="muted" spacing="tight">
       <RelatedLinks paths={['/how-it-works/', '/security/', '/integrations/']} />
     </Section>

     <CTABand />
   </BaseLayout>
   ```

   - `BaseLayout` finds the route and breadcrumbs from the URL (Home > hub > page, from `nav.ts`). Pass `breadcrumbs={[...]}` only to override (the last crumb must be the page), and `crumbsTone` when the first section is not dark.
   - Add structured data with the helpers in `src/lib/schema.ts` (below). Only what is true. A `headline` is the page's h1, word for word. Every indexable page needs a node of its own, or the build fails: use `webPage()` when no other helper fits.
   - Tool names in copy: `<ToolChip name="scrape_page" />`, or backticks inside `FeatureList`/`Steps` bodies.
   - If the page leans on a tool that is not finished, add `<p class="fine-print">{stillBeingFinished('Scraping and crawling are', ['scrape_page', 'crawl_site'])}</p>`. If you have to say it in other words, put a comment that starts with `STATUS` next to the sentence (README.md, "Keeping the status notes true").
4. **Check.**

   ```bash
   npm run check            # 0 errors
   STRICT=1 npm run build   # what Render runs; must pass
   ```

   The postbuild guard (`scripts/check-seo.mjs`) compares the built page with its SEO entry (title, description, keyword in title and h1, canonical, share card, JSON-LD, breadcrumbs) and checks links, fragments, heading order, images and scripts. Look at the page at 390px and 1440px wide (`npm run preview`).

## Layouts

### BaseLayout (`src/layouts/BaseLayout.astro`)

The page shell: `<head>` (via `SEO`), font preloads, icons, manifest, theme color, skip link, `Nav`, `<main id="main">` with the breadcrumb strip, `Footer`. With `PUBLIC_GTM_ID` set it also asks about cookies (`CookieConsent.astro`), and `Footer` shows "Cookie settings". The slots `header` and `footer` take the place of `Nav` and `Footer`. Only `LandingLayout` fills them. The slot `banner` is the place above the header, for `OfferBar`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `route` | `string` | from the URL | SEO route, e.g. `'/features/'` |
| `seo` | `Partial<PageSEO>` | none | Overrides merged over the route's SEO entry (rarely needed) |
| `jsonLd` | `JsonLd \| JsonLd[]` | none | Page-level structured data. Organization and WebSite are always added; BreadcrumbList on indexable pages except home |
| `breadcrumbs` | `Crumb[] \| false` | from `nav.ts` | Override the trail, or `false` to hide it. Never shown on home |
| `crumbsTone` | `'dark' \| 'light' \| 'muted'` | `'dark'` | Match the first section under it |
| `article` | `{ published, modified, section? }` | none | `article:*` meta tags (PostLayout sets it) |

```astro
<BaseLayout jsonLd={collectionPage({ route: '/features/', name: 'Features', description: seo.description })}>
  ...sections...
</BaseLayout>
```

### PostLayout (`src/layouts/PostLayout.astro`)

Blog posts: dark hero with category badge, date, reading time, `<h1>` (the post title) and standfirst; the article in `Prose`; related posts; `CTABand`. Adds a byline and BlogPosting JSON-LD (author = the person in `author` in `posts.ts`, or the Organization without one; publisher = the Organization; image = the post's share card) and `article:*` meta. The byline links to the author's `path`, the place on this site that says who they are (`/about/#founder`), with `rel="author"`, and the JSON-LD gives that place as the author's `@id` and `url`. An author without a `path` gets the `url` of their page elsewhere, when there is one. Once the author has a `bio`, a note at the end of the article shows it. Metadata comes from `src/data/posts.ts`, SEO from `src/data/seo/blog.ts`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `slug` | `string` | required | Key in `POSTS` |
| `wordCount` | `number` | none | Words in the article, without the contents list and button labels. Change it together with `readMinutes` in `posts.ts` (words divided by 230, rounded) |

```astro
<PostLayout slug="ai-leads-to-crm" wordCount={1508}>
  <p>Opening paragraph...</p>
  <h2>Check the CRM before you search</h2>
  <p>...</p>
</PostLayout>
```

Inside a post, headings start at `h2`. Plain HTML gets the `prose` styles; components such as `CodeBlock`, `Callout` and the ones in `blog/` work too. A post shows an update date only when `updated` differs from `date`, so change `updated` only when the content really changed. When you do, give `updated` in the post's entry in `src/data/seo/blog.ts` the same day, because the sitemap reads that one and the build fails when the two differ.

### ApiLayout (`src/layouts/ApiLayout.astro`)

A page of endpoints in the API reference. The page passes its route and the layout draws the rest from `src/data/api/`: the hero with the `<h1>`, the list of the calls on the page, one section per group of calls with its tables and one `api/Endpoint` per call, the related pages and `CTABand`. Adds TechArticle JSON-LD.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `route` | `string` | required | A route of `GROUPS` in `src/data/api/reference.ts`. Another route stops the build |

```astro
<ApiLayout route="/api/people/" />
```

To change what such a page says, edit `src/data/api/<page>.ts`, not the page. To add an endpoint, a section or a whole page, read README.md, "The API reference". `/api/`, `/api/requests/` and `/api/errors/` are ordinary pages on `BaseLayout`.

### LandingLayout (`src/layouts/LandingLayout.astro`)

The landing page for ads. It is `BaseLayout` without the breadcrumb strip, with `landing/LandingHeader` and `landing/LandingFooter` where `Nav` and `Footer` stand, with the phone's button bar (`landing/StartDock`), and with the offer for new accounts (`OfferBar` and `OfferPopup`). The page adds none of these itself. It loads `src/styles/landing.css` and `src/scripts/landing.ts`, which no other page gets. Read [The landing page for ads](#the-landing-page-for-ads) before you use it.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `links` | `{ href: '#id'; label: string }[]` | required | The links in the header. Each one names the id of a section of the page. The build fails for an id that is not there |

```astro
<LandingLayout links={[{ href: '#what', label: 'What it does' }]}>
  <section class="lp-hero tone-dark" aria-labelledby="page-title">...</section>
  <Section id="what" tone="light" class="lp-sec" title="What your agent can do">...</Section>
</LandingLayout>
```

## Page structure

### PageHero

The top section and the page's only `<h1>`. Dark by default.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | none | The h1 text; must contain the primary keyword. Or use the `title` slot for rich content |
| `eyebrow` | `string` | none | Small label above. Home only |
| `lead` | `string` | none | Paragraph under the h1 |
| `tone` | `'dark' \| 'light' \| 'muted'` | `'dark'` | Set `crumbsTone` on BaseLayout to match |
| `size` | `'lg' \| 'md'` | `'md'` | `lg` = display size (home only) |
| `align` | `'left' \| 'center'` | `'left'` | Centered only without an aside |
| `glow` | `boolean` | `true` when dark | Subtle violet glow |
| `class` | `string` | none | |

Slots: default = actions (Buttons), `aside` = right column (Terminal, CodeBlock, diagram), `meta` = a line under the actions, `title` = rich h1 content.

```astro
<PageHero title={`Claude Code lead generation with ${SITE.name}`} lead="One command adds the MCP server.">
  <SignInButton />
  <Button href="/tools/" variant="secondary">Browse the tool reference</Button>
  <CodeBlock slot="aside" code={`claude mcp add --transport http ${SITE.slug} ${MCP_URL}`} />
</PageHero>
```

### Section

A full-width band with an optional heading block.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `'light' \| 'muted' \| 'dark'` | `'light'` | |
| `id` | `string` | none | Anchor id for the section. The heading's id is `<id>-title`, or `<slug of title>-title` without an id |
| `title` | `string` | none | The section heading |
| `lead` | `string` | none | Most sections need none. Plain text; `` `backticks` `` become code |
| `headingLevel` | `2 \| 3` | `2` | |
| `align` | `'left' \| 'center'` | `'left'` | Heading block alignment |
| `width` | `'default' \| 'narrow'` | `'default'` | `narrow` = 46rem column for reading |
| `spacing` | `'default' \| 'tight'` | `'default'` | |
| `glow` | `boolean` | `false` | |
| `class` | `string` | none | |

Slots: default = content, `head` = extra content inside the heading block (a link under the lead, for example).

```astro
<Section tone="muted" title="API keys">
  <FeatureList items={items} cols={3} />
</Section>
```

### Grid

One column on phones, two from 640px, `cols` from 1024px.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `cols` | `2 \| 3 \| 4` | `3` | With `3`, no card stands alone on the last row: when one would be left over, the last four cards share two rows of two. Seven cards are rows of 3, 2 and 2 |
| `gap` | `'md' \| 'lg'` | `'md'` | |
| `as` | `'div' \| 'ul'` | `'div'` | Use `ul` for lists of cards and give each Card `as="li"` |
| `class` | `string` | none | |

```astro
<Grid cols={3} as="ul">
  <Card as="li" href="/features/lead-sourcing/" icon="target" title="Lead sourcing" cta="Read more">
    <p>New companies only, without the ones already in your CRM.</p>
  </Card>
</Grid>
```

### Card

A bordered surface. With `href`, the heading is the link and the whole card is clickable; do not put other links inside a linked card.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | required | Heading text (and link text with `href`) |
| `href` | `string` | none | Makes the card a link |
| `icon` | `IconName` | none | Shown in a tinted tile |
| `eyebrow` | `string` | none | |
| `headingLevel` | `2 \| 3 \| 4` | `3` | |
| `cta` | `string` | none | Visual "Read more" line on linked cards |
| `as` | `'div' \| 'li' \| 'article'` | `'div'` | |
| `id` | `string` | none | Anchor for links to this card |
| `class` | `string` | none | |

Slot: default = body.

### CTABand

The closing dark band with the "Sign in" button, so that people can make an account from any page. It is the same everywhere: the words are `ACCESS` in `src/data/site.ts`. Use it once, as the last section. Not on the legal pages, `/bot/` and the 404 page, where the footer has the button.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `offer` | `boolean` | `false` | Home only: the offer for new accounts and a button to it, while `OFFER` is set |

```astro
<CTABand />
```

### OfferBar and OfferPopup

The offer for new accounts, on the home page and the landing page for ads only (README.md, "The offer for new accounts"). `LandingLayout` brings both along. The number is `OFFER` in `src/data/site.ts`. Both load `src/scripts/offer.ts`, which opens the pop-up and keeps a closed bar closed.

- `OfferBar` takes no props. It goes in the slot `banner` of `BaseLayout`, above the header, and scrolls away with the page. Its light stays inside the bar. The thin edge under it ends above the menu, because the owner found more light too strong there.
- `OfferPopup` is a `<dialog>` with a field for an email address. It takes no props, and opens 3 seconds after the page, once per visitor for both pages together. Put it last on the page.

```astro
<BaseLayout>
  <OfferBar slot="banner" />
  ...sections...
  <CTABand offer />
  <OfferPopup />
</BaseLayout>
```

### RelatedLinks

A row of links to 2 to 4 other pages, a list on phones. The names come from `nav.ts`, so the link text is always the page's own name. Place it inside a `Section`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `paths` | `string[]` | required | Routes in `nav.ts` (unknown paths fail the build) |
| `class` | `string` | none | |

```astro
<Section tone="light" spacing="tight">
  <RelatedLinks paths={['/features/', '/features/lead-enrichment/', '/integrations/claude-code/']} />
</Section>
```

### Prose

Long-form text styles (headings, lists, tables, blockquotes, inline code) for articles and legal pages.

```astro
<Section tone="light" width="narrow">
  <Prose>
    <h2>Data we collect</h2>
    <p>...</p>
  </Prose>
</Section>
```

## Content

### FeatureList

Icon, title and a short body, in one to three columns. Items are `FeatureItem` (`src/lib/types.ts`): `{ title, body?, icon?, href?, tools? }`. Bodies are plain text; `backticks` become code. `tools` renders ToolChips.

| Prop | Type | Default |
|---|---|---|
| `items` | `FeatureItem[]` | required |
| `cols` | `1 \| 2 \| 3` | `2` |
| `headingLevel` | `3 \| 4` | `3` |
| `class` | `string` | none |

```astro
<FeatureList
  cols={3}
  items={[
    { icon: 'radar', title: 'Monitors run on a schedule', body: 'Hourly, daily or weekly, without the agent.', tools: ['save_monitor', 'run_monitor'] },
    { icon: 'bell', title: 'Signals to triage', body: 'Read them with `list_signals`, then mark them handled.' },
  ]}
/>
```

### Steps

A numbered sequence. Items are `Step`: `{ title, body, tools? }`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `steps` | `Step[]` | required | |
| `variant` | `'vertical' \| 'horizontal'` | `'vertical'` | `horizontal` = up to five across on wide screens |
| `headingLevel` | `3 \| 4` | `3` | |
| `class` | `string` | none | |

```astro
<Steps steps={[
  { title: 'Find new companies', body: '`find_companies` leaves out the domains you pass along.', tools: ['find_companies'] },
  { title: 'Score them', body: 'Up to 25 per call, with a reason per criterion.', tools: ['evaluate_icp'] },
]} />
```

### FAQ

Questions as `<details>`/`<summary>`; works without JavaScript. Items are `FAQItem`: `{ q, a }` where `a` is HTML written in the repo (`<p>`, `<a>`, `<code>`, `<ul>`).

| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `FAQItem[]` | required | |
| `schema` | `boolean` | `false` | Emit FAQPage JSON-LD. Use on `/faq/` only (one FAQPage per page) |
| `open` | `number` | none | Index of an item rendered open |
| `class` | `string` | none | |

```astro
<FAQ schema items={[{ q: 'Does it call an LLM?', a: '<p>No. Your agent does the reasoning.</p>' }]} />
```

### Figures

A few counts side by side: a large number with a line of text under it. Only for numbers that a page of this site backs, with a link to that page next to them. The home page shows four counts of the study of 30 websites this way, read from `src/data/study.ts`: the four facts found most often. A low count stays in the post, which explains it. Alone on the home page it reads as how often the product fails. Never use it for a number nobody measured.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `{ value, label }[]` | required | Plain text, two to a row. In the markup the label comes before its value |
| `class` | `string` | none | |

```astro
<Figures items={[{ value: `${foundOn('Pricing page')} of ${WEBSITE_STUDY.read}`, label: 'a pricing page' }]} />
```

### Callout

A boxed aside.

| Prop | Type | Default |
|---|---|---|
| `type` | `'note' \| 'warning' \| 'success'` | `'note'` |
| `title` | `string` | none |
| `class` | `string` | none |

```astro
<Callout type="warning" title="Beta">
  <p>The Messages API MCP connector is in beta.</p>
</Callout>
```

### CodeBlock

Highlighted code (Astro `<Code>`, themed by CSS variables) with a file name or language and a copy button that appears only where the Clipboard API works.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `code` | `string` | required | Trimmed before rendering |
| `lang` | `string` | `'bash'` | Shiki id: `bash`, `json`, `ts`, `http`, `yaml`, `python`, `text` |
| `label` | `string` | readable name of `lang` | |
| `title` | `string` | none | File name or context. It takes the place of the language, or stands before a `label` |
| `copy` | `boolean` | `true` | `false` for output that nobody pastes |
| `wrap` | `boolean` | `false` | Wrap long lines instead of scrolling. For prose such as system prompts, not for code |
| `class` | `string` | none | |

Name a shell or file block with `title`: screen readers hear it in the name of the copy button.

```astro
<CodeBlock lang="json" title="POST /v1/web/map" code={JSON.stringify({ url: 'https://quillroute.example', search: 'pricing' }, null, 2)} />
```

### Terminal

An illustrative terminal or agent session, always labelled "Example". Lines are `TerminalLine`:

- `{ kind: 'command', text }`: a shell command after `$`
- `{ kind: 'comment', text }`: a muted note
- `{ kind: 'prompt', text, who? }`: what the person asks (`who` defaults to "you")
- `{ kind: 'call', tool, detail? }`: a tool call and a short result
- `{ kind: 'reply', text, who? }`: the agent's answer (`who` defaults to "agent")
- `{ kind: 'point', text, source }`: one point of that answer, with the page behind it
- `{ kind: 'output', text }`: plain output

| Prop | Type | Default |
|---|---|---|
| `lines` | `TerminalLine[]` | required |
| `title` | `string` | `'terminal'` |
| `caption` | `string` | none |
| `class` | `string` | none |

```astro
<Terminal lines={[
  { kind: 'prompt', text: 'Which of these are not in HubSpot yet?' },
  { kind: 'call', tool: 'your CRM: search', detail: '12 domains · 3 already there' },
  { kind: 'call', tool: 'evaluate_icp', detail: '9 scored · tier A 4 · B 3 · C 2' },
  { kind: 'reply', text: 'Nine are new, and seven are a good fit. Shall I add those seven?' },
]} />
```

Sessions must be believable and match the real tools and limits in `src/data/tools.ts`. The terminal keeps its dark colors on light and muted sections, so it can sit in any tone.

### LayerStack

The picture in the home page's hero: your agent on top, klozq in the middle and the web below, with a list that names each layer. It takes its numbers from `src/data/tools.ts` and draws one dot per tool, so it follows the tool list by itself. It holds no invented data and carries no "Example" badge. The drawing itself is in `src/lib/layer-stack.ts`, and the home page's share card draws it from there too, so change it there. That file also has the violet stack of `OfferPopup`, which the share card of the landing page for ads shows too.

| Prop | Type | Default |
|---|---|---|
| `class` | `string` | none |

```astro
<LayerStack slot="aside" />
```

The drawing is decorative, and the list says the same in words. From 640px the list stands beside the drawing, each entry at the height of its layer. On phones it sits under the drawing. It is drawn in the dark tone's colors, so place it on a dark section. Use it once per page, because the gradient in it has an id. Nothing in it moves.

### CompanyDemo

The demo on the home page: a heading and one field for the website of a company on the left, and one card on the right with the score, what cost the points, four facts and the pages that were read. It takes no props. README.md, "The demo on the home page", has the switch, the route behind it, what follows the switch, and why it has to stay short.

```astro
{
  HAS_DEMO && (
    <Section id="demo" tone="muted" spacing="tight">
      <CompanyDemo />
    </Section>
  )
}
```

- **Only with `HAS_DEMO`** from `src/lib/demo.ts`, and once per page. Without `PUBLIC_DEMO_URL` it has nobody to ask. The section after it changes its tone with `HAS_DEMO`, so that the tones alternate either way.
- **It has its own `h2` and lead**, because they stand in the left column. So the `Section` around it takes no `title`.
- **The card starts with an example**, `DEMO_EXAMPLE` in `src/data/demo.ts`, with the badge "Example". `src/scripts/demo.ts` writes an answer into the same markup, copies the rows of its lists and changes the badge to "Your result". So keep at least one row in every list of the example.
- **The words of the card are in `src/lib/demo-words.ts`**, for the example and for an answer alike. Every other message a visitor can get is in `src/scripts/demo.ts`. The copy rules hold in both.
- **Nothing moves when an answer comes.** One line at a time stands under the field, and all of them share one place. The card grows only for a long name or a long text.
- **Below 1024px the example stays hidden** until there is an answer. On a phone the button shows an arrow, and the card leaves out the badge, the names under the bar and the pages that were read.

## Tools

### ToolChip

A tool name as a chip linking to its row in the tool reference (`/tools/#<name>`), with the tool's purpose as a tooltip. Unknown names fail the build.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | `string` | required | Exact tool name from `tools.ts` |
| `link` | `boolean` | `true` | `false` renders plain code (use on `/tools/` itself) |
| `class` | `string` | none | |

```astro
<ToolChip name="scrape_page" />
```

### ToolTable

The tool reference table from `src/data/tools.ts`: name, purpose, scopes and hints. Each row has `id=<tool name>`, which is what ToolChip links land on. Tools listed in `src/data/status.ts` carry a "Not ready yet" mark. Columns keep the same widths from one group to the next; rows stack into blocks on phones.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `group` | `ToolGroup` | none | One group: 'Finding leads', 'Scraping and crawling', 'Enrichment and scoring', 'Monitoring and signals' |
| `names` | `string[]` | none | Specific tools, in this order |
| `headingLevel` | `2 \| 3` | `2` | Group headings when rendering all groups |
| `class` | `string` | none | |

With neither `group` nor `names` it renders every group with headings (the `/tools/` page). Render each tool's row only once per page, or the ids repeat.

```astro
<ToolTable />
<ToolTable group="Finding leads" />
<ToolTable names={['find_companies', 'scrape_page']} />
```

## Primitives

### Button

`<a>` with `href`, otherwise `<button>`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `href` | `string` | none | Internal hrefs end with `/` |
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | `'primary'` | One primary per group of actions |
| `size` | `'md' \| 'sm'` | `'md'` | |
| `icon` | `IconName \| null` | `'arrow-right'` on ghost, else none | Trailing icon |
| `iconStart` | `IconName` | none | Leading icon |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Buttons only |
| `disabled` | `boolean` | `false` | |
| `class`, `data-*`, `aria-label`, `aria-describedby` | | | Passed through |

```astro
<Button href="/get-started/" icon="arrow-right">Read the get-started guide</Button>
<Button href="/how-it-works/" variant="secondary">See how it works</Button>
<Button href="/tools/" variant="ghost" size="sm">Browse the tool reference</Button>
```

### SignInButton

The call to action: a link to the app's sign-in page (`SIGN_IN` in `src/lib/app.ts`) with a fixed label, "Sign in", and an arrow on a darker square. Signing in with a new email address starts an account, so the same button is for new people and for customers. It counts as the primary button of its group, so put it first and give the others `variant="secondary"`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | `'md' \| 'sm'` | `'md'` | `sm` is for the header |
| `full` | `boolean` | `false` | As wide as the space it stands in, and a little higher |
| `class`, `data-*` | | | Passed through |

```astro
<SignInButton />
<Button href="/how-it-works/" variant="secondary">See how it works</Button>
```

### Badge

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `'neutral' \| 'accent' \| 'success' \| 'warning'` | `'neutral'` | |
| `mono` | `boolean` | `false` | Monospace, for scopes and identifiers |
| `dot` | `boolean` | `false` | Leading status dot |
| `class`, `data-*` | | | |

```astro
<Badge tone="accent" dot>{SITE.status}</Badge>
<Badge mono>write</Badge>
```

### Icon

A 24x24 line icon (1.5px stroke, `currentColor`) from `src/lib/icons.ts`. Decorative unless `label` is set.

| Prop | Type | Default |
|---|---|---|
| `name` | `IconName` | required |
| `size` | `number` (px) | `20` |
| `label` | `string` | none (aria-hidden) |
| `strokeWidth` | `number` | `1.5` |
| `class`, `data-*` | | |

Names: arrow-right, arrow-up-right, chevron-down, chevron-right, check, close, menu, pause, play, copy, external, link, search, info, help, alert, check-circle, ban, home, grid, loop, cloud, shield, pulse, target, layers, radar, compass, database, plug, terminal, window, code, braces, wrench, users, user, workflow, briefcase, book, file, key, lock, globe, eye-off, bell, clock, history, list, mail, trash, calendar, fingerprint, gateway, bolt, bucket, queue, events, agent. Add new ones to `ICONS` in the same style (24 grid, round caps and joins, no fills).

```astro
<Icon name="shield" size={22} />
```

### Logo and Mark

`Logo`: the white lightning bolt plus the live-text wordmark from `SITE.name` (the bolt takes the heading color on light backgrounds). Props: `href` (`'/'`, or `null` for a plain lockup), `size` (`'sm' | 'md' | 'lg'`, default `'md'`), `class`. `Mark`: the lightning bolt alone (`src/lib/mark.mjs`). Props: `size` (px, default 28), `background` (`'rounded'` violet tile or `'none'`), `color` (white by default, or `'currentColor'`), `title` (accessible name; omit next to a visible wordmark), `class`. Nav and Footer already use them.

## Site chrome (used by the layouts)

- **Nav** (`route`): sticky dark header. Dropdowns from `MENUS` in `nav.ts` (Product, Integrations, Use cases), plain links from `TOP_LINKS` (Tools, Blog, FAQ), the "Sign in" button, active states. Without JavaScript, dropdowns open on hover and focus and "Menu" on phones links to the footer navigation; with `src/scripts/nav.ts` they become disclosure buttons and a full-screen mobile panel (aria-expanded, aria-controls, focus kept inside, Escape closes and returns focus). On phones the bar keeps the "Sign in" button next to "Menu", without its arrow, and the panel lists the menus as collapsed groups, one open at a time. Keep it that way: a new page goes into a menu in `nav.ts`, not into the top list.
- **Footer** (`route`): one white card on the light background: brand and one-liner, the "Sign in" button with two lines from `ACCESS` under them (only on pages without a closing band: `/privacy/`, `/terms/`, `/bot/` and the 404 page), the columns Product, Developers, Company and Legal, and a base bar with the year, the name (`LEGAL.name` once it is set, the product until then), `LEGAL.email`, the trademark line and the status badge. Links come from `FOOTER_COLUMNS` in `nav.ts` (four columns, six links at most each; the header lists the main pages). Developers holds the references: the API reference, the tool reference and the REST guide. Below 768px the columns fold into `<details>` rows. `#footer-nav` is the no-JS menu target.
- **Breadcrumbs** (`trail: Crumb[]`, `class`): the visible trail. BaseLayout renders it; pages do not.
- **`landing/LandingHeader`** and **`landing/LandingFooter`** stand in for Nav and Footer on the landing page for ads, which has no menu. See `landing/` under [Page-group components](#page-group-components).
- **SEO** (`route`, `seo`, `jsonLd`, `article`): everything in `<head>` that crawlers read. BaseLayout renders it; pass `seo`/`jsonLd` to BaseLayout instead.

## Page-group components

Each folder belongs to one group of pages. Use a component from another folder when it fits, and move it up to `src/components/` once three groups share it. The comment and the `Props` at the top of each file are the reference; these tables say what is there.

**Pick a table.** Five of them grew side by side, one per group. They look alike and all stack into labelled blocks on phones. For a new page:

| You need | Use |
|---|---|
| Plain text cells, with `` `backticks` `` for code | `usecases/SpecTable` |
| Links, bold text or other HTML in the cells, or short values side by side on phones | `integrations/CompareTable` |
| ToolChips in the cells | `features/DataTable` |
| A table inside a blog post | `blog/DataTable` |
| The tool reference | `ToolTable` |

`core/SpecTable` serves `/tools/` only. Do not add new uses.

**`core/`: how it works, get started, tools**

| Component | What it is for |
|---|---|
| `JumpLinks` | "On this page" links in the `meta` slot of a `PageHero` |
| `GuideStep` | One numbered step of the get-started guide |
| `SpecTable` | The key and scope tables on `/tools/` |

**`features/`: the feature pages**

| Component | What it is for |
|---|---|
| `ExampleCard` | The frame around invented data. It always carries the "Example" badge; build new illustrations on it |
| `DataTable`, `SpecGrid` | Reference table with ToolChips (`compact` puts the cells of a row side by side on phones, without labels); short term and definition pairs |
| `ScoreCard`, `Battlecard` | One example each: a fit score, a battlecard |

**`integrations/`: the guides**

| Component | What it is for |
|---|---|
| `Guide` with `GuideStep` | Numbered steps with text on the left and code on the right |
| `CodeTabs` | One example in several languages: tabs with JavaScript, headings without |
| `CompareTable` | Comparison and reference tables |
| `Fixes` | Troubleshooting: what you see, and what to do |
| `ClickPath`, `ConnectorFields` | A path through settings; the fields of a custom connector that sends an API key |

**`api/`: the API reference**

| Component | What it is for |
|---|---|
| `Endpoint` | One endpoint: method and path, scopes, tools, text, the tables of its fields, an example request and answer, what the answer holds, its errors. Takes an `EndpointView` from `src/data/api/reference.ts` |
| `FieldTable` | The fields of a path, a query, the headers or a body, with type, "Required", limits and allowed values. Long nested objects fold into `<details>` |
| `EndpointIndex` | A list of endpoints as links: method, path and title. `local` links to anchors on the same page |
| `MethodBadge` | `GET`, `POST`, `PATCH` or `DELETE` as a label of fixed width |
| `Text` | Paragraphs at a readable width, with inline code set apart as in the tables. Use it for running text on the pages under `/api/` |

**`usecases/`: the use-case pages, also used elsewhere**

| Component | What it is for |
|---|---|
| `SpecTable` | The default table |
| `FactList`, `SplitList` | Facts with hairlines; two short lists side by side |
| `Prompt` | A prompt to copy (in a post, use `blog/Prompt`) |

**`blog/`: posts and the index**

| Component | What it is for |
|---|---|
| `Prompt`, `DataTable` | A prompt to copy; a table that may be wider than the text |
| `MessagePair` | A message before and after, side by side |
| `PostCTA` | The call to action inside a post: a box with a title, one or two sentences in the slot and the "Sign in" button. Prop: `title`, which is no heading. Use one about half way and one at the end, each in its own words |
| `PostCard` | A post on `/blog/` |

**`company/`: FAQ, about, legal**

| Component | What it is for |
|---|---|
| `NumberedRows` | Numbered clauses or rules: heading on the left, text on the right |
| `FaqTopic` | One topic on `/faq/` |
| `ContentsNav` | "On this page" on `/privacy/` |
| `Portrait` | A person's picture in a round frame: the picture when there is one, the initials without one. The frame crops the picture to a circle around its middle. Props: `name`, `role` and `kind` (the alt text, such as `Illustrated portrait of <name>, <role>`), `picture`, `class`. The page sets the width of the frame. `/about/` shows the founder this way, with `FOUNDER_PICTURE` and `FOUNDER_PICTURE_KIND` from `src/lib/founder-picture.ts` |

**`landing/`: the landing page for ads**

| Component | What it is for |
|---|---|
| `StartButton` | The call to action: "Create your account", a link to `CREATE_ACCOUNT`. Props: `place` (where it stands, which a click reports), `size` (`'sm' \| 'md' \| 'lg'`), `full`, `shine` (a band of light crosses it now and then), `class` |
| `LandingHeader` | The header: the logo without a link, the links to parts of the page (`links`, shown from 1024px) and the button. It sticks from 640px and marks the part of the page that is on screen |
| `LandingFooter` | The footer: the year and the name, the contact address, `/privacy/`, `/terms/`, "Cookie settings", the status badge and the trademark line. Its slot takes `StartDock` |
| `AgentDemo` | The example session in the hero, with the best company on a card over its corner. The session is the one of `/integrations/crm/` and the company the one of `/features/lead-sourcing/`: keep them alike. The build checks its tool names against `tools.ts` |
| `ToolMarquee` | The names of the tools in two rows that move, with the button "Pause motion". Where nothing moves it is a list on as many lines as it takes. The home page shows it under its hero too, so it brings its styles and its script (`src/scripts/motion.ts`) along. Prop: `label`, the line above the rows. Without one it is the counts from `toolCounts()`. The home page passes one, because its hero already gives the counts. Use it once per page |
| `StartDock` | The bar with the button at the bottom of a phone's screen. It shows after the hero's button has left the screen, until the closing band comes |

## The landing page for ads

`/find-leads/` is the page an ad sends people to (README.md, "The landing page for ads"). It follows the rules of this file, with the differences below. Each one is there to get a visitor from an ad to an account.

- **One page.** It has no menu and no link to another page, so a visitor reads on or makes an account. The header links jump to sections of the page. Cards and answers carry no links. The footer has the contact address, `/privacy/`, `/terms/` and "Cookie settings", and nothing else.
- **A button of its own.** `landing/StartButton` says "Create your account" and opens `CREATE_ACCOUNT`. Somebody who comes from an ad has no account yet, and "Sign in" would read as a button for customers. Use it on this page only, and give each one its `place`.
- **It shows the offer for new accounts.** `LandingLayout` puts `OfferBar` above the header and `OfferPopup` after the last section, as on the home page. The header turns solid once it reaches the top, which is after the bar has scrolled away.
- **It moves.** What moves is in the table below, with the rules that keep it safe.
- **No hub and no related links.** The page checklist asks for them, and this page leaves them out.
- **Not for search.** It is `noindex`, stands in the group `Utility` of `nav.ts` and has its SEO entry in `src/data/seo/company.ts`. It has no `primaryKeyword`, no line in `/llms.txt` and no JSON-LD of its own.
- **Its link preview names the offer for new accounts.** The title, the description and the share card say that new users get 1,000 free credits, and the card shows the violet stack of `OfferPopup`. The number comes from `OFFER` in `src/data/site.ts`. With `null` there, the title and the texts without the offer come back (`src/data/seo/company.ts`).

**The copy is borrowed.** Every claim on the page already stands on another one, mostly in the same words: the home page, `/faq/`, `/get-started/`, `/features/icp-scoring/`, `/integrations/crm/` and `/terms/`. Write nothing there that those pages do not say, and change both together. The copy rules hold in full: nothing is "free" but the credits of a new account, there are no customers or numbers to show, and an invented session or company carries the "Example" badge.

**What moves.** `src/styles/landing.css` has the styles and `src/scripts/landing.ts` drives them.

| What | How |
|---|---|
| The hero comes in | CSS alone: `data-lp-in` on each part, with `--lp-i` for the order |
| Sections and cards come in as they scroll into view | `data-lp-reveal` on a part (`"zoom"` for the score card), and the heading of every `Section` with the class `lp-sec` |
| The example session plays | `landing/AgentDemo`, once, when it is on screen. Its own button pauses it and plays it again |
| A score counts up and its bars fill | The ring of the example, and `data-lp-score` around a `features/ScoreCard` |
| A light follows the pointer across a card | `data-lp-spot` on a `.card.lp-card` |
| The light behind the hero, the dot of the status, the shine of a button, the rows of tools | They loop. "Pause motion" (`data-lp-motion`, in `landing/ToolMarquee`) stops them, and the example with them. `src/scripts/motion.ts` has the button: it sets `lp-paused` on `<html>` for the styles and sends `MOTION_EVENT` for `landing.ts` |

Keep these when you change the page:

- **The page is finished in the HTML.** Every part stands there in its end state, so the page is whole without the script. The styles hide a part only in a browser that runs scripts and wants motion. If the script then never starts, everything shows after four seconds.
- **Less motion means none.** All of it sits inside `@media (prefers-reduced-motion: no-preference)`, and the script leaves its motion out for those visitors. The global rule in `global.css` shortens durations but not delays, so it is not enough here.
- **What loops can be stopped.** Motion that starts by itself and lasts longer than five seconds needs a way to stop it (WCAG 2.2.2). A new loop goes into the part "what keeps moving by itself" of `landing.css`, with its rule under `.lp-paused`. The rows of tools have theirs in `landing/ToolMarquee.astro`.
- **Nothing shifts.** A part that comes in has its room from the start, so animate `opacity` and `transform` and no sizes. The example keeps the height of its last line while it plays.
- **Colors, type and radii** come from `global.css` and the tones. `landing.css` adds what this page alone needs.

**Clicks on the button are counted.** A click on a `StartButton` reports the event `cta_click`, with its `place` as `cta_place`, for visitors who accepted cookies (README.md, "Analytics"). A new `place` needs no code. Tell the owner about it, who reads these in Google Analytics.

**A second landing page**, for another ad or another audience: copy `src/pages/find-leads.astro` to the new route. Give it an entry in the group `Utility` of `nav.ts` and a `noindex` entry in `src/data/seo/company.ts`. Add it to the noindex lists of README.md ("URL policy") and `src/data/seo/KEYWORDS.md`, and raise the count of html files in DEPLOY.md, step 3. Keep `LandingLayout`, one `<h1>`, and an id for every link in the header.

## Data modules

| Module | What it holds | Use it for |
|---|---|---|
| `src/data/site.ts` | `SITE` (name, slug, url, host, tagline, description, logo, `sameAs: []`, `twitter: null`, status, stage, lang, locale, themeColor, trademark), `ACCESS` (what the site says about making an account), `OFFER` (the credits that a new account starts with, or `null`) and `FREE_CREDITS` (the same in words), `LEGAL` (who runs the site; the owner fills it in), `FOUNDER` (name, role, `path`, `bio`, and `sameAs` for the owner to fill in), `whoRuns()` (who is behind the product, in a sentence or two), `profileLabel(url)`, `VERIFICATION`, `ENV_PREFIX` | Any mention of the product, its status, its URL or who runs it |
| `src/data/status.ts` | `PENDING_TOOLS`, `PENDING_MONITORS`, `isPending(name)`, `toolCounts()` (how many tools are ready, out of all of them), `stillBeingFinished(subject, tools)`, `monitorStatus()` | Saying what is not finished. See README.md, "Keeping the status notes true" |
| `src/data/study.ts` | `WEBSITE_STUDY` (the date, the 30 websites, the 28 that could be read, and the count per fact), `foundOn(fact)` | The table in the post about the study and the counts on the home page. Change them only for a new run |
| `src/data/demo.ts` | `DEMO_PROFILES` (the sample profiles of the demo on the home page, named as in the product), `DEMO_EXAMPLE` (the invented company it starts with, in the shape of an answer), types `DemoAnswer`, `DemoScore`, `DemoCriterion` | `CompanyDemo`, its script and `src/lib/demo-words.ts` |
| `src/data/nav.ts` | `NAV` (every route: label, group, blurb, icon, parent), `MENUS`, `TOP_LINKS`, `FOOTER_COLUMNS`; helpers `navItem`, `hasNavItem`, `groupItems`, `spokesOf`, `crumbsFor`, `isCurrent`, `menuLabel` | Hub pages (`spokesOf('/features/')`), link labels, related links |
| `src/data/seo/` | `types.ts` (`PageSEO`), `core.ts`, `security.ts`, `features.ts`, `integrations.ts`, `api.ts`, `use-cases.ts`, `blog.ts`, `company.ts`, merged by `index.ts`, which exports `seo`, `getSEO`, `canonicalFor`, `indexableRoutes`, `updatedFor`, `isNoindex`, `routeFromPath`, `fullTitle`, `ORG_ID`, `orgRef`, `breadcrumb`, `validateSEO`, the length limits; `KEYWORDS.md` | Titles, descriptions, keywords; `getSEO(route).description` for structured data |
| `src/data/tools.ts` | `TOOLS` (31, with scopes, hints, group, purpose), `TOOL_GROUPS`, `PROMPTS` (17, each with a group), `PROMPT_GROUPS`, `promptsInGroup`, `SCOPES`, `SCOPE_PRESETS`, `HINTS`; helpers `tool`, `toolsInGroup`, `toolAnchor` | Anything that names a tool, scope or prompt. Never type tool facts by hand |
| `src/data/api/` | The API reference. `openapi.json` (a copy of the product's document, refreshed with `npm run api:sync`), `spec.ts` (reads it: `OPERATIONS`, `operation(id)`, `fieldsOf`, `problems`), one file per page of endpoints with the texts and examples (`companies.ts`, `scraping.ts`, `enrichment.ts`, `people.ts`, `monitoring.ts`, `account.ts`), `samples.ts` (the invented ids and records of the examples), `tables.ts` (`record()`), `types.ts`, and `reference.ts`, which joins and checks all of it: `REFERENCE`, `ENDPOINTS`, `groupAt(route)`, `endpoint(id)`, `ENDPOINT_COUNT`, `URL_VAR`, `KEY_VAR`, `EXAMPLES_NOTE`, `pretty` | The pages under `/api/`. Link to a call with `endpoint('emails_find').href`. Never type a path, a field or a limit by hand |
| `src/data/posts.ts` | `POSTS` (slug, title, excerpt, standfirst, category, author, date, updated, `readMinutes`, related), `post`, `postPath`, `postsByDate`, type `Author` (`name`, `role`, and optionally `path`, `url`, `bio`, `sameAs`). The founder's record is `FOUNDER` from `site.ts` | Blog index and post pages |
| `src/data/llms.ts` | Narrative blocks for `/llms.txt` | Keep in step when the offering changes, and its `crawlers` block when `/robots.txt` changes |
| `src/data/crawlers.ts` | `CRAWLER_GROUPS` (the crawlers that `/robots.txt` welcomes by name, in groups), `crawlerProblems`, `isRobotsComment` | Adding or removing the name of a crawler. The header says which names belong on the list |

## Helpers

| Module | Exports |
|---|---|
| `src/lib/schema.ts` | `organization()`, `website()` (both added by SEO), `breadcrumbList(trail)` (added by BaseLayout), `softwareApplication({ route?, description? })`, `faqPage(items, route?)` (or `<FAQ schema>`), `blogPosting(...)` (PostLayout), `collectionPage({ route, name, description, items? })` for hubs, `itemList(items)` for lists of routes, `techArticle({ route, headline, description, datePublished?, dateModified, image?, proficiencyLevel? })` for guides and reference pages, `webPage({ route, name, description, dateModified?, type?, mainEntity? })` for every other page, `person(author?, image?)` (the founder, with the path of their picture when there is one) next to the AboutPage on `/about/`, `absoluteUrl`, `ldJson`, type `JsonLd` |
| `src/lib/app.ts` | The app's address: `SIGN_IN` (what `SignInButton` opens), `CREATE_ACCOUNT` (for a link in a sentence, and for the button of the landing page for ads), `APP_HOST` (the address as a page prints it), `APP_URL`, and `MCP_URL` (what Claude and other MCP clients connect to) |
| `src/lib/demo.ts` | The product's API behind the demo on the home page, from `PUBLIC_DEMO_URL`: `HAS_DEMO` (show the demo, and what `/privacy/` and `/security/` say about it), `DEMO_ENDPOINT` (where the form sends its question), `DEMO_ORIGIN` (for the second policy in `consent.ts`) |
| `src/lib/demo-words.ts` | What the card of the demo says, from an answer: `factsOf()` (four facts), `hasScore()`, `partsOf()` (the bar), `whyOf()` (the text under it), `pagesOf()`, `pageCount()`, `dayOf()` |
| `src/lib/founder-picture.ts` | `FOUNDER_PICTURE` (the founder's picture, `src/assets/founder.jpg`, as an imported image, or `null` without that file), `FOUNDER_PICTURE_KIND` (what the picture is, for the start of its alt text), `pictureSize(picture)` (the size of the original, read without making Astro publish the original) |
| `src/lib/security-txt.ts` | `securityTxt()` (the text of `/.well-known/security.txt` and `/security.txt`), `SECURITY_TXT_PATH` (link to this one) |
| `src/lib/auth-md.ts` | `authMd()` (the text of `/auth.md`, how an AI agent gets access), `AUTH_MD_PATH` |
| `src/lib/og.ts` | Share cards: `ogCardFor(route)` (`path`, `alt`, size), `slugFor`, `OG_WIDTH`, `OG_HEIGHT`. Cards render automatically for every SEO route. The home page's card also shows the hero's drawing, and the card of the landing page for ads the stack of `OfferPopup` (both in `src/lib/layer-stack.ts`) |
| `src/lib/text.ts` | `rich(text)` (escape, backticks to `<code>`), `prose(text)` (the same, plus `[label](/path/)` and `[label](#anchor)` links to pages of this site), `escapeHtml`, `slugify` |
| `src/lib/types.ts` | `TerminalLine`, `FeatureItem`, `Step`, `FAQItem` |
| `src/lib/icons.ts` | `ICONS`, `IconName`, `hasIcon` |
| `src/lib/mark.mjs` | `markSvg`, `markGlyph`, `MARK_COLORS`: the brand mark for components, share cards and `npm run icons` |

Typical structured data per page type:

```ts
softwareApplication()                                    // home (already there)
collectionPage({ route, name, description, items: itemList(spokesOf(route).map((i) => ({ name: i.label, path: i.path }))) }) // hubs
techArticle({ route, headline, description, datePublished, dateModified })  // guides and reference pages; headline = the h1
webPage({ route, name: seo.pageTitle, description, dateModified })  // every other page (feature pages, legal pages); type: 'AboutPage' on /about/
faqPage(items, '/faq/')                                  // or <FAQ schema items={items} /> on /faq/
[webPage({ route, type: 'AboutPage', name: seo.pageTitle, description, dateModified, mainEntity: orgRef() }), person(FOUNDER, pictureForSearch)] // /about/ (already there): the page, and the founder next to it
```

## CSS

Design tokens live as CSS custom properties in `src/styles/global.css` and as Tailwind theme values in `tailwind.config.mjs`.

**Palette.** Ink (navy) `ink-950 #0B1020` to `ink-100 #F2F3FA`; violet `violet-50 #F3F1FF` to `violet-900 #2E2480` with the brand at `violet-500 #7C6CFF`; `paper #F6F6FB` (light background), `mist #ECEDF4` (muted background). Accessible text pairs: `violet-700` on paper and white, `violet-300` on ink, for links and accents (both AA).

**Tones.** `.tone-light`, `.tone-muted` and `.tone-dark` set the background and a family of variables. Tone-aware Tailwind colors follow the nearest tone, so one component works everywhere: `bg-canvas`, `bg-surface`, `bg-surface-2`, `border-line`, `border-line-strong`, `text-fg` (headings), `text-body`, `text-muted`, `text-link`, `text-accent`. Prefer these over raw palette colors inside components. Error text uses `var(--error)`, which has a readable shade for every tone.

**Type.** Headings use Space Grotesk 700 (`font-display`); body text uses the system sans stack (`font-sans`); code uses JetBrains Mono (`font-mono`).

| Class | Use |
|---|---|
| `.wrap` / `.wrap-narrow` | Page container, 75rem / 46rem, with side padding |
| `.section` / `.section-tight` | Vertical band padding (Section sets it) |
| `.section-head` (`.is-center`) | Heading + lead block |
| `.eyebrow` | Small monospace upper-case label in the accent color (home, the landing page for ads and contents lists) |
| `.display`, `.h1`, `.h2`, `.h3` | Type scale: home h1, page h1, section h2, card/item h3 |
| `.lead` | Larger intro paragraph |
| `.muted`, `.mono` | Muted text color, monospace |
| `.fine-print` | Small muted text: what is not finished yet, trademarks |
| `.link-arrow` | Standalone link with an arrow icon. Keep the `&nbsp;` before the icon, so the arrow stays with the last word when the text wraps: `<a class="link-arrow" href="/faq/">Read all questions&nbsp;<Icon name="arrow-right" size={16} /></a>` |
| `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-sm` | Buttons (use the Button component) |
| `.card`, `.card.is-link`, `.card-title`, `.card-cta`, `.icon-tile` | Card surfaces (use Card) |
| `.badge`, `.badge-accent`, `.badge-success`, `.badge-warning`, `.badge-mono`, `.badge-dot` | Labels (use Badge) |
| `.chip` | Monospace chip (ToolChip) |
| `.callout`, `.callout-note`, `.callout-warning`, `.callout-success` | Asides (use Callout) |
| `.glow` | Subtle radial violet glow behind a dark section |
| `.prose` | Long-form text (use Prose) |
| `.faq` | Question list (use FAQ) |
| `.signin-btn`, `.signin-btn-sm`, `.signin-btn-full` | The "Sign in" button (use SignInButton) |
| `.code-block`, `.terminal` | Code and session surfaces (CodeBlock, Terminal) |
| `.skip-link`, `.crumbs`, `.crumb-strip` | Layout internals |

A global rule underlines links that sit directly in a paragraph, a definition or a table cell (or in a `span` directly inside a paragraph or cell), and in the lists of articles and FAQ answers, unless they carry a class. Give a link a class only when it is not part of a sentence (`.link-arrow`, a card title).

Tailwind extras: `max-w-wrap` (75rem), `max-w-prose` (42rem), `rounded-card` (1rem). Use Tailwind utilities for layout (grid, flex, gap, spacing, responsive variants).

Tailwind keeps only class names it can find literally in `src/`. Never build a class name from pieces (`` `btn-${variant}` ``): map props to complete class names (see `Button.astro`), or add the class to `safelist` in `tailwind.config.mjs`.

Scoped `<style>` in a component reaches child components only if the child passes its attributes through (`Icon`, `Badge` and `Logo` do). Otherwise use `:global()` inside a scoped selector, as `FeatureList` does for `code`.

`src/styles/landing.css` holds the styles of the landing page for ads and loads on that page only. Its classes start with `lp-`. It is plain CSS: `@apply` and `@layer` do not work there. The band of tools keeps its `lp-` classes in its own component, `landing/ToolMarquee.astro`, because the home page shows it too.

Motion: hover transitions only, no scroll animations; everything respects `prefers-reduced-motion`. Two pages differ. The landing page for ads moves as a whole: see [The landing page for ads](#the-landing-page-for-ads). The home page shows one part of it, the band of tools under its hero (`landing/ToolMarquee`), with the button "Pause motion". Nothing else on the home page moves by itself: the ring in the button of the demo turns only while the demo waits for an answer. Focus: the global `:focus-visible` ring (violet, 2px); never remove it.

## Before you call a page done

- [ ] The h1 and title contain the primary keyword; the SEO entry's `updated` date is today if the content changed
- [ ] Every claim is true in the product's code today, or the page says that the part is unfinished; no dashes; no invented numbers, names or quotes
- [ ] The page links to its hub and 2 to 4 related pages with descriptive text; hubs link every spoke
- [ ] Structured data added with the helpers, only where true
- [ ] `npm run check` and `STRICT=1 npm run build` pass, and the page reads well at 390px and 1440px
