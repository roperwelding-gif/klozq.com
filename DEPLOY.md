# Put the klozq site online

The site is a folder of ready-made pages. You keep the source on GitHub, Render builds it and serves it, and it lives at https://klozq.com. Set this up once. After that, every change you push goes online by itself.

What this guide says about Render, Namecheap, their buttons and their prices was true at the time of writing (December 2026).

1. [Before you start](#1-before-you-start)
2. [Put the site on GitHub](#2-put-the-site-on-github)
3. [Deploy it on Render](#3-deploy-it-on-render)
4. [Find the Render address](#4-find-the-render-address)
5. [Point klozq.com at the site](#5-point-klozqcom-at-the-site)
6. [Check the result](#6-check-the-result)
7. [The old waitlist](#7-the-old-waitlist)
8. [Tell the search engines](#8-tell-the-search-engines)
9. [Change the site later](#9-change-the-site-later)
10. [Email on klozq.com](#10-email-on-klozqcom)
11. [What the Render plan allows](#11-what-the-render-plan-allows)
12. [Count visitors](#12-count-visitors)
13. [Send an ad to the landing page](#13-send-an-ad-to-the-landing-page)
14. [The demo on the home page](#14-the-demo-on-the-home-page)

## 1. Before you start

You need:

- a [GitHub](https://github.com) account
- a [Render](https://render.com) account (signing in with GitHub is easiest)
- your [Namecheap](https://www.namecheap.com) login, for klozq.com
- this folder, `klozq-site`
- [Git](https://git-scm.com). On Windows, run the commands in this guide in Git Bash, which comes with it
- [Node.js 22](https://nodejs.org), only to check changes on your own computer

Then know where these three things stand:

1. **Who runs the site.** The privacy policy and the terms say "the people who run klozq", without a name. Some privacy laws, such as the GDPR, expect a legal name and a way to reach you wherever you collect personal data. Anybody can make an account in the app now, and they accept the terms when they do. When you have the name and the address, fill in `LEGAL` in `src/data/site.ts`: each field shows up on both pages once it is set, and the name and address also appear on `/about/`, in the footer and in the answer to "Who runs klozq?". Have a lawyer read both pages. Next to `LEGAL` is `FOUNDER`: its `bio` is on `/about/` and under your posts, so change it there, and add your public profiles when you want them on `/about/`. Your picture on `/about/` is `src/assets/founder.jpg`, so replace that file to change it (README.md, "The founder's picture").
2. **Anybody can make an account.** Every "Sign in" button leads to the app at `app.klozq.com`, where people make an account and buy credits. The app decides who gets in, not this site. If accounts ever go back to invitations, change the site in the same push: [README.md](README.md), "The app", lists the places.
3. **The dates.** The privacy policy and the terms show the day their text last changed. It is `updated` in `src/data/seo/company.ts`. Give a legal page a new date whenever you change what it says. A blog post has its dates in `src/data/posts.ts`, and its `updated` date a second time in `src/data/seo/blog.ts`, which the sitemap reads. Change both together: the build fails when they differ.

## 2. Put the site on GitHub

Skip this step if the site already has a repository.

1. On GitHub, create a new repository. Make it private, and leave it empty: no README, no .gitignore.
2. Open a terminal in the `klozq-site` folder and run this, with your own `OWNER` and `REPO`:

   ```bash
   git init -b main
   git add .
   git commit -m "klozq website"
   git remote add origin https://github.com/OWNER/REPO.git
   git push -u origin main
   ```

If you prefer buttons, [GitHub Desktop](https://desktop.github.com) does the same: add the folder as a local repository, then publish it.

## 3. Deploy it on Render

1. Sign in at [dashboard.render.com](https://dashboard.render.com).
2. Choose **New > Blueprint**.
3. Connect your repository. The first time, Render asks you to install its GitHub App. Give the app access to this repository.
4. Leave the Blueprint path at `render.yaml`. If Render asks for a name, any name will do.
5. Look over the plan: one static site named `klozq`, 5 environment variables, 12 header rules and 12 redirects. There is nothing to fill in here.
6. Click **Deploy Blueprint**, open the `klozq` site and follow the log. A good build ends with a line like this:

   ```
   check-seo: 68 indexed pages, 72 html files, 68 share cards. OK
   ```

There is also a link that opens the same screen. Fill in your repository:

```
https://render.com/deploy?repo=https://github.com/OWNER/REPO
```

For a private repository, it works for people whose Render account can reach the repository through the Render GitHub App.

Do not use **New > Static Site**. Render then ignores `render.yaml`, and the site goes online without its security headers and its redirects.

If a build fails, the log names the page and the problem. After the first deploy, a failed build never takes the site down: the last good version stays online.

## 4. Find the Render address

It is at the top of the site's page in Render: `https://klozq.onrender.com` if that name was available. If not, Render adds a few characters, for example `https://klozq-ab12.onrender.com`. It is fixed when the site is created; renaming the service later does not change it.

You need it for one record in step 5. Nothing else depends on it: the site's own links, sitemap and link previews all use klozq.com (`SITE_URL` in `render.yaml`).

## 5. Point klozq.com at the site

Do it in this order. If the DNS points at Render before the domain is on your site there, someone else could claim it on theirs.

1. In Render, open the `klozq` site and go to **Settings > Custom Domains**. Add `klozq.com`. Render adds `www.klozq.com` by itself and sends it to `klozq.com`. Render now shows the values to use.
2. In Namecheap, open **Domain List**, click **Manage** next to klozq.com, and open **Advanced DNS**. Under **Host Records**, delete the parking records that came with the domain (a `www` record that points to `parkingpage.namecheap.com`, and a URL redirect on `@`), and any AAAA records.
3. Add two records:

   | Type | Host | Value | TTL |
   |---|---|---|---|
   | A Record | `@` | The IP address Render shows (`216.24.57.1` at the time of writing) | Automatic |
   | CNAME Record | `www` | Your Render address without `https://`, for example `klozq.onrender.com` | Automatic |

4. Back in Render, click **Verify** next to each domain. It can take from a few minutes to a few hours. The certificate for https follows by itself.
5. Optional, once klozq.com works with https: switch off the onrender.com address in the same place, so that the site has one address. It then answers 404 there. You can switch it back on.

The mail for klozq.com has records of its own on the same page (step 10). They and the two above do not affect each other.

## 6. Check the result

First click around on https://klozq.com: the menu, a few pages, `/tools/`, a blog post, all on a phone too. Then click **Sign in**. It should open the sign-in page of the app at `app.klozq.com`, where a new email address starts an account.

Then run these in a terminal:

```bash
SITE=https://klozq.com

curl -sI $SITE/ | head -1
curl -sI $SITE/tools/ | head -1
curl -sI $SITE/no-such-page/ | head -1
curl -sI $SITE/ | grep -iE 'content-security|strict-transport|x-content|x-frame|referrer|permissions|set-cookie'
curl -s $SITE/sitemap.xml | grep -o '<loc>' | wc -l
curl -s $SITE/ | grep -o '<link rel="canonical"[^>]*>'
curl -s $SITE/robots.txt | tail -1
curl -sI $SITE/llms.txt | head -1
curl -sI https://www.klozq.com/ | grep -i '^location'
curl -sI $SITE/self-hosting/ | grep -i '^location'
curl -sI $SITE/beta/ | grep -i '^location'
curl -sI $SITE/.well-known/security.txt | head -1
curl -s $SITE/robots.txt | grep -ci '^disallow'
curl -sI $SITE/.well-known/api-catalog | grep -i '^content-type'
curl -sI $SITE/ | grep -i '^link:' | grep -o 'rel="[^"]*"'
curl -sI $SITE/auth.md | grep -i '^content-type'
```

| Command | What you want to see | If not |
|---|---|---|
| 1 and 2 | `HTTP/2 200` | The deploy has not finished, or the domain is not verified yet (step 5). To test before the DNS works, put your onrender.com address in the first line |
| 3 | `HTTP/2 404` | Look under **Redirects/Rewrites** in Render: there should be only the redirects from `render.yaml`. A missing page has to answer 404, or search engines list pages that do not exist |
| 4 | Six lines, and no `set-cookie` | No lines: the site was not created from the Blueprint (step 3). A `set-cookie` line: the privacy policy says that there are no cookies until a visitor accepts them, so correct that page |
| 5 | `68`, the number of indexed pages in the build log of step 3 | The build is old or incomplete |
| 6 and 7 | `https://klozq.com` | `SITE_URL` in `render.yaml` holds another address |
| 8 | `HTTP/2 200` | As for 1 and 2 |
| 9 | `https://klozq.com/` | `www.klozq.com` is not verified in Render yet |
| 10 and 11 | An address that ends in `/get-started/` | The redirects in `render.yaml` did not reach Render: look under **Redirects/Rewrites** |
| 12 | `HTTP/2 200` | The host does not serve the folder `.well-known`. Scanners still find the same text at `/security.txt`. Link to that address in `src/pages/security.astro` and `src/pages/llms.txt.ts`, where they now use `SECURITY_TXT_PATH` |
| 13 | `0` | A `robots.txt` that keeps crawlers out is online. If it is the old one, the change is not on `main` yet or its build failed. A failed build leaves the last good version online, so look at the deploy log in Render. If something added lines to the new one, see step 8 |
| 14 | `content-type: application/linkset+json`, with a `profile` behind it | Another type: the header rules in `render.yaml` did not reach Render. Look under **Settings > Headers** |
| 15 | Four lines: `api-catalog`, `service-desc`, `service-doc` and `describedby` | The `Link` rule for the path `/` in `render.yaml` did not reach Render: look under **Headers** |
| 16 | `content-type: text/markdown; charset=utf-8` | The header for `/auth.md` in `render.yaml` did not reach Render: look under **Headers**. No line, or `text/html`: the build with `/auth.md` is not online yet |

## 7. The old waitlist

The site had a waitlist form until anybody could make an account in the app. The form and its two pages are gone, and `/beta/` and `/thanks/` now lead to the guide. Each sign-up was an email from [Web3Forms](https://web3forms.com) in `hello@klozq.com`. Those emails are your list. They are still there, and Web3Forms has its own copy.

- **Nobody on the list hears about the opening by itself.** If you want them to know, write to them that anybody can now make an account at `https://app.klozq.com/create-account`. The privacy policy says that you use these addresses only to write about the beta, and this is that.
- **When someone wants to get off the list:** delete the email, and ask Web3Forms to delete its copy. The privacy policy promises this.
- **When you no longer need the list:** delete the sign-up emails, and ask Web3Forms to delete what it has. The privacy policy promises this too. After that the policy no longer needs its part about the waitlist: [README.md](README.md), "The old waitlist", says what to take out.
- **The form key** is no longer in `render.yaml`. It was never a secret: it stood in every page, and whoever copied it can still send mail to that inbox through Web3Forms. To stop that, delete the key in your Web3Forms account.

## 8. Tell the search engines

**Google**

1. Open [Google Search Console](https://search.google.com/search-console) and add a property. Choose **Domain** and enter `klozq.com`. It covers `www`, `https` and every page.
2. Google shows a line that starts with `google-site-verification=`. In Namecheap, **Advanced DNS > Host Records**, add a **TXT Record** with host `@` and that line as the value. Leave it in place afterwards.
3. Back in Search Console, click **Verify**. If it fails, wait an hour and try again.
4. Under **Sitemaps**, submit `https://klozq.com/sitemap.xml`.

**Bing:** open [Bing Webmaster Tools](https://www.bing.com/webmasters) and import the site from Google Search Console.

**robots.txt** lets every crawler read every page, and it names the sitemap. Crawlers keep their copy of the file for about a day, so a change shows after that. In Search Console, **Settings > robots.txt** shows the copy that Google has, and there you can ask Google to read the file again. Command 13 of step 6 shows whether the file online keeps anybody out. If you ever put a CDN or a firewall in front of the site, look at its bot settings first: some block AI crawlers or add lines of their own to `robots.txt` unless you switch that off.

**IndexNow** tells Bing, Yandex, Naver, Seznam and Yep right away when pages change. Google does not use it. After a deploy, on your computer:

```bash
npm ci
npm run build
npm run indexnow
```

`HTTP 200` or `HTTP 202` means it was accepted.

## 9. Change the site later

1. Run `npm ci` once, then `npm run dev`, and open http://localhost:4321 to see your changes as you type.
2. Run `STRICT=1 npm run build`. This is the check Render runs. It has to end with `OK`.
3. Commit and push to `main`. Render deploys the new version and clears its cache, so visitors see it at once.

To undo the last change, run `git revert HEAD` and push.

Change settings in `render.yaml`, not in the Render dashboard. The file wins at the next sync.

When a part of klozq is finished, update what the site says about it: [README.md](README.md), "Keeping the status notes true". How to write pages: [COMPONENTS.md](COMPONENTS.md).

## 10. Email on klozq.com

`hello@klozq.com` is a mailbox at iCloud Mail (a custom email domain, part of iCloud+). Its records are in Namecheap, on the same **Advanced DNS** page as the site's two records from step 5:

- under **Mail Settings**, set to **Custom MX**: the two MX records, `mx01.mail.icloud.com.` and `mx02.mail.icloud.com.`, both with Host `@` and priority 10. Leave the setting on Custom MX: another choice there replaces them, and mail stops arriving.
- under **Host Records**: the TXT and CNAME records Apple lists. They prove that the domain is yours and help keep your mail out of spam folders.

The site shows the address in the footer, on several pages, in `llms.txt` and in the data search engines read. It is in one place: `email` under `LEGAL` in `src/data/site.ts`. Change it there and push.

**To move the mail to another company later**, replace the mail records with the ones that company gives you. The address stays the same, and the site needs no change.

The sign-ups of the old waitlist are in this mailbox too (step 7).

## 11. What the Render plan allows

At the time of writing:

- A static site costs $0 on Render's Hobby plan. Everything in the same workspace shares 5 GB of traffic and 500 build minutes a month.
- One first visit loads about 60 KB, so 5 GB covers tens of thousands of visits a month.
- Without a payment method, running out of traffic takes the site offline until the next month. With one, extra traffic costs $0.15 per GB.
- Render describes Hobby as a plan for personal projects. This site promotes a product, so read the terms and decide whether a paid plan fits better.

Current numbers are on [render.com/pricing](https://render.com/pricing).

## 12. Count visitors

The site has Google Tag Manager (`GTM-P28LGKFV`). It asks every visitor about cookies first, and loads it only after a yes, so the numbers cover the people who accept.

Tag Manager counts nothing by itself. Two tags in it do the work: Google Analytics counts visits, and Microsoft Clarity records them. Both are there since December 2026, so you need these steps only for a new container. Google changes these screens now and then, so a name can differ a little:

1. In [Google Analytics](https://analytics.google.com), create an account and a property for klozq. When it asks about data sharing, untick **Google products & services**.
2. Add a **Web** data stream for `https://klozq.com` and copy its **Measurement ID**. It starts with `G-`. To find it later, open **Admin > Data collection and modification > Data streams** and click the stream.
3. In [Tag Manager](https://tagmanager.google.com), open the container `GTM-P28LGKFV` and add a tag. Choose **Google Analytics**, then **Google Analytics** again, and paste the measurement ID as the **Tag ID**. If you do not see that choice, take **Google Tag** and paste the same ID. Add one of the two, not both, or every visit can count twice.
4. Give the tag the trigger **Initialization - All Pages**, and save it.
5. For Microsoft Clarity, add a tag of the type **Microsoft Clarity - Official**. Enter the project ID, which is in the address of your project on [clarity.microsoft.com](https://clarity.microsoft.com) (`/projects/view/<project ID>/`). Give it the trigger **All Pages**, and save it.
6. Click **Submit**, then **Publish**. Nothing is live before that.
7. Check it: open https://klozq.com in a private window without an ad blocker, press **Accept**, and look at **Realtime** in Google Analytics and at **Recordings** in Clarity. A recording can take up to two hours before you can play it. You are the visitor. In the preview mode of Tag Manager, also press **Accept** first.

**There is a second container**, `GTM-TX46QNJT`. Google Analytics made it by itself, and the site doesn't load it. A tag you add there does nothing.

**The site seems to have no Tag Manager?** Tools that look for it, such as the browser extension Wappalyzer, see it only after you press **Accept**. **Test your website** in Tag Manager will probably say that it cannot find the tag, because it does not press **Accept**. That is expected. Do not paste Google's code into the site to fix it: that would load Google before the question.

The numbers stop at the **Sign in** button: the app at `app.klozq.com` has no analytics, so new accounts are not in Google Analytics.

**Keep the privacy policy true.** It says that the site counts and records visits, that we don't use that for ads, and what Microsoft may do with it:

- In Google Analytics, leave Google signals, links to Google Ads and the collection of user-provided data off.
- Under **Admin > Account details**, leave **Google products & services** off in the data sharing settings. With it on, Google may use the visits for its own purposes, such as improving its ads tools.
- In Tag Manager, open **Admin**, then **Account Settings**. If Google asks you there to review its data processing terms, accept them. Do the same in Google Analytics, under **Admin > Account details**.
- In Clarity, don't connect Microsoft Advertising.
- The site blocks other tags, such as those of Meta or LinkedIn. [README.md](README.md), "Analytics", says what has to change before you add one.

**If a visitor asks you to delete their visits** and sends you the value of their `_ga` cookie: in Google Analytics, open **Explore**, then **User explorer**. Find the visitor by the last two numbers of that value, with the dot between them (`1234567890.1766400000`), open it and choose **Delete user**. Clarity can't delete the recordings of one visitor, only a whole project, and the policy says so. They go by themselves after 30 days, and some after up to 9 months.

## 13. Send an ad to the landing page

The site has one page that is made for ads: https://klozq.com/find-leads/. Give an ad that address as its destination. The page has no menu, and every button on it opens the app's page for a new account. The offer of free credits is in a bar at the top and in a pop-up after 3 seconds, which each visitor sees once.

- Search engines do not list the page and no other page links to it. That is on purpose, so do not submit it anywhere.
- You can add the usual tracking words to the address, such as `?utm_source=google&utm_medium=cpc&utm_campaign=leads`. Google Analytics reads them for the visitors who press **Accept**.
- To change its text, edit `src/pages/find-leads.astro` and push, as in step 9.
- Google Ads allows a pop-up on the page an ad leads to, unless it gets in the way of what the visitor came for ([its rule](https://support.google.com/adspolicy/answer/16427615)). If Google ever rejects the ad for its "destination experience", take `<OfferPopup />` out of `src/layouts/LandingLayout.astro` first. The bar can stay.

**Count the clicks on its buttons.** The page tells Tag Manager about every click on "Create your account", for visitors who pressed **Accept**. Tag Manager passes that on to Google Analytics after you add a tag for it, once. As in step 12, a name on Google's screens can differ a little:

1. In [Tag Manager](https://tagmanager.google.com), open the container `GTM-P28LGKFV`. Under **Variables**, add a user-defined variable of the type **Data Layer Variable**. Name it `cta_place`, and enter `cta_place` as the data layer variable name too.
2. Under **Triggers**, add a trigger of the type **Custom Event** with the event name `cta_click`.
3. Under **Tags**, add a tag of the type **Google Analytics: GA4 Event**. If the list has no such name, take the Google Analytics tag that sends an event. Enter the measurement ID of step 12 and the event name `cta_click`. Add an event parameter with the name `cta_place` and the value `{{cta_place}}`. Give the tag the trigger of step 2.
4. Click **Submit**, then **Publish**.

Google Analytics then has the event `cta_click`. Its `cta_place` says which button it was: `header`, `hero`, `steps`, `price`, `closing`, or `dock` for the bar at the bottom of a phone. Clicks on the offer for new accounts are in the same event, as `bar` or `popup`, on this page and on the home page. The home page also has `closing` for its closing band, and `demo` for "Make an account" in the demo. To use that in a report, add `cta_place` as a custom dimension for events, under **Admin > Data display > Custom definitions**.

**What this cannot count.** The numbers cover the visitors who press **Accept**, and they stop at the button, as in step 12. Who finished an account is in the app, not in Google Analytics.

**Before you add the tag of an ad platform**, such as Google Ads, Meta or LinkedIn: the site blocks those tags, and the privacy policy says that we don't use visits for ads. [README.md](README.md), "Analytics", lists what has to change first. Without such a tag, an ad platform still counts the clicks on your ad. It cannot count the accounts they led to.

## 14. The demo on the home page

The demo is off since 25 December 2026. This is what it does when it is on.

Above "Tested on 30 company websites", visitors can try klozq on one company without an account. The website only shows the form and the answer. The work is done by klozq itself, in your AWS account.

- **To switch it on**, deploy klozq first: part 16 of `docs/LAUNCH-WINDOWS.md` in the GTM-API repository. After that, `PUBLIC_DEMO_URL` in `render.yaml` has to be `"https://api.klozq.com"`. Push, and Render puts the demo online.
- **To switch it off**, go the other way. Set `PUBLIC_DEMO_URL` to `""` and push. When the demo is gone from the home page, switch it off in klozq too.
- **What it costs you.** Every run looks one company up at your data providers, for about 2.7 cents at most. klozq stops at a number of runs a day, 100 at the start. The same part 16 says how to change that.
- **Check it** after every deploy of klozq: type the website of a company you know. "The demo isn't available right now" or "The demo didn't answer" means that klozq did not answer the website.

The privacy policy says what happens with what a visitor types, and it does so only while the demo is on. No lawyer has read that part yet.
