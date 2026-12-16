# Deployment Guide

## Frontend

```bash
npm ci
npm run build --workspace=frontend
npm run start --workspace=frontend
```

`next start` serves the production build on port 3000.

Environment variables (see `frontend/.env.example`):

| Variable                   | Purpose                                                         |
| -------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | Canonical site URL (canonical links, previews, sitemap)         |
| `GOOGLE_SITE_VERIFICATION` | Optional: Search Console's "HTML tag" code (public, not secret) |

Any Node.js host that supports Next.js 16 works. The chosen host is **Vercel**.

### Vercel

The repository is an npm-workspaces monorepo, so the Vercel project must point at the
frontend workspace:

| Setting          | Value                                                      |
| ---------------- | ---------------------------------------------------------- |
| Framework preset | Next.js (auto-detected)                                    |
| Root Directory   | `frontend`                                                 |
| Install command  | default (`npm install`; runs at the repo root, workspaces) |
| Build command    | default (`next build`)                                     |
| Output directory | default (`.next`)                                          |
| Node.js version  | 24.x (from `engines.node` in `frontend/package.json`)      |

Environment variables: none are required. `NEXT_PUBLIC_SITE_URL` is optional; without it the
site URL falls back to Vercel's `VERCEL_PROJECT_PRODUCTION_URL` (see `src/config/site.ts`).
**Set it to `https://www.restora.ae`** to pin the address every canonical link, preview and
the sitemap use: Vercel picks the fallback itself, and canonicals must name the address that
serves the page (not `restora.ae`, which redirects).

**Search Console**: add the property `https://www.restora.ae`, choose the "HTML tag" method,
put its code in `GOOGLE_SITE_VERIFICATION`, redeploy, verify, then submit
`https://www.restora.ae/sitemap.xml`. Preview deployments are never indexed (they send
`X-Robots-Tag: noindex` and disallow everything in `robots.txt`).

Link previews (WhatsApp, iMessage, Facebook, LinkedIn, X, Slack) need absolute URLs, so they
use this site URL. Once a custom domain is live, set `NEXT_PUBLIC_SITE_URL` to it. To check a
preview after deploying, paste the URL into a preview checker such as the Facebook Sharing
Debugger or LinkedIn Post Inspector (they also refresh cached previews).

Deploy either by importing the GitHub repository in the Vercel dashboard (pushes to `main`
then deploy to production, other branches get preview URLs), or with the CLI from the repo
root: `npx vercel link` (choose Root Directory `frontend`), then `npx vercel --prod`.

### Continuous integration

`.github/workflows/checks.yml` runs `npm run verify` (formatting, lint, types, tests and a
production build of both workspaces) on every push to `main` and every pull request.

It does **not** gate the deploy: Vercel builds from the same push independently, so a red run
tells you a problem shipped rather than stopping it. To make it a gate, work on branches and
make this check required before merging to `main`.

Notes:

- The Content-Security-Policy allows this site's own origin plus Google Tag Manager (see
  `GOOGLE_TAG` in `next.config.ts`). The Vercel Toolbar (comments on preview deployments) is
  still blocked; add `https://vercel.live` to the relevant directives if the team wants it.
- `npm audit` reports a ReDoS advisory in `picomatch`, pulled in only by development tools
  (Vitest, Vite, ESLint). Production dependencies have no known vulnerabilities
  (`npm audit --omit=dev`).

### Coming-soon mode ("Under Development")

**The site has launched: the full website is live.** Coming-soon mode can be switched back on
at any time, which shows only the coming-soon page (`/coming-soon`, shown at `/`): "Under
Development", a countdown, and the grand-opening offer. Every other page then redirects (307,
temporary) to `/`. Images, videos, icons and the manifest are never affected.

| Variable      | Value                          | Effect                              |
| ------------- | ------------------------------ | ----------------------------------- |
| `COMING_SOON` | unset or `off` (default)       | The full website is live            |
| `COMING_SOON` | `on`                           | Customers see the coming-soon page  |
| `PREVIEW_KEY` | long random secret (16+ chars) | Enables the owner's private preview |

- **Preview the real site:** open `https://<site>/?preview=<PREVIEW_KEY>` once. A private,
  httpOnly cookie (30 days) shows the full site in that browser; the key is removed from the
  address. `/?preview=off` ends it. Without `PREVIEW_KEY`, previews are disabled.
