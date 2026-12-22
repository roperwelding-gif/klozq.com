# Components and conventions

Everything a page needs is in `src/components/`, `src/layouts/`, `src/data/` and `src/lib/`. The shared pieces sit directly in `src/components/` and are documented one by one below. Each group of pages also has a folder of its own there (`core/`, `features/`, `integrations/`, `usecases/`, `blog/`, `company/`): see [Page-group components](#page-group-components). Build pages from these pieces; if something is missing, add a component (and a line in this file) rather than one-off markup in a page.

Imports use the `~/` alias for `src/`:

```astro
---
import BaseLayout from '~/layouts/BaseLayout.astro';
import Section from '~/components/Section.astro';
import { SITE } from '~/data/site';
---
```

## Ground rules

- **One layout.** Every page renders inside `BaseLayout` (posts inside `PostLayout`, which wraps it). Never add `<main>`, `<header>`, `<footer>`, `<html>` or `<head>` content in a page.
- **One `<h1>`**, from `PageHero` (or `PostLayout`). It must contain the page's primary keyword from its SEO entry. Then `h2` per section (`Section title`), `h3` inside. Never skip a level.
- **Links** are root-relative and end with `/`: `/features/lead-sourcing/`, `/tools/#scrape_page`. Link text says where it goes ("Read the get-started guide", not "click here"). Every page links to its hub and 2 to 4 related pages; hubs link every spoke.
- **The name** is `SITE.name` (in copy: `` `${SITE.name} finds...` ``), never the literal. Machine identifiers use `SITE.slug`; env var examples use `ENV_PREFIX` (`KLOZQ_API_KEY`).
- **Next to any CRM, never one itself.** klozq has no CRM and keeps no leads. The reader connects klozq and their own CRM to the same agent; the agent checks who is already in the CRM, klozq finds the ones who are not, and the agent writes the good ones into the CRM. klozq never connects to the CRM. Say "companies" and "people". CRM names are plain text, never logos, and never "partner" or "official". Example sessions show the CRM's side as calls named `your CRM: search`, `your CRM: create` and `your CRM: note`.
- **Scraping and crawling are klozq features.** Name Firecrawl, which loads the pages that need a browser, only on `/privacy/`, `/security/`, `/bot/` and in `/llms.txt`. Elsewhere, do not claim that klozq built or runs the browsers either.
- **"Live" means read at the moment the agent asks.** True for `fetch_page`, `scrape_page`, the pages of a crawl while it runs, `analyze_company`, the homepages that `find_companies` reads, and `run_monitor`. Not for `web_search` (a search index), `map_site` (a quick list), `list_signals` (the last check of a monitor, kept for 90 days), `read_snapshot` (a copy, up to 30 days old) and `find_emails` (a lookup): there, say how old it can be. Never promise "real time", "instant" or "always up to date", and give no speed in seconds. Live web intelligence is what the five jobs are built on, not a sixth job: five stays five.
- **A hosted service.** Its makers build it and run it on AWS. Readers get an API key and two addresses, and connect over MCP or REST. Never write an install, deploy or AWS step for them, never say that data stays in their own account or that nobody else can reach it, and never print the service's hostname (examples use `$API_URL` and `$MCP_URL`). Say "runs on AWS", never "powered by AWS" or "AWS partner", and give no region, uptime figure or SLA.
- **A beta whose first group is full.** Nobody uses klozq yet. Take the state from `SITE.status` and `SITE.stage`, and what the site says about the full list from `BETA`, all in `src/data/site.ts`. The one call to action is "Join the waitlist": `WaitlistButton`, or the form in `CTABand`. What people get is an invite by email when more spots open. Promise no spot, date or order, and say nothing about customers, users or how many people wait.
- **Claims:** nothing is "free". No customers, logos, testimonials, metrics, prices, ratings, certifications or partnerships. Claude: "works with Claude", never endorsement. Only claims that the product's code supports. Its docs speak to the people who run klozq, so never copy a deploy step, a setting or an AWS cost from them.
- **Wording:** see [Copy rules](#copy-rules).
- **Tones** alternate down a page: a dark `PageHero`, then `light` and `muted` sections, an occasional `dark` band, and the `CTABand` (dark) last.
- **No inline scripts.** Behavior goes in `src/scripts/*.ts`, imported from a component's `<script>` tag (Astro bundles it into an external file). Pass configuration through `data-` attributes. JSON-LD goes through the schema helpers.
- **No third-party resources** (fonts, images, scripts, embeds). Images go in `public/` or next to the page with `width`, `height` and `alt`.

## Copy rules

The owner wants short, plain text that does not read as if a machine wrote it.

- **Say it once.** Every fact has one page. Other pages give one short sentence and a link, or leave it out. How agent, klozq and CRM work together: `/how-it-works/`. The CRM: `/integrations/crm/`. What is stored: `/security/` and `/privacy/`. robots.txt, LinkedIn and logins: `/features/web-scraping/`. Keys and scopes: `/integrations/` and `/tools/`. The beta: `/beta/` and the closing band.
- **Normal sentences,** mostly 8 to 18 words and never above 25. No fragments for effect. Contractions are fine.
- **Headings name the subject** in one to seven words that a customer would search for. No slogans, no wordplay. Questions only in the FAQ. No small label above a heading, except "Exclusive beta" on the home page and `/beta/`.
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
2. **SEO entry.** Add (or update) the route in the right group file: `src/data/seo/core.ts` (home, how it works, get started), `security.ts`, `features.ts`, `integrations.ts` (includes `/tools/`), `use-cases.ts`, `blog.ts` or `company.ts` (FAQ, about, the beta waitlist, legal, utility pages). Fields (see `src/data/seo/types.ts`):
   - `title`: the full `<title>` must be 50 to 60 characters and contain `primaryKeyword`. The suffix " · klozq" is added unless the title already names klozq
   - `description`: 140 to 155 characters, unique, with a reason to click
   - `primaryKeyword`: unique across the site (record it in `src/data/seo/KEYWORDS.md`)
   - `section` (share-card eyebrow), `og` (share-card headline, at most 60 characters), `linkText` and `llms` (its line in `/llms.txt`), `updated` (YYYY-MM-DD; change it when the content really changes)
3. **The page.** Create `src/pages/<route>.astro`. For a blog post, add its metadata to `src/data/posts.ts` and write the article inside `PostLayout`.

   ```astro
   ---
   import BaseLayout from '~/layouts/BaseLayout.astro';
   import PageHero from '~/components/PageHero.astro';
   import Section from '~/components/Section.astro';
   import FeatureList from '~/components/FeatureList.astro';
   import RelatedLinks from '~/components/RelatedLinks.astro';
   import CTABand from '~/components/CTABand.astro';
   import WaitlistButton from '~/components/WaitlistButton.astro';
   import { SITE } from '~/data/site';
   import { getSEO } from '~/data/seo';
   import { techArticle } from '~/lib/schema';

   const route = '/get-started/';
   const seo = getSEO(route);
   const h1 = `Get started with ${SITE.name}: from an API key to your first scored lead`;
   ---

   <BaseLayout jsonLd={techArticle({ route, headline: h1, description: seo.description, dateModified: seo.updated! })}>
     <PageHero
       title={h1}
       lead="There is nothing to install. An API key and two addresses come with your invite."
     >
       <WaitlistButton />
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
   - Add structured data with the helpers in `src/lib/schema.ts` (below). Only what is true. A `headline` is the page's h1, word for word.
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

The page shell: `<head>` (via `SEO`), font preloads, icons, manifest, theme color, skip link, `Nav`, `<main id="main">` with the breadcrumb strip, `Footer`. With `PUBLIC_GTM_ID` set it also asks about cookies (`CookieConsent.astro`), and `Footer` shows "Cookie settings".

| Prop | Type | Default | Notes |
|---|---|---|---|
| `route` | `string` | from the URL | SEO route, e.g. `'/features/'` |
| `seo` | `Partial<PageSEO>` | none | Overrides merged over the route's SEO entry (rarely needed) |
| `jsonLd` | `JsonLd \| JsonLd[]` | none | Page-level structured data. Organization is always added; WebSite on home; BreadcrumbList on indexable pages except home |
| `breadcrumbs` | `Crumb[] \| false` | from `nav.ts` | Override the trail, or `false` to hide it. Never shown on home |
| `crumbsTone` | `'dark' \| 'light' \| 'muted'` | `'dark'` | Match the first section under it |
| `article` | `{ published, modified, section? }` | none | `article:*` meta tags (PostLayout sets it) |

```astro
<BaseLayout jsonLd={collectionPage({ route: '/features/', name: 'Features', description: seo.description })}>
  ...sections...
</BaseLayout>
```

### PostLayout (`src/layouts/PostLayout.astro`)

Blog posts: dark hero with category badge, date, reading time, `<h1>` (the post title) and standfirst; the article in `Prose`; related posts; `CTABand`. Adds BlogPosting JSON-LD (author and publisher = the Organization, image = the post's share card) and `article:*` meta. Metadata comes from `src/data/posts.ts`, SEO from `src/data/seo/blog.ts`.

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

Inside a post, headings start at `h2`. Plain HTML gets the `prose` styles; components such as `CodeBlock`, `Callout` and the ones in `blog/` work too. A post shows an update date only when `updated` differs from `date`, so change `updated` only when the content really changed.

## Page structure

### PageHero

The top section and the page's only `<h1>`. Dark by default.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string` | none | The h1 text; must contain the primary keyword. Or use the `title` slot for rich content |
| `eyebrow` | `string` | none | Small label above. Home and `/beta/` only |
| `lead` | `string` | none | Paragraph under the h1 |
| `tone` | `'dark' \| 'light' \| 'muted'` | `'dark'` | Set `crumbsTone` on BaseLayout to match |
| `size` | `'lg' \| 'md'` | `'md'` | `lg` = display size (home and `/beta/` only) |
| `align` | `'left' \| 'center'` | `'left'` | Centered only without an aside |
| `glow` | `boolean` | `true` when dark | Subtle violet glow |
| `class` | `string` | none | |

Slots: default = actions (Buttons), `aside` = right column (Terminal, CodeBlock, diagram), `meta` = a line under the actions, `title` = rich h1 content.

```astro
<PageHero title={`Claude Code lead generation with ${SITE.name}`} lead="One command adds the MCP server.">
  <WaitlistButton />
  <Button href="/tools/" variant="secondary">Browse the tool reference</Button>
  <CodeBlock slot="aside" code={`claude mcp add --transport http ${SITE.slug} "$MCP_URL" --header "Authorization: Bearer $${ENV_PREFIX}_API_KEY"`} />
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
| `cols` | `2 \| 3 \| 4` | `3` | |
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
| `class` | `string` | none | |

Slot: default = body.

### CTABand

The closing dark band with the waitlist form, so that people can join from any page. It takes no props and is the same everywhere: the words are `BETA` in `src/data/site.ts`. Use it once, as the last section. Not on `/beta/`, which has the form at the top, and not on the legal pages, `/bot/`, `/thanks/` and the 404 page.

```astro
<CTABand />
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

Highlighted code (Astro `<Code>`, themed by CSS variables) with a language label and a copy button that appears only where the Clipboard API works.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `code` | `string` | required | Trimmed before rendering |
| `lang` | `string` | `'bash'` | Shiki id: `bash`, `json`, `ts`, `http`, `yaml`, `python`, `text` |
| `label` | `string` | readable name of `lang` | |
| `title` | `string` | none | File name or context before the label |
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

### ArchitectureDiagram

The service at a glance, in plain HTML (reflows on phones, reads in order): the reader's agents and CRM, MCP or REST, klozq on AWS (API Gateway, API Lambda, DynamoDB, S3, SQS, scheduled workers, the 10-minute monitor schedule, one tenant per customer), the public web. Used on `/how-it-works/` only.

| Prop | Type | Default |
|---|---|---|
| `caption` | `string` | "A simplified view. klozq takes care of everything in the middle. Your agent and your CRM stay yours." |
| `class` | `string` | none |

```astro
<ArchitectureDiagram />
```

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

The tool reference table from `src/data/tools.ts`: name, purpose, scopes and hints. Each row has `id=<tool name>`, which is what ToolChip links land on. Tools listed in `src/data/status.ts` carry a "Still being finished" mark. Columns keep the same widths from one group to the next; rows stack into blocks on phones.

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

### WaitlistButton

The call to action: a link to `SITE.waitlistPath` with a fixed label, "Join the waitlist", and an arrow on a darker square. It counts as the primary button of its group, so put it first and give the others `variant="secondary"`. The submit button of `WaitlistForm` is the same component.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | `'md' \| 'sm'` | `'md'` | `sm` is for the header |
| `full` | `boolean` | `false` | As wide as the space it stands in, and a little higher |
| `submit` | `boolean` | `false` | Only for `WaitlistForm`: starts disabled, and its script switches it on |
| `class`, `data-*` | | | Passed through |

```astro
<WaitlistButton />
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

Names: arrow-right, arrow-up-right, chevron-down, chevron-right, check, close, menu, copy, external, link, search, info, help, alert, check-circle, ban, home, grid, loop, cloud, shield, pulse, target, layers, radar, compass, database, plug, terminal, window, code, braces, wrench, users, user, workflow, briefcase, book, file, key, lock, globe, eye-off, bell, clock, history, list, mail, trash, calendar, fingerprint, gateway, bolt, bucket, queue, events, agent. Add new ones to `ICONS` in the same style (24 grid, round caps and joins, no fills).

```astro
<Icon name="shield" size={22} />
```

### Logo and Mark

`Logo`: the white lightning bolt plus the live-text wordmark from `SITE.name` (the bolt takes the heading color on light backgrounds). Props: `href` (`'/'`, or `null` for a plain lockup), `size` (`'sm' | 'md' | 'lg'`, default `'md'`), `class`. `Mark`: the lightning bolt alone (`src/lib/mark.mjs`). Props: `size` (px, default 28), `background` (`'rounded'` violet tile or `'none'`), `color` (white by default, or `'currentColor'`), `title` (accessible name; omit next to a visible wordmark), `class`. Nav and Footer already use them.

## Forms

### WaitlistForm

The waitlist form: one field, the email address, and a honeypot. Client-side validation; posts JSON to Web3Forms from `src/scripts/waitlist.ts`; success goes to `/thanks/`; errors show inline in a live region. The key comes only from `PUBLIC_WEB3FORMS_KEY` at build time; without it the form renders disabled. Without JavaScript the submit button stays disabled. In both cases a note says how to join by email. It is in the hero of `/beta/` and in every `CTABand`, so a page rarely needs one of its own. It works on light and dark sections. `/privacy/` lists what the form sends: change both together.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `id` | `string` | `'waitlist'` | Prefix for element ids: every form on a page needs its own (`CTABand` uses `cta`) |
| `class` | `string` | none | |

```astro
<PageHero title="..."><WaitlistForm slot="meta" /></PageHero>
```

## Site chrome (used by the layouts)

- **Nav** (`route`): sticky dark header. Dropdowns from `MENUS` in `nav.ts` (Product, Integrations, Use cases), plain links from `TOP_LINKS` (Blog, FAQ), the waitlist button (not on `/beta/` and `/thanks/`), active states. Without JavaScript, dropdowns open on hover and focus and "Menu" on phones links to the footer navigation; with `src/scripts/nav.ts` they become disclosure buttons and a full-screen mobile panel (aria-expanded, aria-controls, focus kept inside, Escape closes and returns focus). On phones the panel lists the menus as collapsed groups, one open at a time, with the waitlist button fixed at the bottom. Keep it that way: a new page goes into a menu in `nav.ts`, not into the top list.
- **Footer** (`route`): one white card on the light background: brand and one-liner, the Product and Company columns, the waitlist button with two lines from `BETA` (only on pages without a closing band: `/beta/`, `/bot/` and the 404 page), the Legal column, and a base bar with the year, `LEGAL.email`, the trademark line and the status badge. Links come from `FOOTER_COLUMNS` in `nav.ts` (three columns, six links at most each; the header lists every page). Below 768px the columns fold into `<details>` rows. `#footer-nav` is the no-JS menu target.
- **Breadcrumbs** (`trail: Crumb[]`, `class`): the visible trail. BaseLayout renders it; pages do not.
- **SEO** (`route`, `seo`, `jsonLd`, `article`): everything in `<head>` that crawlers read. BaseLayout renders it; pass `seo`/`jsonLd` to BaseLayout instead.

## Page-group components

Each folder belongs to one group of pages. Use a component from another folder when it fits, and move it up to `src/components/` once three groups share it. The comment and the `Props` at the top of each file are the reference; these tables say what is there.

**Pick a table.** Six of them grew side by side, one per group. They look alike and all stack into labelled blocks on phones. For a new page:

| You need | Use |
|---|---|
| Plain text cells, with `` `backticks` `` for code | `usecases/SpecTable` |
| Links, bold text or other HTML in the cells, or short values side by side on phones | `integrations/CompareTable` |
| ToolChips in the cells | `features/DataTable` |
| A table inside a blog post | `blog/DataTable` |
| The tool reference | `ToolTable` |

`core/SpecTable` and `company/DataTable` serve `/get-started/` and `/privacy/`. Do not add new uses.

**`core/`: how it works, get started, security**

| Component | What it is for |
|---|---|
| `JumpLinks` | "On this page" links in the `meta` slot of a `PageHero` |
| `GuideStep` | One numbered step of the get-started guide, with free content and optional tool chips |
| `SpecTable` | The get-started tables |
| `LoopLanes`, `RoleSplit` | The three parties (the agent, klozq and the reader's CRM), step by step or at a glance |
| `AccessKit` | What comes with an invite: two addresses and a first API key (hero of `/get-started/`) |

**`features/`: the feature pages**

| Component | What it is for |
|---|---|
| `ExampleCard` | The frame around invented data. It always carries the "Example" badge; build new illustrations on it |
| `DataTable`, `SpecGrid` | Reference table with ToolChips (`compact` puts the cells of a row side by side on phones, without labels); short term and definition pairs |
| `CallPanels`, `EvidenceList` | Steps in order, with the tools or the CRM that do them; a shortlist with reasons and evidence |
| `ScoreCard`, `SignalInbox`, `Battlecard`, `IncumbentMatches`, `CompanyCard` | One illustration each: ICP score, signals, battlecard, competitors in use, one company through the five jobs |
| `JobRows` | The five jobs on `/features/`. What they are built on, live web intelligence, is not a row: it has a section above them |

**`integrations/`: the guides and the tool reference**

| Component | What it is for |
|---|---|
| `Guide` with `GuideStep` | Numbered steps with text on the left and code on the right |
| `CodeTabs` | One example in several languages: tabs with JavaScript, headings without |
| `CompareTable` | Comparison and reference tables |
| `Fixes` | Troubleshooting: what you see, and what to do |
| `ClickPath`, `ConnectorFields` | A path through settings; the fields of a custom connector |
| `ConnectMap`, `KeyMeters`, `ToolDirectory` | The ways to connect, what each key preset can see, the tool groups |

**`usecases/`: the use-case pages, also used on home, get started and security**

| Component | What it is for |
|---|---|
| `SpecTable` | The default table |
| `FactList`, `CheckList`, `SplitList` | Facts with hairlines; numbered checks; two short lists side by side |
| `Prompt` | A prompt to copy (in a post, use `blog/Prompt`) |
| `RequestPath`, `TenantLanes`, `WeekPlan`, `Routine`, `ScoreCard`, `EvidenceCard` | One illustration each: a request, tenants and keys, a week, prompts by day, ICP scores, what a lead carries into the CRM |

**`blog/`: posts and the index**

| Component | What it is for |
|---|---|
| `Toc` | "On this page"; give each `h2` the matching `id` |
| `Prompt`, `DataTable` | A prompt to copy; a table that may be wider than the text |
| `FetchPath`, `SignalStacks`, `MessagePair` | One figure each |
| `PostCard` | A post on `/blog/` |

**`company/`: FAQ, about, the beta waitlist, legal**

| Component | What it is for |
|---|---|
| `NumberedRows` | Numbered clauses or rules: heading on the left, text on the right |
| `PairList` | Two lists that belong together (`usecases/SplitList` does the same job) |
| `FaqTopic`, `FactSheet` | One topic on `/faq/`; short answers in its hero |
| `ContentsNav`, `DataTable` | Contents and table of `/privacy/` |

## Data modules

| Module | What it holds | Use it for |
|---|---|---|
| `src/data/site.ts` | `SITE` (name, slug, url, host, tagline, description, logo, `sameAs: []`, `twitter: null`, `waitlistPath`, status, stage, lang, locale, themeColor, trademark), `BETA` (what the site says while the list is full), `LEGAL` (who runs the site; the owner fills it in), `VERIFICATION`, `ENV_PREFIX` | Any mention of the product, its status or its URL |
| `src/data/status.ts` | `PENDING_TOOLS`, `PENDING_MONITORS`, `isPending(name)`, `stillBeingFinished(subject, tools)`, `monitorStatus()` | Saying what is not finished. See README.md, "Keeping the status notes true" |
| `src/data/nav.ts` | `NAV` (every route: label, group, blurb, icon, parent), `MENUS`, `TOP_LINKS`, `FOOTER_COLUMNS`; helpers `navItem`, `hasNavItem`, `groupItems`, `spokesOf`, `crumbsFor`, `isCurrent`, `menuLabel` | Hub pages (`spokesOf('/features/')`), link labels, related links |
| `src/data/seo/` | `types.ts` (`PageSEO`), `core.ts`, `security.ts`, `features.ts`, `integrations.ts`, `use-cases.ts`, `blog.ts`, `company.ts`, merged by `index.ts`, which exports `seo`, `getSEO`, `canonicalFor`, `indexableRoutes`, `updatedFor`, `isNoindex`, `routeFromPath`, `fullTitle`, `ORG_ID`, `orgRef`, `breadcrumb`, `validateSEO`, the length limits; `KEYWORDS.md` | Titles, descriptions, keywords; `getSEO(route).description` for structured data |
| `src/data/tools.ts` | `TOOLS` (19, with scopes, hints, group, purpose), `TOOL_GROUPS`, `PROMPTS` (5), `SCOPES`, `SCOPE_PRESETS`, `HINTS`; helpers `tool`, `toolsInGroup`, `toolAnchor`, `toolsByScopeSet` | Anything that names a tool, scope or prompt. Never type tool facts by hand |
| `src/data/posts.ts` | `POSTS` (slug, title, excerpt, standfirst, category, date, updated, `readMinutes`, related), `post`, `postPath`, `postsByDate` | Blog index and post pages |
| `src/data/llms.ts` | Narrative blocks for `/llms.txt` | Keep in step when the offering changes |

## Helpers

| Module | Exports |
|---|---|
| `src/lib/schema.ts` | `organization()`, `website()` (added by SEO), `breadcrumbList(trail)` (added by BaseLayout), `softwareApplication({ route?, description? })`, `faqPage(items, route?)` (or `<FAQ schema>`), `blogPosting(...)` (PostLayout), `collectionPage({ route, name, description, items? })` for hubs, `itemList(items)` for lists of routes, `techArticle({ route, headline, description, dateModified, image?, proficiencyLevel? })` for guides and reference pages, `absoluteUrl`, `ldJson`, type `JsonLd` |
| `src/lib/og.ts` | Share cards: `ogCardFor(route)` (`path`, `alt`, size), `slugFor`, `OG_WIDTH`, `OG_HEIGHT`. Cards render automatically for every SEO route |
| `src/lib/text.ts` | `rich(text)` (escape, backticks to `<code>`), `escapeHtml`, `slugify` |
| `src/lib/types.ts` | `TerminalLine`, `FeatureItem`, `Step`, `FAQItem` |
| `src/lib/icons.ts` | `ICONS`, `IconName`, `hasIcon` |
| `src/lib/mark.mjs` | `markSvg`, `markGlyph`, `MARK_COLORS`: the brand mark for components, share cards and `npm run icons` |

Typical structured data per page type:

```ts
softwareApplication()                                    // home (already there)
collectionPage({ route, name, description, items: itemList(spokesOf(route).map((i) => ({ name: i.label, path: i.path }))) }) // hubs
techArticle({ route, headline, description, dateModified })  // guides and reference pages; headline = the h1
faqPage(items, '/faq/')                                  // or <FAQ schema items={items} /> on /faq/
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
| `.eyebrow` | Small monospace upper-case label in the accent color (home, `/beta/` and contents lists) |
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
| `.waitlist-btn`, `.waitlist-btn-sm`, `.waitlist-btn-full` | The waitlist button (use WaitlistButton) |
| `.input`, `.field-error`, `.form-status` | Form controls (WaitlistForm) |
| `.code-block`, `.terminal` | Code and session surfaces (CodeBlock, Terminal) |
| `.skip-link`, `.crumbs`, `.crumb-strip` | Layout internals |

A global rule underlines links that sit directly in a paragraph, a definition or a table cell (or in a `span` directly inside a paragraph or cell), and in the lists of articles and FAQ answers, unless they carry a class. Give a link a class only when it is not part of a sentence (`.link-arrow`, a card title).

Tailwind extras: `max-w-wrap` (75rem), `max-w-prose` (42rem), `rounded-card` (1rem). Use Tailwind utilities for layout (grid, flex, gap, spacing, responsive variants).

Tailwind keeps only class names it can find literally in `src/`. Never build a class name from pieces (`` `btn-${variant}` ``): map props to complete class names (see `Button.astro`), or add the class to `safelist` in `tailwind.config.mjs`.

Scoped `<style>` in a component reaches child components only if the child passes its attributes through (`Icon`, `Badge` and `Logo` do). Otherwise use `:global()` inside a scoped selector, as `FeatureList` does for `code`.

Motion: hover transitions only, no scroll animations; everything respects `prefers-reduced-motion`. Focus: the global `:focus-visible` ring (violet, 2px); never remove it.

## Before you call a page done

- [ ] The h1 and title contain the primary keyword; the SEO entry's `updated` date is today if the content changed
- [ ] Every claim is true in the product's code today, or the page says that the part is unfinished; no dashes; no invented numbers, names or quotes
- [ ] The page links to its hub and 2 to 4 related pages with descriptive text; hubs link every spoke
- [ ] Structured data added with the helpers, only where true
- [ ] `npm run check` and `STRICT=1 npm run build` pass, and the page reads well at 390px and 1440px
