# Deploying Loremly to Vercel (via GitHub)

> Launching the site for the first time? Follow the [go-live guide](GO-LIVE.md). It tells you when to do each step below, and covers what happens around them.

Once this is set up, every push to `main` deploys to production automatically, and every pull request gets its own preview URL.

**Time needed:** about 15 minutes, plus DNS propagation for a custom domain.

---

## Before you start

You need:

- A **GitHub** account with permission to create a repository.
- A **Vercel** account. Sign in with GitHub to make step 3 easier.
  Note that Vercel's free *Hobby* plan is for personal, non-commercial use only. A business site needs the **Pro** plan.
- **Git** installed locally, and Node.js **20.9 or newer** to run a test build.

Before launch, fill in these placeholders:

| What | Where |
|---|---|
| Contact email (`hello@loremly.com`) | `src/lib/site.ts` → `contactEmail` |
| Social profile links (currently `#`) | `src/lib/site.ts` → `social` |

---

## 1. Check the build locally (optional, recommended)

```bash
npm install
npm run build
```

The build should finish with `✓ Generating static pages`. Don't run it while `npm run dev` is running, because both use the `.next` folder. Stop the dev server first.

---

## 2. Push the code to GitHub

The project folder (`loremly/`) is already a Git repository on branch `main`.

### a) Create an empty repository on GitHub

On GitHub, go to **New repository**:

- Name: `loremly` (or any name)
- Visibility: **Private** is recommended
- **Don't** add a README, `.gitignore` or license, because the project already has them

### b) Commit and push

From inside the `loremly/` folder:

```bash
git add -A
git commit -m "Loremly v2: Next.js rebuild"
git remote add origin https://github.com/<your-account>/loremly.git
git push -u origin main
```

> **The photo library is included.** `data/photos` (~56 MB, 97 photos) must be committed, because the photo API reads it at runtime. It's below GitHub's limits (100 MB per file, and each photo is under 1 MB), so Git LFS isn't needed.

> **Never commit `.env` files.** They're already excluded by `.gitignore`.

---

## 3. Import the project into Vercel

1. Go to **vercel.com → Add New… → Project**.
2. Under **Import Git Repository**, choose the `loremly` repository. If it isn't listed, click **Adjust GitHub App Permissions** and give Vercel access to it.
3. Check the settings Vercel detects. The defaults are correct:

| Setting | Value |
|---|---|
| Framework Preset | **Next.js** |
| Root Directory | The folder that contains `package.json`. `./` if `package.json` is at the top of the repo; if it is inside a `loremly/` folder, set this to `loremly`. |
| Build Command | default (`npm run build`) |
| Output Directory | default |
| Install Command | default (`npm install`) |

4. Open **Environment Variables** and add:

| Name | Value | Environments |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://www.loremly.com` (your final domain, no trailing slash) | Production |

   This is used for canonical URLs, the sitemap, social share tags and the API examples. Without it, the site defaults to `https://www.loremly.com`.

5. Click **Deploy**. The first build takes about 1–2 minutes.

### Node.js version

The project uses **Node.js 26 (LTS)**. `package.json` sets `"engines": { "node": "26.x" }`, and Vercel uses that automatically, overriding the dashboard setting. You don't need to change anything. `vercel.json` also fixes the Framework Preset to Next.js.

---

## 4. Connect your domain

1. Go to **Project → Settings → Domains → Add**, then enter `www.loremly.com` and `loremly.com`.
2. Set **`www.loremly.com`** as the primary domain, and let `loremly.com` redirect to it. Vercel offers this option.
3. At your domain registrar or DNS provider, add the records Vercel shows. They're usually:

| Type | Name | Value |
|---|---|---|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

   *Use the exact values shown in your Vercel dashboard, because they can differ per account.*

4. Wait for the domains to show **Valid Configuration**. HTTPS certificates are issued automatically.

> **Moving from the old site:** the current loremly.com is served through Cloudflare. If you keep Cloudflare for DNS, set these two records to **DNS only** (grey cloud), at least until Vercel has issued the certificate.