- **Back under development:** in Vercel → Settings → Environment Variables, set `COMING_SOON`
  to `on` for Production and redeploy.
- **Shared links** show the full-site preview. While coming-soon mode is on they show the
  coming-soon preview instead (`og-coming-soon.jpg` and `COMING_SOON_SHARE_DESCRIPTION`).
- **Edit the page:** copy, prices, hours and the countdown date (`launchAt`) are in
  `frontend/src/constants/coming-soon.ts`.
- Implemented in `frontend/src/proxy.ts` (Next.js 16 Proxy, formerly Middleware) with the
  decision rules in `src/lib/coming-soon.ts` (keys compared in constant time).

### Security configuration

Set in `frontend/next.config.ts` and covered by `frontend/tests/config/next-config.test.ts`:

- **No debug output in production.** `next build` produces production React (no dev
  warnings or tooling) and `productionBrowserSourceMaps: false` keeps source maps off the
  client. `poweredByHeader: false` removes the `X-Powered-By: Next.js` header.
- **React Strict Mode** (`reactStrictMode: true`): extra development-only checks; no effect on
  production output.
- **Headers on every route:**
  - `Content-Security-Policy`: same-origin only, apart from the Google Tag Manager hosts
    listed in `GOOGLE_TAG`; no plugins (`object-src 'none'`);
    forms post only to this site; the site cannot be framed (`frame-ancestors 'none'`); HTTP
    sub-resources upgraded to HTTPS. Nonces are not used because they force every page to
    render dynamically; `'unsafe-inline'` is therefore allowed for scripts and styles
    (Next.js bootstrap scripts and React `style` props). `'unsafe-eval'` is development-only.
  - `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Resource-Policy: same-origin`:
    other sites cannot script this site's windows or embed its images, videos and scripts.
  - `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
    `Referrer-Policy: strict-origin-when-cross-origin`, and a `Permissions-Policy` that turns
    off camera, microphone, geolocation, payment, USB and Topics.
  - `Strict-Transport-Security` (2 years, subdomains) in production only.
- **Server Action uploads:** `experimental.serverActions.bodySizeLimit: "4.5mb"` allows the
  contact form's images (4 MB) while staying within Vercel's 4.5 MB request limit. Form
  validation and file checks are described in
  [frontend-architecture.md](../architecture/frontend-architecture.md#contact-form-componentscontact).
- **Caching for repeat visits:**
  - `/_next/static/*` (scripts, styles): Next.js sets one year, `immutable` (file names are
    content hashes).
  - Resized images (`/_next/image`): `images.minimumCacheTTL` = 30 days (default 4 hours).
  - `public/images/*` and `public/videos/*`: `Cache-Control: public, max-age=2592000,
stale-while-revalidate=604800` (30 days; after that the saved copy is shown while a fresh
    one loads in the background).
  - Pages are prerendered and re-checked on each visit (a quick "not modified"), so new
    deploys show immediately.
  - Measured on a production build: a returning visit to `/about` downloaded 0 KB of images
    (all 10 from the browser cache) versus 366 KB the first time.
  - **Replacing a photo or video: give the new file a new name** (and update the path in
    `src/constants/`); otherwise returning visitors keep the old file for up to 30 days.
- **When adding third-party services** (analytics, booking widgets, fonts, embeds), add their
  origins to the matching CSP directive, or the browser will block them.
- **Secrets:** never commit `.env` files; only `.env.example` files with placeholder values are
  tracked. Use `NEXT_PUBLIC_` only for values that are safe to expose to every visitor.

## Backend

Not deployable in Phase 01, because it has no transport layer. `npm run build --workspace=backend`
compiles to `backend/dist/` to keep the build pipeline verified.

## Pre-deployment checklist

- `npm run verify` passes.
- Environment variables are set for the target environment.
- The site is served over HTTPS (required by the HSTS and `upgrade-insecure-requests` headers).
- The newsletter Server Action is connected to an email provider (`TODO(newsletter)` in
  `frontend/src/actions/newsletter.ts`).
- The contact Server Action is connected to an email provider, with rate limiting
  (`TODO(contact)` in `frontend/src/actions/contact.ts`).
- The Privacy Policy and Terms have been reviewed by a lawyer.
