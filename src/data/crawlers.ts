// The crawlers that /robots.txt welcomes by name. src/pages/robots.txt.ts turns
// this list into the file, and scripts/check-seo.mjs reads the built file.
//
// Every crawler may read every page, named here or not. The first group of the
// file is `User-agent: *` with `Allow: /`, and every group below it holds the
// same rule. The names are here for three reasons:
//   - A crawler that finds a group with its own name follows that group and
//     no other one. With the same rule in every group, that never matters.
//   - A few crawlers do not read the `*` group at all (the ad crawlers of
//     Google) or count only a welcome that names them.
//   - People and audit tools look for a name to see that a crawler is let in.
//
// A name belongs here when
//   1. the company that runs the crawler gives this name for robots.txt in
//      its own documentation, spelled as here,
//   2. the crawler is in use, and
//   3. it reads robots.txt for at least part of its work.
// Some names stay although point 1 or point 3 does not hold for them, or is
// not proven:
//   - ChatGPT-User, Perplexity-User, meta-externalfetcher, Amzn-User and
//     Kimi-User fetch a page for one person, and their companies say that
//     robots.txt may not apply then,
//   - Slack says that Slackbot-LinkExpanding does not follow robots.txt,
//   - for Discordbot, LinkedInBot, MicrosoftPreview and OAI-AdsBot we found
//     no statement of the company on robots.txt.
// A line for them costs nothing, and people and audit tools look for these
// names.
//
// The list is a choice, not a full register. A crawler that meets the three
// points and is not named here gets the first group, which holds the same
// rule.
//
// Left out on purpose:
//   - names that are retired or that no company documents (SemrushBot-SA,
//     SemrushBot-CT, SemrushBot-BM, SemrushBot-SEOAB, spbot, anthropic-ai,
//     Claude-Web, ia_archiver, msnbot, FacebookBot),
//   - marks in a User-Agent that robots.txt does not steer (Claude-Agent,
//     Google-Agent, Google-GeminiNotebook),
//   - the crawlers of companies that work for this product (the providers
//     listed in src/data/api/reference.ts), and the crawlers that a cloud
//     host runs for its customers. The website does not name those companies,
//     and the first group lets their crawlers in. Amazonbot, Amzn-SearchBot
//     and Amzn-User stay: they work for Amazon's own search, assistant and AI
//     models, Amazonbot has been named here from the start, and a name on
//     this list says nothing about where the product runs.
//
// Never give one group a rule of its own. A group with a name replaces the `*`
// group for that crawler, so a `Disallow` in only one of them would hold for
// some crawlers and not for others. check-seo fails the build when a group
// holds anything but `Allow: /`.

export interface CrawlerGroup {
  /** The comment line above the group. Plain ASCII, no colon and no `#`. */
  title: string;
  /** One `User-agent` line each, spelled as the operator spells the name. */
  agents: readonly string[];
  /**
   * True for the one group of names with digits, dots or spaces. RFC 9309
   * allows only letters, `-` and `_` in a name, and Google's parser cuts a name
   * at the first other character. These crawlers ask for the name as it is, so
   * they stand together in the last group, away from the names that follow
   * the grammar.
   */
  loose?: boolean;
}

