# Testing Strategy

## Approach: TDD

1. Define the expected behaviour.
2. Write a test and watch it fail.
3. Implement the minimum code to pass.
4. Refactor with the test green.

Phase 01 followed this loop: the navbar, hero, page, config and error tests were written and
confirmed failing before the implementations existed.

## Tooling

| Workspace | Runner     | Environment                    | Libraries                                |
| --------- | ---------- | ------------------------------ | ---------------------------------------- |
| frontend  | Vitest     | jsdom                          | React Testing Library, jest-dom matchers |
| backend   | Vitest     | node                           | none                                     |
| frontend  | Playwright | Chromium (desktop and Pixel 7) | browser tests in `frontend/e2e/`         |

Unit tests live in each workspace's `tests/` directory, mirroring `src/`. Coverage
(`npm run test:coverage`) fails below the thresholds in each `vitest.config`.

Browser tests (`frontend/e2e/`) run against a production build (`npm run build && npm run e2e`)
or, with `E2E_BASE_URL`, against a deployed site. They check every page (status, single `<h1>`,
no console errors, no sideways scrolling on a phone), booking on Fresha and the `/book`
redirect, security headers, robots.txt and the sitemap. `e2e/fixtures.ts` blocks analytics
and collects console errors. They run in CI and on the live site after each deploy (see
[ci-cd.md](../deployment/ci-cd.md)).

## Guidelines

- Query by role and accessible name (`getByRole("heading", { name })`) so tests double as
  accessibility checks.
- Test behaviour and output, not implementation details or class names.
- Keep business logic in plain functions or services so it can be tested without rendering UI.
- Vitest does not support async Server Components; cover them with the Playwright browser
  tests.

## Current suite (Phase 01)

- `frontend/tests/components/announcement-bar.test.tsx`: message inside a labelled landmark.
- `frontend/tests/components/navbar.test.tsx`: landmarks, home link, scroll direction (top /
  hide on down / reveal on up / jitter ignored), every page link; small-screen menu: starts
  closed and `inert`, opens from `Menu`, lists every service (code, name, link) and "View all
  services", includes every other page link, closes on Escape (focus returns), on a followed
  link and on a tap outside.
- `frontend/tests/components/search-dialog.test.tsx`: Search opens a modal dialog, lists every
  service, filters as you type (count announced), links results, explains no results with a
  link to all services, closes from its button or a chosen result.
- `frontend/tests/lib/search.test.ts`: empty query, case, description, category, keywords,
  every word must match, accents and punctuation ignored, name matches first.
- `frontend/tests/app/blogs-pages.test.tsx`: /blogs heading and every post card (title link,
  excerpt, date); every post pre-built; post metadata; post page (title, `<time>`, reading
  time, sections, back link); "More from the blog" excludes the post; unknown slug → not
  found.
- `frontend/tests/app/book-page.test.tsx`: booking form in `<main>`, booking reason
  preselected, service and length filled in from the URL, unknown lengths and services
  ignored.
- `frontend/tests/app/metadata.test.ts`: favicon (.ico with 16/32/48 px), PNG and Apple icons
  declared and present at their declared sizes, `/favicon.ico` rewrite, web manifest with
  regular and maskable icons; link preview 1200×630 with alt text, `summary_large_image`, no
  site-wide `og:url`, preview image loadable by other sites (CORP).
- `frontend/tests/lib/coming-soon.test.ts`: coming-soon decisions (off → allow; `/` → page;
  other pages → home; preview start / allow / end; wrong keys, forged cookies, missing or
  short keys rejected).
- `frontend/tests/lib/countdown.test.ts`: days / hours / minutes / seconds, never negative.
- `frontend/tests/proxy.test.ts`: the proxy never runs for assets, runs for pages, rewrites `/`,
  redirects other pages, respects `COMING_SOON=off`, sets an httpOnly SameSite=Lax preview
  cookie and strips the key, lets previews through, ends previews.
