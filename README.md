# Loremly

A modern Lorem Ipsum and placeholder text generator, with a free API, built with Next.js 16, React 19 and Tailwind CSS v4.

See [docs/AUDIT.md](docs/AUDIT.md) for the audit of the old site, the competitor review and the roadmap.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Built with Next.js 16 on **Node.js 26 (LTS)**. The version is set in `.nvmrc` (run `nvm use`) and in `package.json` → `engines` (Vercel reads this).

## Configuration

| Env var | Default | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.loremly.com` | Canonical URLs, sitemap, OG and API examples |

In `src/lib/site.ts`, set the real contact email (`contactEmail`) and social links (`social`). When page content changes, update `contentUpdated`, which is used for the sitemap dates.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint |
| `npm run brand` | Rebuild the private brand kit in `brand-kit/` (and `src/app/apple-icon.png`) from `brand-kit/brand.json` |
| `npm run photos -- <dir> 12 --only=food` | Download CC0 photo candidates for review (see `data/photos/README.md`) |

## Writing a blog post

Add a Markdown file to `content/blog/`. The file name becomes the URL (`my-post.md` → `/blog/my-post`). Start the file with:

```markdown
---
title: How to add Lorem Ipsum in Word
description: One or two sentences for search results and the blog list.
date: 2026-11-20
author: Loremly Team
tag: How-to                  # optional label on the card (default "Guide")
cover: /blog-covers/my.jpg   # optional; default is a generated illustration
---

Your post in Markdown: ## headings, lists, links, tables, `code` and code blocks.
```

The post list, post page, share image, RSS feed (`/blog/rss.xml`) and sitemap entry are all created automatically when the site is built. Posts are sorted by `date`, newest first.

## Structure

```
src/
  lib/lorem/             # text engine, framework-agnostic (reusable for npm / plugins)
    rng.ts               #   seeded PRNG (deterministic output)
    flavors.ts           #   word banks
    english.ts           #   grammar-based readable English
    generate.ts          #   options → block tree
    format.ts            #   block tree → text / html / markdown / json / jsx, stats
    options.ts           #   types, limits, URL (de)serialisation shared by UI + API
  lib/images.ts          # image options + URL building (photo, illustration, solid)
  lib/photos.ts          # server-only: pick + crop photos from data/photos (sharp)
  lib/scenes.ts          # generated illustrations (SVG)
  lib/og.tsx             # shared social-share image design
  lib/presets.ts         # quick presets + SEO landing pages
  lib/content.ts         # homepage FAQ and copy
  lib/site.ts            # site URL, contact email, social links, nav
  components/generator/  # text generator + image generator UIs
  app/
    page.tsx                     # homepage
    [slug]/                      # 16 statically generated generator pages (+ share images)
    placeholder-images/          # image generator
    generators/ docs/ what-is-lorem-ipsum/ about/ privacy/ terms/
    api/v1/{lorem,photo,image}/  # public REST API
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg apple-icon.png favicon.ico
data/photos/             # CC0 / public-domain photo library + manifest (source & license records)
assets/fonts/            # Source Sans 3 (OFL), used for share images and the brand kit
public/                  # static files served as-is from the site root:
  icon-192x192.png icon-512x512.png icon-maskable-512x512.png   # app icons (from `npm run brand`)
  llms.txt                     # short site guide for AI assistants
  .well-known/security.txt     # security contact (renew "Expires" yearly)
                               # add search-console verification files or ads.txt here too
brand-kit/               # PRIVATE brand / media kit: logos, icons, guide, zip (not served by the website)
scripts/                 # fetch-photos.mjs, build-brand-kit.mjs
docs/                    # AUDIT.md, DEPLOY.md, GO-LIVE.md
```

## API

```
GET /api/v1/lorem?unit=paragraphs&count=3&flavor=latin&format=text&seed=abc   # text
GET /api/v1/photo?w=1200&h=800&seed=beach&category=nature&blur=2&format=webp      # real photo
GET /api/v1/photo?w=1200&h=800&seed=beach&type=illustration&style=landscape      # generated illustration
GET /api/v1/image?w=600&h=400&bg=e5e7eb&fg=6b7280&text=Hello&format=svg          # solid-color SVG/PNG
```

- **Photos:** a self-hosted library of 97 CC0 / public-domain photos in `data/photos` (8 categories), cropped to size with `sharp`. See [data/photos/README.md](data/photos/README.md) for the licensing rules and how to add more (`scripts/fetch-photos.mjs`).
- **Illustrations:** drawn as SVG in `src/lib/scenes.ts`.
- **Solid colors:** generated in `src/lib/images.ts`.

No image is loaded from a third-party service at runtime.

Full parameter reference and code examples: `/docs`.

## Deploy

**Launching?** Start with the [go-live guide](docs/GO-LIVE.md). It's a timed checklist from one week before launch to one month after, covering the domain switch, SEO, rollback and the announcement.

**Vercel via GitHub:** follow the step-by-step guide in [docs/DEPLOY.md](docs/DEPLOY.md). It covers the GitHub push, Vercel import, environment variables, domain/DNS, a post-launch checklist and troubleshooting.

Any other Node host also works: run `npm run build && npm start`. Every page is static except the three `/api/v1/*` endpoints. For Docker, build with `STANDALONE=1 npm run build` and run `node .next/standalone/server.js`, after copying `.next/static` into `.next/standalone/.next/`.
