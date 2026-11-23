# Loremly go-live guide

This is a step-by-step plan for launching the new Loremly and replacing the current site at loremly.com.

- **Technical deploy steps:** [DEPLOY.md](DEPLOY.md). This guide links to it where needed.
- **Who:** *Owner* is a suggestion. Assign real names before you start.
- **Rule:** if any **Launch day** check fails, don't switch the domain. Fix it first, or postpone.

---

## Overview

| When | Goal |
|---|---|
| **1 week before** | Fill in placeholders, legal review, content review, set up accounts |
| **2–3 days before** | Deploy to a Vercel URL and test everything there |
| **1 day before** | Prepare DNS and the announcement |
| **Launch day** | Switch the domain, verify, announce |
| **After launch** | Monitor, fix, improve (day 1, week 1, month 1) |

---

## 1 week before

### Content and placeholders

| ✓ | Task | Where | Owner |
|---|---|---|---|
| ☐ | Replace the placeholder contact email `hello@loremly.com` with a real, monitored inbox | `src/lib/site.ts` → `contactEmail` | Product |
| ☐ | Add real social profile URLs, or delete the lines for networks you don't use (each `#` is currently a dead link) | `src/lib/site.ts` → `social` | Marketing |
| ☐ | Read the homepage, About, FAQ and API pages for tone and accuracy | site | Product |
| ☐ | Review the photo library: open `data/photos/`, delete anything you don't want, then run `npm run photos -- --reindex data/photos` | `data/photos` | Product |

### Legal

| ✓ | Task | Owner |
|---|---|---|
| ☐ | Have someone review the **Privacy policy** (`/privacy`) and **Terms** (`/terms`). They're plain-language drafts. | Legal |
| ☐ | If you'll add analytics or ads, update the privacy policy **before** launch. It currently says no tracking. | Legal |
| ☐ | Keep `data/photos/manifest.json`. It's your record of each photo's CC0/public-domain source. | Developer |

### Accounts

| ✓ | Task | Owner |
|---|---|---|
| ☐ | **GitHub:** create the repository (private) | Developer |
| ☐ | **Vercel:** create the team on the **Pro** plan. The free Hobby plan doesn't allow commercial use. | Owner |
| ☐ | **Vercel → Settings → Billing:** set a **spend limit** and email alerts, so a traffic spike on the API can't run up a surprise bill | Owner |
| ☐ | **Google Search Console:** get access to the existing `loremly.com` property, or prepare to verify it on launch day | Marketing |
| ☐ | **Domain registrar / Cloudflare:** confirm who can log in and change DNS for loremly.com | Developer |

---

## 2–3 days before: deploy and test on a Vercel URL