- `frontend/tests/app/coming-soon-page.test.tsx`: "Under Development" `<h1>` and timer, no
  navbar or footer, every price (usual price struck through), every treatment, WhatsApp link
  and hours.
- `frontend/tests/i18n/i18n.test.ts`: date format for the locale, page language, messages with
  values.
- `frontend/tests/app/services-page.test.tsx`: `/services` heading in `<main>` on a light page,
  metadata, a link to every service page, category filters like the desktop menu.
- `frontend/tests/components/autoplay-video.test.tsx`: muted / looping / inline; decorative
  vs labelled; lazy (`preload="metadata"`, first-frame `#t=0.1`) vs eager (autoplay); plays
  only once on screen; no autoplay with reduced motion; play / pause button.
- `frontend/tests/components/hero.test.tsx`: eyebrow, h1, call-to-action link, labelled
  region, placeholder without a video, muted/looping/inline video when one is supplied,
  `play()` on mount and when the page becomes visible again, blocked playback ignored.
- `frontend/tests/components/featured-services.test.tsx`: labelled region, one card per
  service, heading link and href, display word / description / duration,
  decorative icon and hover photo per card.
- `frontend/tests/components/feature-banner.test.tsx`: region labelled by its heading, body
  copy, call-to-action link, decorative background photo.
- `frontend/tests/components/editorial.test.tsx`: each story as a labelled region with body,
  link and decorative photo; carousel shows the first slide and its position, advances with
  "Next slide" and wraps around.
- `frontend/tests/components/brand-story.test.tsx`: gallery photos and videos with their descriptions, in order, social link,
  arrow buttons scroll right / left and disable at each end; values statement, link and
  `<details>` items; milestone heading, link and decorative photo.
- `frontend/tests/components/footer.test.tsx`: contentinfo landmark and copyright, every
  column heading and link, external links open safely in a new tab, labelled email field,
  Subscribe button, privacy link, success and invalid-email messages.
- `frontend/tests/lib/email.test.ts`: email normalisation, rejection cases and length limit.
- `frontend/tests/lib/contact.test.ts`: contact field validation (required, trimming, email,
  allowed reasons, length limits) and attachment rules (count, type, total size, real image
  contents for PNG/JPEG/WebP, disguised files rejected).
- `frontend/tests/actions/contact.test.ts`: the contact action accepts valid messages (with and
  without a real image), returns field errors with the typed values, rejects a disguised
  image, and silently drops honeypot submissions.
- `frontend/tests/components/contact-form.test.tsx`: labelled, required fields; reason
  options; hidden honeypot; images added by picker, drop and paste, listed and removable;
  too many images refused; images sent with the message; field errors shown and values kept
  (including the select); confirmation replaces the form.
- `frontend/tests/app/content-pages.test.tsx`: contact, privacy, terms, accessibility and FAQ
  pages render their `<h1>` in `<main>`, have metadata, and switch the navbar to dark text;
  the accessibility statement's standard, sections and contact link; FAQ groups with
  expandable answers.
- `frontend/tests/actions/newsletter.test.ts`: the sign-up action accepts valid and rejects
  invalid addresses.
- `frontend/tests/config/next-config.test.ts`: Strict Mode on, no `X-Powered-By`, no browser
  source maps, CSP and hardening headers on every route, Server Action body limit, 30-day
  caching for resized images and for `public/images` and `public/videos`.
- `frontend/tests/components/about.test.tsx`: hero `<h1>`, link and decorative photo; founder
  note as a `<blockquote>` with sign-off; offering panel links and photo; reused service
  cards; statement banner; philosophy principles as `<details>`; technique cards (name,
  description, decorative photo); team members (role, bio, portrait or decorative initials);
  promise claims, link and photo; section order.
