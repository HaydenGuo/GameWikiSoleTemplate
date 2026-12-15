# Deploy to Cloudflare Pages

GameWikiSoleTemplate uses a static-first Astro build, Cloudflare Pages Functions (`functions/api/*`) for optional same-origin APIs, and Neon Postgres for optional Popular / Most Read statistics.

You can also export and sync the built static site directly to GeFeiSites (Cloudflare Workers) — see [docs/gefeisites.md](gefeisites.md).

## Prerequisites

- A GitHub repository created from this template.
- A Cloudflare account with access to **Workers & Pages**.

## Connect GitHub to Cloudflare Pages

1. Push your fork to GitHub.
2. In the Cloudflare Dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**, and select your repository.
3. Set **Build command** to `pnpm build` and **Build output directory** to `dist`.
4. Add `NODE_VERSION=22` and `SITE_URL=https://your-domain.wiki` in **Settings → Environment variables**.
5. Deploy. Cloudflare Pages creates preview deployments for pull requests and production deployments from `main`.

### Optional: Automated Deploy via GitHub Actions

This repository includes `.github/workflows/deploy-cloudflare.yml`. To deploy `dist/` via GitHub Actions on every push to `main`, add two repository secrets:
- `CLOUDFLARE_API_TOKEN` (Cloudflare API token with Pages Edit permission)
- `CLOUDFLARE_ACCOUNT_ID`

Optionally set `CLOUDFLARE_PAGES_PROJECT` in repository variables (defaults to `gamewiki-sole-template`).

## Custom Domain

1. Under your Cloudflare Pages project, open **Custom domains → Set up a custom domain**.
2. Enter your domain and confirm the DNS record (automatic if the zone is already on Cloudflare).
3. Update `SITE_URL` in Cloudflare Pages environment variables (and `domain` in `src/config/site.ts`) to match your canonical HTTPS domain.

## Environment Variables

Copy `.env.example` to `.dev.vars` for local `pnpm dev:cf` (`wrangler pages dev dist`) testing, and configure the same keys in Cloudflare Pages settings:

| Variable | Required | Purpose |
| --- | --- | --- |
| `SITE_URL` | Yes | Canonical HTTPS origin used for sitemap, canonical URLs, and Open Graph tags. |
| `PUBLIC_POPULAR_ENABLED` | Optional | Set `true` to enable `/api/article-view` and `/api/popular` tracking. |
| `DATABASE_URL` | Optional | Neon Postgres connection string when `PUBLIC_POPULAR_ENABLED=true`. |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional | Shared Upstash Redis cache and cross-instance refresh lock for `/api/game-deals`. |

## Local Verification

- `pnpm build` writes static HTML/CSS/JS to `dist/`.
- `pnpm dev:cf` runs `wrangler pages dev dist` locally to exercise `functions/api/*` alongside the static pages.