---

## 5. Check the live site

Open each of these on the production URL:

- [ ] `/` loads, and the generator works: change the count, press **Copy**, try the **HTML** format
- [ ] `/placeholder-images`: a photo appears. Try **Animals**, **Black & white**, **Download**
- [ ] `/api/v1/lorem?count=2` returns text
- [ ] `/api/v1/photo?w=800&h=500&seed=test&category=food` returns a photo
- [ ] `/api/v1/image?w=600&h=300` returns a grey placeholder
- [ ] `/sitemap.xml` shows URLs with your real domain
- [ ] Dark mode toggle and the mobile menu work on a phone

Then submit `https://www.loremly.com/sitemap.xml` in **Google Search Console** (Sitemaps).

---

## Day-to-day workflow

| You do | Vercel does |
|---|---|
| Push to `main` | Builds and deploys to **production** |
| Open a pull request | Builds a **preview** deployment and posts its URL on the PR |
| Need to undo a release | **Deployments** → pick a previous deployment → **Promote to Production** (instant rollback) |

Environment variable changes only apply to new deployments. Redeploy after changing them (**Deployments → … → Redeploy**).

---

## Good to know

- **No `.htaccess`.** Vercel doesn't run Apache, so `.htaccess` files are ignored. Use these instead:

  | Old `.htaccess` job | Where it lives now |
  |---|---|
  | Force HTTPS | Automatic on Vercel |
  | non-www → www | Vercel **Domains** setting, plus a backup redirect in `next.config.ts` that follows `NEXT_PUBLIC_SITE_URL` |
  | Custom redirects (old URLs) | `redirects()` in `next.config.ts` |
  | Security / custom headers | `headers()` in `next.config.ts` |
  | Compression, caching | Automatic on Vercel |
  | Custom 404 page | `src/app/not-found.tsx` |

- **API caching:** photo, image and text API responses requested with a `seed` are cached by Vercel's network for up to a year. Repeat requests are fast and almost free. Random (unseeded) requests are generated every time and use function time.
- **Function size:** the photo API ships with the photo library and the `sharp` image library, together about 80 MB, well under Vercel's 250 MB limit. If the photo library grows past roughly 150 MB, consider moving it to object storage (for example Vercel Blob or S3).
- **Rate limiting:** not built in yet. Add it before promoting the API publicly. Vercel's Firewall has rate-limit rules, or you can use a middleware with Upstash Redis.

---

## Troubleshooting

| Problem | Cause and fix |
|---|---|
| Photo API returns 500, and the logs say *"Could not load the sharp module"* | The `outputFileTracingIncludes` entries in `next.config.ts` for `@img/sharp-linux-x64` were removed or changed. Restore them. They ship sharp's native binary. |
| Photo API returns illustrations instead of photos | `data/photos` (or its `manifest.json`) wasn't committed. Check with `git ls-files data/photos \| wc -l` (expect 99). |
| *No Output Directory named "public" found after the Build completed* | Vercel didn't detect Next.js, so it built the repo as a static site. Usually `package.json` isn't at the repo root (for example, it's inside a `loremly/` folder). Fix: **Settings → Build and Deployment** → set **Root Directory** to the folder with `package.json`, set **Framework Preset** to **Next.js**, and turn **off** any Output Directory override. Then redeploy. |
| Build fails with an unsupported Node.js version | Keep `engines.node` in `package.json` at `26.x`, and use Node 26 locally too (`nvm use`). |
| Sitemap or share links show the wrong domain | `NEXT_PUBLIC_SITE_URL` is missing or wrong. Fix it, then redeploy. |
| Domain stuck on "Invalid Configuration" | DNS records are wrong, or still proxied through Cloudflare. Match the values in Vercel's Domains page exactly. |
| Styles look outdated locally | The local dev cache is stale. Stop `npm run dev`, delete `.next`, and start it again. This doesn't affect Vercel. |