- `frontend/tests/components/services-menu.test.tsx`: closed and `inert` by default; no cards
  or photos until first opened; opens
  and closes from the Services button; opens on mouse hover and closes when the mouse leaves
  the navbar; a click after hover keeps it open; touch hover is ignored; one card per service (code, description, link,
  decorative photo); category filters; link to all services; closes on Escape (focus
  returns), outside click, followed link and scroll down; stays open on inside clicks;
  carousel arrows shown only when useful, one page per click.
- `frontend/tests/components/service-page.test.tsx`: hero (`<h1>`, code, description, photo,
  light-page marker), booking form (GET `/book`, hidden service, duration radios, first
  preselected), photo strip, specs `<dl>`, outcomes, step carousel (counter, arrows disabled
  at each end), expandable details, numbered aftercare, pairing links, gift link, reviews
  (empty-state invitation; average, stars and cards when present).
- `frontend/tests/app/service-pages.test.tsx`: each of the six service pages renders its name
  as the `<h1>` in `<main>` with a matching title; every menu entry and home-page card links
  to an existing page folder; no page repeats its hero photo; `createServicePage` throws for
  unknown slugs and pairings.
- `frontend/tests/components/disclosure-list.test.tsx`: one list item per entry, each body
  inside a closed `<details>`.
- `frontend/tests/config/site.test.ts`: site URL resolution (explicit URL, Vercel domain,
  localhost).
- `frontend/tests/app/site-layout.test.tsx`: announcement bar rendered, page content inside
  `<main>`, navbar and footer outside it.
- `frontend/tests/app/page.test.tsx`: home hero and every home section inside `<main>`; the
  gallery alternates videos and photos, opening and closing on a video, and shows every
  gallery video at least once.
- `frontend/tests/constants/videos.test.ts`: every video ends with a fallback file; each file
  starts playing before it has fully downloaded (`moov` before `mdat`), runs at most 60 s and
  averages under 2 Mbit/s; posters are the size they declare; no unused file in
  `public/videos/`; and the home hero serves the upright film to phones held upright, a wide
  crop to everything else, all cut from one take (same length).
- `frontend/tests/constants/photos.test.ts`: every photo and icon is on disk at the size it
  declares and within its size budget, no file is listed twice, and no unused file sits in
  `public/images/`.
- `frontend/tests/lib/pricing.test.ts`: regular and offer prices, groups, unlisted lengths and
  the offer's end. `whatsapp.test.ts`: the `wa.me` link, safely encoded. `links.test.ts`: other
  sites open in a new tab with `noopener noreferrer`, this site's links don't.
- Booking on Fresha: `tests/app/page.test.tsx` checks that no link on the home page goes to
  `/book` and that every Fresha link opens in a new tab; `next-config.test.ts` checks the
  `/book` redirect; the navbar, service page and packages tests check their own "Book" links.
- `frontend/tests/config/analytics.test.ts`: the Google tag loads only on the production site
  (not in development, not on a preview deployment), uses the configured container, and the
  Content-Security-Policy allows Google's hosts while still refusing every other origin.
- `frontend/tests/app/seo.test.ts`: every page's canonical, own preview, title and
  description length, and that no two pages share a title or description.
- `frontend/tests/app/sitemap.test.ts`: the sitemap lists every page once on the site's
  domain (with treatment photos and post dates), leaves out /coming-soon; robots.txt; which
  deployments may be indexed.
- `frontend/tests/lib/structured-data.test.ts`: JSON-LD escaping, the business, treatments
  and their prices, breadcrumbs, the menu, blog posts and the FAQ.
- `frontend/tests/app/about-page.test.tsx`: About content inside `<main>`; page `title` and
  `description` metadata.
- `frontend/tests/app/render-page.tsx` (helper): renders a page inside the site layout.
- `backend/tests/config.test.ts`: defaults, valid values, invalid `NODE_ENV` and `PORT`,
  error shape.
- `backend/tests/app.test.ts`: composition root builds config.