1. Commit and push to GitHub, then import into Vercel. Follow [DEPLOY.md steps 2–3](DEPLOY.md#2-push-the-code-to-github).
   **Don't connect the domain yet.** Vercel gives you a test URL like `loremly-xxxx.vercel.app`.
2. Set `NEXT_PUBLIC_SITE_URL=https://www.loremly.com` in Vercel (Production) before the first deploy.
3. Test everything on the `.vercel.app` URL:

| ✓ | Check |
|---|---|
| ☐ | Homepage: change the count, switch formats (Text, HTML, Markdown), press **Copy**, try a **Quick start** button |
| ☐ | **New text**, **Download** and **Share link**. Open the shared link in a private window; it should show the same text. |
| ☐ | `/placeholder-images`: Photo (try 2–3 categories), Illustration, Solid color, **Download**, copy as HTML |
| ☐ | A few generator pages, e.g. `/html-lorem-ipsum`, `/lorem-ipsum-words` |
| ☐ | API: `/api/v1/lorem?count=2`, `/api/v1/photo?w=800&h=500&seed=test&category=food`, `/api/v1/image?w=600&h=300` |
| ☐ | Dark mode, the mobile menu, and the whole site on a real phone (iPhone and Android if possible) |
| ☐ | `/sitemap.xml` and `/robots.txt` show `https://www.loremly.com` URLs (from the environment variable) |
| ☐ | **Lighthouse** in Chrome DevTools on the homepage (mobile): Performance, Accessibility, Best Practices and SEO should all be 90+ |
| ☐ | **Vercel → Logs:** no errors while you tested |

### Protect the free API (recommended before launch)

The API is free and has no key, so add a rate limit before anyone can find it.

| ✓ | Task |
|---|---|
| ☐ | **Vercel → Firewall → Rules:** add a **rate limit** rule for path `/api/v1/` (starts with), for example **60 requests per minute per IP**, with action *Deny (429)* |
| ☐ | Test it: run many quick requests and check you get `429` responses after the limit |

---

## 1 day before

| ✓ | Task | Owner |
|---|---|---|
| ☐ | **Lower the DNS TTL** for `loremly.com` and `www` to **300 seconds (5 min)**, so the switch and any rollback take effect fast | Developer |
| ☐ | Note the **current DNS records** (screenshot) so you can restore them if needed | Developer |
| ☐ | **Don't cancel the old hosting.** Keep it running for at least 2 weeks as a fallback. | Owner |
| ☐ | Prepare the announcement posts using the private brand kit (`brand-kit/` in the repo: logos and descriptions) and the social image | Marketing |
| ☐ | Pick a launch time on a weekday morning with the team available. Avoid Fridays. | Owner |

---

## Launch day

### 1. Switch the domain (about 15 minutes)

1. **Vercel → Project → Settings → Domains:** add `www.loremly.com` and `loremly.com`, set **www** as primary, and redirect the apex to it. See [DEPLOY.md step 4](DEPLOY.md#4-connect-your-domain).
2. At the DNS provider, **replace** the old records with the values Vercel shows:
   - `A` record for `@` → Vercel's IP
   - `CNAME` for `www` → Vercel's CNAME target
3. **The current site uses Cloudflare.** Set these records to **DNS only (grey cloud)**. Proxying through Cloudflare in front of Vercel causes certificate and caching problems.
4. Wait until Vercel shows **Valid Configuration** and an SSL certificate for both domains. This usually takes a few minutes.

### 2. Verify on the real domain (about 20 minutes)

| ✓ | Check |
|---|---|
| ☐ | `https://loremly.com` redirects to `https://www.loremly.com`, with a padlock and no certificate warnings |
| ☐ | Repeat the quick checks: homepage generator, `/placeholder-images` photo, one API URL |
| ☐ | Check from **mobile data** (not office Wi-Fi) to make sure DNS has updated outside your network |
| ☐ | `https://www.loremly.com/sitemap.xml` shows the right domain |
| ☐ | **Share previews:** paste the homepage URL into each network's preview tool to refresh the old cached preview: Facebook *Sharing Debugger*, LinkedIn *Post Inspector*. Then send it in WhatsApp or Slack to see the new image. |

### 3. Tell search engines (about 15 minutes)

| ✓ | Task |
|---|---|
| ☐ | **Google Search Console:** verify `loremly.com` (a DNS TXT record is best). **Sitemaps** → submit `https://www.loremly.com/sitemap.xml`. |
| ☐ | **URL Inspection:** request indexing for `/`, `/placeholder-images` and `/what-is-lorem-ipsum` |
| ☐ | **Bing Webmaster Tools:** import the site from Search Console and submit the sitemap |
| ☐ | Run the homepage through Google's **Rich Results Test**. The FAQ and web-app structured data should be detected. |

> **No redirects are needed from the old site.** It only had one page (`/`), and the new homepage uses the same address. Old `Privacy` and `Terms` links pointed to `#`; the new site has real pages at `/privacy` and `/terms`.

### 4. Announce

| ✓ | Task |
|---|---|
| ☐ | Publish the announcement posts (social media, newsletter, communities) |
| ☐ | Update the website link and description on your social profiles using the descriptions in `brand-kit/files/README.txt` |

---

## If something goes wrong: rollback

| Problem | What to do | Time |
|---|---|---|
| A bug in the new release | **Vercel → Deployments** → choose the last good deployment → **Promote to Production** | ~1 minute |
| The whole new site must come down | Restore the **old DNS records** from your screenshot. With TTL 300 this takes effect in about 5–10 minutes. | ~10 minutes |
| API overloaded or costs rising | Tighten the Firewall rate limit, or add a rule that denies `/api/v1/photo` temporarily. The website keeps working. | ~2 minutes |

Decide **before** launch who may trigger a rollback.

---

## After launch

### Day 1

| ✓ | Task |
|---|---|
| ☐ | Check **Vercel → Logs** for errors (500s), especially on `/api/v1/photo` |
| ☐ | Check **Vercel → Usage** for function time and bandwidth |
| ☐ | Set up an **uptime monitor** (any uptime service) on `https://www.loremly.com/` and on `https://www.loremly.com/api/v1/photo?w=100&seed=monitor`, with alerts to the team inbox |
| ☐ | Raise the DNS TTL back to its normal value (e.g. 1 hour) once everything is stable |

### Week 1

| ✓ | Task |
|---|---|
| ☐ | **Search Console → Pages:** pages are being indexed, with no "Crawled – not indexed" surprises |
| ☐ | **Search Console → Experience:** Core Web Vitals are green (data can take a few days) |
| ☐ | Read any emails to the contact address and fix reported issues |
| ☐ | Decide on **analytics**. If you add it (e.g. Vercel Web Analytics, which is cookie-free), update the privacy policy at the same time. |

### Month 1

| ✓ | Task |
|---|---|
| ☐ | Cancel the old hosting once nothing has needed a rollback for 2+ weeks |
| ☐ | Review search terms in Search Console. Write new generator pages or articles for queries you rank close to the top for. |
| ☐ | Review API usage and decide whether limits or a paid tier are needed |
| ☐ | Plan next features. See the roadmap in [AUDIT.md](AUDIT.md). |

---

## Quick reference

| Item | Value |
|---|---|
| Production URL | `https://www.loremly.com` |
| Environment variable | `NEXT_PUBLIC_SITE_URL=https://www.loremly.com` |
| Sitemap | `https://www.loremly.com/sitemap.xml`. When page content changes, update `contentUpdated` in `src/lib/site.ts`. |
| Brand / media kit (private) | `brand-kit/` in the repo. Rebuild with `npm run brand`. |
| Add photos | `npm run photos -- <folder> 12 --only=food`, then see `data/photos/README.md` |
| Instant rollback | Vercel → Deployments → Promote to Production |
| Deploy guide | [DEPLOY.md](DEPLOY.md) |
