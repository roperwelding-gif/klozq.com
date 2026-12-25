// SEO entries for company, FAQ, legal and utility pages. Keys are routes with the trailing slash
// ('/' and '/404' excepted). Titles are written WITHOUT the " · {SITE.name}"
// suffix: the build adds it to titles that do not name the product. The rules
// for every field are in types.ts.
import { FREE_CREDITS, SITE } from '../site';
import type { SEOMap } from './types';

const N = SITE.name;

export const companySEO: SEOMap = {
  '/faq/': {
    title: `${N} FAQ about your CRM, your data, setup and price`,
    description: `What ${N} does, which CRMs and AI agents it works with, where your data is, how you make an account, what credits cost and what the beta means.`,
    primaryKeyword: `${N} FAQ`,
    keywords: ['hosted service', 'MCP clients', 'data access', 'pricing', 'robots.txt'],
    section: 'FAQ',
    linkText: 'FAQ',
    llms: `19 questions with short answers. They cover what ${N} does, which CRMs and agents it works with, how you hear about changes, what is stored and who can see it, who runs ${N}, how to make an account, what you need to start, what credits cost and what the beta means`,
    og: 'Your CRM, your data, setup and price',
    updated: '2026-12-24',
  },
  '/about/': {
    title: `About ${N}, GTM sales software built for AI agents`,
    description: `${N} gives AI agents the tools to find, research and watch companies on the web. Read who runs it, why we're building it and where the beta stands.`,
    primaryKeyword: `about ${N}`,
    keywords: ['agent-first software', 'lead intelligence', 'open beta'],
    section: 'About',
    linkText: 'About',
    llms: `what ${N} is, why we're building it, what we stick to (we don't store your leads, you can check the source, we only read public pages, scores come with reasons), who runs it and where it stands. ${SITE.stage} and is a hosted service`,
    og: `About ${N}`,
    updated: '2026-12-24',
  },
  '/privacy/': {
    title: `${N} privacy policy for this website and your account`,
    description: `The ${N} privacy policy says what this website and your account keep about you, who handles it, how long it's kept and how to have it deleted.`,
    primaryKeyword: `${N} privacy policy`,
    section: 'Legal',
    linkText: 'Privacy policy',
    llms: `what this website and an account in the app keep, who handles it, how long it's kept and your rights. It covers the addresses from the beta waitlist, which is closed, and one section says what the ${N} service keeps`,
    og: `${N} privacy policy`,
    updated: '2026-12-25',
  },
  '/terms/': {
    title: `${N} terms of use for the website, accounts and credits`,
    description: `The ${N} terms of use cover this website, your account and the credits you buy. They say what we don't promise and what you're responsible for.`,
    primaryKeyword: `${N} terms of use`,
    section: 'Legal',
    linkText: 'Terms of use',
    llms: 'terms for using this website, for an account that anybody can make and for the beta, which is still in development and provided as is, with no promise that it will be available, complete or without errors. They also cover buying credits, your responsibilities, fair use, trademarks, links, liability and changes',
    og: `${N} terms of use`,
    updated: '2026-12-24',
  },
  '/bot/': {
    title: 'The klozqBot web crawler and how to block it in robots.txt',
    description: `klozqBot is the web crawler of ${N}. Read which robots.txt lines keep it off your website, how it visits a page and what happens to the text it reads.`,
    primaryKeyword: 'klozqBot',
    section: 'Our web crawler',
    linkText: 'klozqBot, our web crawler',
    llms: 'how website owners can recognize klozqBot in their logs and block it in robots.txt, how it visits a site and what happens to a page it reads. Inside a crawl, a scraping service fetches the pages and follows robots.txt under its own name, which we give on request',
    og: 'The klozqBot web crawler',
    updated: '2026-12-24',
  },
  '/sign-in/': {
    title: `Sign in to ${N} with a code we send to your email`,
    description: `Sign in to ${N} with a code we email you, and there's no password. Anybody can make an account, and you buy credits in the app when you need them.`,
    section: SITE.status,
    og: `Sign in to ${N}`,
    noindex: true,
  },
  '/create-account/': {
    title: `Create your ${N} account with only your email address`,
    description: `Anybody can make a ${N} account, without an invitation. With an account you connect Claude or another agent, buy credits and see how much you have used.`,
    section: SITE.status,
    og: `Create your ${N} account`,
    noindex: true,
  },
  // The landing page for ads. It is noindex so that it takes no search term
  // from the home page: people reach it from an ad, never from a search. Its
  // link preview names the offer for new accounts, while OFFER in site.ts is set.
  '/find-leads/': FREE_CREDITS
    ? {
        title: `New users get ${FREE_CREDITS} to find leads`,
        description: `With ${N}, your AI agent finds companies that fit, scores each one with reasons and adds the ones you pick to your CRM. New users get ${FREE_CREDITS}.`,
        section: 'Find leads with your AI agent',
        og: `New users get ${FREE_CREDITS}`,
        noindex: true,
      }
    : {
        title: `Find leads with your AI agent and ${N}, for any CRM`,
        description: `Connect ${N} to Claude or another AI agent. It finds companies that fit, scores each one with reasons and adds the ones you pick to your CRM.`,
        section: SITE.status,
        og: 'Find leads with your AI agent',
        noindex: true,
      },
  '/404': {
    title: 'Page not found, or moved to a different address',
    description: `This page doesn't exist or has moved. Start from the home page, look at the features, or read how ${N} helps AI agents find leads on the web.`,
    section: 'Not found',
    og: 'Page not found',
    noindex: true,
  },
};