export const CRAWLER_GROUPS: readonly CrawlerGroup[] = [
  {
    title: 'Search engines and their other crawlers',
    agents: [
      'Googlebot',
      'Googlebot-Image',
      'Googlebot-Video',
      'Googlebot-News',
      'Google-InspectionTool',
      'GoogleOther',
      'GoogleOther-Image',
      'GoogleOther-Video',
      'Storebot-Google',
      'bingbot',
      'DuckDuckBot',
      'Applebot',
      // Most robots of Yandex read a group named Yandex. YandexBot is its main robot.
      'Yandex',
      'YandexBot',
      'YandexImages',
      'Baiduspider',
      // Naver.
      'Yeti',
      'Daum',
      'SeznamBot',
      'PetalBot',
      'coccocbot',
      'QwantBot',
      'MojeekBot',
      'Kagibot',
      'YepBot',
    ],
  },
  {
    title: 'AI search, assistants and agents that read a page for a person',
    agents: [
      'OAI-SearchBot',
      'ChatGPT-User',
      'Claude-SearchBot',
      'Claude-User',
      'PerplexityBot',
      'Perplexity-User',
      'DuckAssistBot',
      'meta-webindexer',
      'meta-externalfetcher',
      'MistralAI-Index',
      'MistralAI-User',
      'Amzn-SearchBot',
      'Amzn-User',
      // The answers that Yandex writes with AI.
      'YandexAdditional',
      'YandexAdditionalBot',
      'Kimi-SearchBot',
      'Kimi-User',
      'YouBot',
      'LinkupBot',
      'LinerBot',
      'ShapBot',
      // Mozilla-Tabstack reads only a group that names it.
      'Mozilla-Tabstack',
      'atlassian-bot',
      'ElevenlabsBot',
    ],
  },
  {
    title: 'AI model training',
    agents: [
      'GPTBot',
      'ClaudeBot',
      // Google-Extended and Applebot-Extended fetch nothing. They are the names
      // under which Google and Apple ask whether pages may be used for their models.
      'Google-Extended',
      'Applebot-Extended',
      'meta-externalagent',
      'Amazonbot',
      'MistralAI-Training',
      'KimiBot',
      'CogBot',
      // ByteDance calls Bytespider a search crawler. Many reports say that it
      // also gathers text for AI models.
      'Bytespider',
    ],
  },
  {
    title: 'Web archives and open indexes',
    agents: ['CCBot', 'OWLer', 'Arquivo-web-crawler'],
  },
  {
    title: 'Ad crawlers',
    agents: [
      // The three of Google do not read the `*` group.
      'AdsBot-Google',
      'AdsBot-Google-Mobile',
      'Mediapartners-Google',
      'AdIdxBot',
      'meta-externalads',
      'OAI-AdsBot',
    ],
  },
  {
    title: 'Link previews',
    agents: [
      'facebookexternalhit',
      'LinkedInBot',
      'Twitterbot',
      'Slackbot-LinkExpanding',
      'Discordbot',
      'Pinterestbot',
      'MicrosoftPreview',
    ],
  },
  {
    title: 'SEO tools and company data',
    agents: [
      'AhrefsBot',
      'AhrefsSiteAudit',
      'SemrushBot',
      'SiteAuditBot',
      'SemrushBot-BA',
      'SemrushBot-SI',
      'SemrushBot-SWA',
      'SemrushBot-OCOB',
      'dotbot',
      'rogerbot',
      'BLEXBot',
      'SERankingBacklinksBot',
      'serpstatbot',
      'SEOkicks',
      'barkrowler',
      'Oncrawl',
      'botify',
      'lumar',
      'Zoominfobot',
      'BuiltWith',
      'WappalyzerBot',
      'VelenPublicWebCrawler',
      'Diffbot',
    ],
  },
  {
    title: 'Names with digits, dots or spaces, as these crawlers ask for them',
    loose: true,
    agents: [
      'MJ12bot',
      '360Spider',
      'Sogou web spider',
      'archive.org_bot',
      'AI2Bot',
      'Screaming Frog SEO Spider',
      'HubSpot Crawler',
    ],
  },
];

/** A name as RFC 9309 writes it: letters, `-` and `_`. */
const TOKEN = /^[A-Za-z_-]+$/;
/** What a name in the loose group may hold besides that: digits, dots and single spaces. */
const LOOSE_NAME = /^[A-Za-z0-9._-]+( [A-Za-z0-9._-]+)*$/;
/** A comment line: plain ASCII without `:` and `#`, so that no parser reads a rule into it. */
const COMMENT = /^[A-Za-z0-9 ,.()'/_-]+$/;

/** True when a line can stand after `# ` in robots.txt. */
export const isRobotsComment = (line: string): boolean => COMMENT.test(line);

/**
 * What is wrong with CRAWLER_GROUPS, one sentence each. An empty list means the
 * groups are fit for robots.txt. src/pages/robots.txt.ts stops the build on
 * anything else.
 */
export function crawlerProblems(groups: readonly CrawlerGroup[] = CRAWLER_GROUPS): string[] {
  const problems: string[] = [];
  const seen = new Map<string, string>();
  groups.forEach((group, i) => {
    if (!isRobotsComment(group.title)) problems.push(`the title "${group.title}" may hold only plain letters, digits, spaces and , . ( ) ' / _ -`);
    if (group.agents.length === 0) problems.push(`the group "${group.title}" names no crawler`);
    if (group.loose && i !== groups.length - 1) problems.push(`the group "${group.title}" holds names outside the grammar and has to come last`);
    for (const agent of group.agents) {
      if (agent === '*') problems.push('"*" is the first group of the file already');
      else if (group.loose ? TOKEN.test(agent) || !LOOSE_NAME.test(agent) : !TOKEN.test(agent)) {
        problems.push(
          group.loose
            ? `"${agent}" does not belong in "${group.title}": that group is for names with a digit, a dot or a space`
            : `"${agent}" is not a name of letters, "-" and "_" only: put it in the last group`,
        );
      }
      const key = agent.toLowerCase();
      const first = seen.get(key);
      if (first) problems.push(`"${agent}" is named twice (crawlers compare names without regard to case): in "${first}" and in "${group.title}"`);
      else seen.set(key, group.title);
    }
  });
  return problems;
}
