# Put the klozq site online

The site is a folder of ready-made pages. You keep the source on GitHub, Render builds it and serves it, and it lives at https://klozq.com. Set this up once. After that, every change you push goes online by itself.

What this guide says about Render, Namecheap, their buttons and their prices was true at the time of writing (December 2026).

1. [Before you start](#1-before-you-start)
2. [Put the site on GitHub](#2-put-the-site-on-github)
3. [Deploy it on Render](#3-deploy-it-on-render)
4. [Find the Render address](#4-find-the-render-address)
5. [Point klozq.com at the site](#5-point-klozqcom-at-the-site)
6. [Check the result](#6-check-the-result)
7. [Where waitlist sign-ups go](#7-where-waitlist-sign-ups-go)
8. [Tell the search engines](#8-tell-the-search-engines)
9. [Change the site later](#9-change-the-site-later)
10. [Email on klozq.com](#10-email-on-klozqcom)
11. [What the Render plan allows](#11-what-the-render-plan-allows)
12. [Count visitors](#12-count-visitors)

## 1. Before you start

You need:

- a [GitHub](https://github.com) account
- a [Render](https://render.com) account (signing in with GitHub is easiest)
- your [Namecheap](https://www.namecheap.com) login, for klozq.com
- this folder, `klozq-site`
- [Git](https://git-scm.com). On Windows, run the commands in this guide in Git Bash, which comes with it
- [Node.js 22](https://nodejs.org), only to check changes on your own computer

Then know where these three things stand:

1. **Who runs the site.** The privacy policy and the terms say "the people who run klozq", without a name. Some privacy laws, such as the GDPR, expect a legal name and a way to reach you before a form collects anything. When you have them, fill in `LEGAL` in `src/data/site.ts`: each field shows up on both pages once it is set. Have a lawyer read both pages.
2. **The form is open from day one.** `render.yaml` holds a working form key, and sign-ups go to `hello@klozq.com` (step 7). To launch with the form switched off instead, set `PUBLIC_WEB3FORMS_KEY` in `render.yaml` to `""`. The form then says how to join by email.
3. **The date.** The blog posts say 21 December 2026, updated on 22 December, and the legal pages say 22 December 2026. If you publish on another day, replace every `2026-12-21` and every `2026-12-22` in the folder `src/data` with that day.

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
5. Look over the plan: one static site named `klozq`, 4 environment variables, 8 header rules and 8 redirects. There is nothing to fill in here.
6. Click **Deploy Blueprint**, open the `klozq` site and follow the log. A good build ends with a line like this:

   ```
   check-seo: 33 indexed pages, 35 html files, 33 share cards. OK
   ```

There is also a link that opens the same screen. Fill in your repository:

```
https://render.com/deploy?repo=https://github.com/OWNER/REPO
```

For a private repository, it works for people whose Render account can reach the repository through the Render GitHub App.

Do not use **New > Static Site**. Render then ignores `render.yaml`, and the site goes online without its security headers and with the form switched off.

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

First click around on https://klozq.com: the menu, a few pages, `/tools/`, a blog post, all on a phone too. If the form is on, join the waitlist with an address of your own. You should land on the thank-you page, and get an email with that address in `hello@klozq.com`.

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
```

| Command | What you want to see | If not |
|---|---|---|
| 1 and 2 | `HTTP/2 200` | The deploy has not finished, or the domain is not verified yet (step 5). To test before the DNS works, put your onrender.com address in the first line |
| 3 | `HTTP/2 404` | Look under **Redirects/Rewrites** in Render: there should be only the redirects from `render.yaml`. A missing page has to answer 404, or search engines list pages that do not exist |
| 4 | Six lines, and no `set-cookie` | No lines: the site was not created from the Blueprint (step 3). A `set-cookie` line: the privacy policy says that there are no cookies until a visitor accepts them, so correct that page |
| 5 | `33` | The build is old or incomplete |
| 6 and 7 | `https://klozq.com` | `SITE_URL` in `render.yaml` holds another address |
| 8 | `HTTP/2 200` | As for 1 and 2 |
| 9 | `https://klozq.com/` | `www.klozq.com` is not verified in Render yet |
| 10 | An address that ends in `/get-started/` | The redirects in `render.yaml` did not reach Render: look under **Redirects/Rewrites** |

## 7. Where waitlist sign-ups go

The form sends each email address to [Web3Forms](https://web3forms.com), which emails it to `hello@klozq.com`, the inbox that belongs to the key in `render.yaml` (`PUBLIC_WEB3FORMS_KEY`). Those emails are your waitlist. The key is not a secret: it is visible in the page and can only send mail to that inbox.

- **To use another inbox:** create a key for that email address at web3forms.com, replace the value in `render.yaml`, and push. Do not change it in the Render dashboard, because the value in the file comes back at the next sync.
- **To switch the form off:** set the value to `""` and push. It then says how to join by email.
- **When someone wants to get off the list:** delete the email, and ask Web3Forms to delete its copy. The privacy policy promises this, so find out how it works in your Web3Forms account before the first sign-up arrives.
- **When you invite someone:** the site promises an admin API key, the two addresses (MCP and REST) and a plain list of which tools are ready.
- **When the beta is over and you no longer need the list:** delete the sign-up emails. The privacy policy promises this too.
- **Before a big announcement:** the no-cost plan of Web3Forms is said to stop at 250 sign-ups a month. Check [web3forms.com/pricing](https://web3forms.com/pricing) first.
- **When more spots open:** [README.md](README.md), "Forms", says which lines to change on the site.

## 8. Tell the search engines

**Google**

1. Open [Google Search Console](https://search.google.com/search-console) and add a property. Choose **Domain** and enter `klozq.com`. It covers `www`, `https` and every page.
2. Google shows a line that starts with `google-site-verification=`. In Namecheap, **Advanced DNS > Host Records**, add a **TXT Record** with host `@` and that line as the value. Leave it in place afterwards.
3. Back in Search Console, click **Verify**. If it fails, wait an hour and try again.
4. Under **Sitemaps**, submit `https://klozq.com/sitemap.xml`.

**Bing:** open [Bing Webmaster Tools](https://www.bing.com/webmasters) and import the site from Google Search Console.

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

The site shows the address in the footer, on several pages, in the waitlist form when it cannot send, in `llms.txt` and in the data search engines read. It is in one place: `email` under `LEGAL` in `src/data/site.ts`. Change it there and push.

**To move the mail to another company later**, replace the mail records with the ones that company gives you. The address stays the same, and the site needs no change.

Waitlist sign-ups arrive in this mailbox too (step 7).

## 11. What the Render plan allows

At the time of writing:

- A static site costs $0 on Render's Hobby plan. Everything in the same workspace shares 5 GB of traffic and 500 build minutes a month.
- One first visit loads about 60 KB, so 5 GB covers tens of thousands of visits a month.
- Without a payment method, running out of traffic takes the site offline until the next month. With one, extra traffic costs $0.15 per GB.
- Render describes Hobby as a plan for personal projects. This site promotes a product, so read the terms and decide whether a paid plan fits better.

Current numbers are on [render.com/pricing](https://render.com/pricing).

## 12. Count visitors

The site has Google Tag Manager (`GTM-TX46QNJT`). It asks every visitor about cookies first, and loads it only after a yes, so the numbers cover the people who accept.

Tag Manager counts nothing by itself. Connect Google Analytics to it once. Google changes these screens now and then, so a name can differ a little:

1. In [Google Analytics](https://analytics.google.com), create an account and a property for klozq. When it asks about data sharing, untick **Google products & services**.
2. Add a **Web** data stream for `https://klozq.com` and copy its **Measurement ID**. It starts with `G-`. To find it later, open **Admin > Data collection and modification > Data streams** and click the stream.
3. In [Tag Manager](https://tagmanager.google.com), open the container `GTM-TX46QNJT` and add a tag. Choose **Google Analytics**, then **Google Analytics** again, and paste the measurement ID as the **Tag ID**. If you do not see that choice, take **Google Tag** and paste the same ID. Add one of the two, not both, or every visit can count twice.
4. Give the tag the trigger **Initialization - All Pages**, and save it.
5. Click **Submit**, then **Publish**. Nothing is live before that.
6. Check it: open https://klozq.com in a private window without an ad blocker, press **Accept**, and look at **Realtime** in Google Analytics. You are the visitor. In the preview mode of Tag Manager, also press **Accept** first.

**The site seems to have no Tag Manager?** Tools that look for it, such as the browser extension Wappalyzer, see it only after you press **Accept**. **Test your website** in Tag Manager will probably say that it cannot find the tag, because it does not press **Accept**. That is expected. Do not paste Google's code into the site to fix it: that would load Google before the question.

Joining the waitlist ends on the page `/thanks/`, so the visits to that page are the sign-ups.

**Keep the privacy policy true.** It says that the site counts visits, and that this is not for ads:

- In Google Analytics, leave Google signals, links to Google Ads and the collection of user-provided data off.
- Under **Admin > Account details**, leave **Google products & services** off in the data sharing settings. With it on, Google may use the visits for its own purposes, such as improving its ads tools.
- In Tag Manager, open **Admin**, then **Account Settings**. If Google asks you there to review its data processing terms, accept them. Do the same in Google Analytics, under **Admin > Account details**.
- The site blocks other tags, such as those of Meta or LinkedIn. [README.md](README.md), "Analytics", says what has to change before you add one.

**If a visitor asks you to delete their visits** and sends you the value of their `_ga` cookie: in Google Analytics, open **Explore**, then **User explorer**. Find the visitor by the last two numbers of that value, with the dot between them (`1234567890.1766400000`), open it and choose **Delete user**.
