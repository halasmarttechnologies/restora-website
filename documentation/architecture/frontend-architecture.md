# Frontend Architecture

## Stack

- Next.js 16.4 (App Router, Turbopack), React 19, TypeScript (strict)
- Tailwind CSS v4 (CSS-first configuration in `src/app/globals.css`)
- Vitest + React Testing Library + jsdom

## Directory layout

```text
frontend/
├── public/            images/{brand,treatments,details,icons,social}, videos/{hero,gallery}, icons/
├── src/
│   ├── app/           Root layout (html/body, metadata), global styles (design tokens)
│   │   └── (site)/    Route group for public pages; does not appear in URLs
│   │       ├── layout.tsx   Shared frame: announcement bar, navbar, <main>, footer
│   │       ├── page.tsx     Home (/)
│   │       ├── about/page.tsx   About (/about)
│   │       ├── contact/page.tsx Phone, WhatsApp chat and contact form (/contact)
│   │       ├── corporate-wellness/page.tsx   Wellness for teams (/corporate-wellness)
│   │       ├── services/<service>/page.tsx   One folder per service (/services/<service>)
│   │       └── privacy/, terms/, accessibility/, faq/   Text pages on the shared PagePanel
│   ├── actions/       Server Actions ("use server"): newsletter sign-up, contact form
│   ├── components/    One folder per component (see below)
│   ├── config/        Runtime configuration (site metadata, env-derived values, feature switches)
│   ├── constants/     Static, compile-time content (copy, links, image paths)
│   ├── hooks/         Client hooks (use-scroll-direction, use-dismiss, use-touch-reveal)
│   ├── lib/           Framework-free logic (email, contact-form and attachment validation)
│   ├── styles/        Shared class strings (`PRIMARY_BUTTON`), for `<button>`, `<Link>` or `<a>`
│   └── types/         Shared domain types (NavLink, CallToAction, FeaturedService)
└── tests/             Mirrors src/ (components, app, actions, lib)
```

## Component rules

- Every component lives in its own lowercase folder: `components/<name>/<name>.tsx`.
- Each folder exposes a barrel `index.ts`; consumers import from `@/components/<name>`.
- A `<name>.types.ts` file holds the component's prop types. It is added only when the
  component has props (no empty files).
- Private sub-parts of a component live in the same folder and are not exported from the
  barrel (e.g. `navbar/mobile-menu.tsx`, `hero/hero-media.tsx`).
- Editable copy and link lists live in `src/constants/` (`home.ts`, `about.ts`,
  `navigation.ts`, …), not inside components, so content can change without touching markup.
- Components are Server Components unless interactivity requires `"use client"`.

## Pages

Every public page lives in the `app/(site)/` route group and renders **only its own
sections**: the group's `layout.tsx` supplies the announcement bar, the sticky navbar, the
`<main>` landmark (with the standard section gap) and the footer. To add a page:

1. Create `components/<page>/` with `<page>.tsx` composing one file per section, plus
   `<page>.types.ts` and `index.ts` (see `components/about/`).
2. Put its copy and image paths in `constants/<page>.ts`.
3. Add `app/(site)/<page>/page.tsx` that exports `metadata` (`title` is short, e.g. "About";
   the root layout's template appends "| Restora") and renders the page component.

Shared building blocks (`SplitRow`, `PillLink`, `ArrowButton`, `FeaturedServices`,
`DisclosureList`, `SocialGallery`, `AutoplayVideo`, `SectionHeading` / `SectionLabel`,
`TextLink`, `PagePanel`, `ContentSections`, `Packages`, `WhatsAppContact`) are reused across
pages instead of copied.

### Feature switches (`config/features.ts`)

`FEATURES` turns finished but unlaunched parts of the site off in one place. `giftCards` is
off: gift cards can't be bought yet, so the footer link, the service-page gift row, the FAQ
group and the contact reason are all left out. Turn it on and every one of them returns.

### Packages and pricing (`components/packages/`)

`Packages` is the price list on the home page (last, before the closing banner) and on
`/services` (after the cards), with `id="packages"` so a link can jump to it. Each group
("Sessions", "Packages") is a row of white `PackageCard`s: name, price, an optional note and a
"Book now" button. Sessions come from `REGULAR_PRICES` through `quote()`, so they follow any
running `OFFER` (usual price struck through) and "Book now" opens `/book`. Packages are listed
in `constants/packages.ts`; their "Book now" opens WhatsApp in a new tab with the package and
its price typed in.

### Corporate wellness (`/corporate-wellness`)

A `PagePanel` with a short introduction (`constants/corporate.ts`) and a `WhatsAppContact`
card whose chat opens with a corporate enquiry typed in. "Corporate" is in the main menu after
About, and in the footer. Add the company packages to `constants/corporate.ts` when they are
set.

### WhatsApp contact card (`components/whatsapp-contact/`)

`WhatsAppContact` is a white card with Restora's number (`tel:` link, "Call or WhatsApp"),
the opening hours (`OPENING_HOURS`) and a "Chat on WhatsApp" button that opens `wa.me` in a new
tab with the page's `message` typed in. Used on `/contact` (above the form) and
`/corporate-wellness`.

### Coming-soon page (`/coming-soon`)

`app/coming-soon/page.tsx` sits outside the `(site)` route group, so it has no navbar or
footer. `components/coming-soon/`: `ComingSoon` (composer: wordmark, tagline, "Under
Development" `<h1>`), `Countdown` (Client Component: `useSyncExternalStore` ticking once a
second, `role="timer"`; the server renders `--` placeholders; maths in `lib/countdown.ts`),
`OpeningOffer` (headline and price tiles, usual price in `<s>`), `TreatmentGrid` (the six
services from the catalogue), `BookingDetails` (WhatsApp tap-to-chat link, website, hours, offer
dates, partner line). Content: `constants/coming-soon.ts`. See the deployment guide for the
on/off switch and the private preview.

### Blog (`/blogs`, `/blogs/<slug>`)

- `components/blog/`: `BlogIndex` (the list), `BlogCard` (photo, meta, title as a stretched
  link, excerpt), `BlogMeta` (category · `<time>` · reading time), `BlogArticle` (one post in a
  readable column, a call to action, then "More from the blog").
- Posts are data in `constants/blog/posts.ts` (newest first); `constants/blog/index.ts` has
  the page copy and `getBlogPost` / `getMorePosts`.
- `app/(site)/blogs/[slug]/page.tsx` is one dynamic route: `generateStaticParams` pre-builds
  every post at deploy time, `generateMetadata` uses the post's title and excerpt, and an
  unknown slug calls `notFound()` (404). **Adding a post = adding one entry to `posts.ts`.**

### Booking (`/book`) and WhatsApp

A booking ends as a WhatsApp message from the visitor to Restora (`WHATSAPP` in
`constants/booking.ts`), written out in full. **Nothing is sent to or stored on our servers**:
there is no endpoint to spam or attack, no personal data at rest and no API key. The visitor
taps send in their own WhatsApp, and the team confirms there.

1. **Service page** (`service-page/service-booking.tsx`, a GET form to `/book`): length (each
   with its price per person; the usual price struck through while the offer runs), a row of
   dates and a start time. "Book now" carries the choice in the link:
   `/book?service=<slug>&duration=<min>&date=YYYY-MM-DD&time=HH:MM`.
2. **`/book`** (`components/booking/`): `BookingRequest` reads the link (`useSearchParams`,
   inside `<Suspense>` so the page stays pre-built) and checks every value against the menu
   and the calendar (`getBookingSelection`): a tampered link can't pre-fill anything not on
   offer. `BookingForm` shows treatment, length and people; date and time; then name,
   emirate, address, therapist preference and notes; and `BookingQuote`, the live total.
3. **Submit**: `validateBooking` checks it all again; if it passes, `bookingMessage` writes
   the message, `whatsappLink` builds the `wa.me` link, and it opens in a new tab
   (`noopener,noreferrer`). `BookingSent` then shows the reference (`RST-XXXXXX`), an "Open
   WhatsApp" link (in case the tab was blocked) and "Change booking" (the form is hidden, not
   removed, so what was typed is kept).

| File (`lib/booking/`) | Role                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `schedule.ts`         | UAE time (UTC+4), start times, notice, the booking window, formatting |
| `pricing.ts`          | `quote()`: offer or regular price per person, total and saving        |
| `selection.ts`        | Reads and checks a `/book` link                                       |
| `validate.ts`         | Checks the whole form; returns a typed `Booking` or field errors      |
| `text.ts`             | Cleans typed text before it enters the message (see below)            |
| `message.ts`          | The WhatsApp message, the `wa.me` link, the booking reference         |

Rules live in **`constants/booking.ts`**: hours (every 30 min from 10 am to midnight, with
`OPENING_HOURS` as people read them), notice (2 hours), window (30 days), up to 4 people, the
emirates served (Dubai), regular prices and `OFFER`. `OFFER` is `null` while no offer runs
(the grand opening ended on 16 December 2026). To run one, set it to an `Offer`; give it an
`endsAt` and the pages switch back to regular prices by themselves (the structured data on the
next deploy). A length with no listed price (45 min) is quoted by the
team.

Dates and times are worked out in the browser (`useNow`): pages are pre-built, so the server
can't know "today". Before the clock is read, the date row shows a short loading line.

**Security of the message.** Everything typed is cleaned (`cleanLine` / `cleanParagraph`):
WhatsApp formatting marks (`*`, `_`, `~` and the backtick), control characters, zero-width
characters and bidirectional overrides are removed, whitespace is collapsed and lengths are
limited. So a visitor can't type a bold "_Quote:_ AED 1" that passes for one of the message's
own lines, or hide or reverse text. The price always comes from the price list, never from
the form.

### Analytics (the Google tag)

Google Tag Manager container **GTM-5VC7N3VM**, added by `GoogleTag`
(`components/analytics/`) in the root layout, so it is on every page exactly once — Google
refuses more than one tag per page. `next/script` loads it `afterInteractive`, so it never
competes with the hero video or the first paint.

- **Settings** are in `config/analytics.ts`. `NEXT_PUBLIC_GTM_ID` points a deployment at a
  different container without a code change.
- **It only loads on the real production site** (`isAnalyticsEnabled`): never in `next dev`,
  never on a Vercel preview. A copy of the site should not report its page views as real
  visits. GTM's own Preview mode is unaffected, since it runs against the live site.
- **The Content-Security-Policy had to be opened for it** (`GOOGLE_TAG` in `next.config.ts`):
  `googletagmanager.com` for the container and any Google tag it loads, the
  `google-analytics.com` / `analytics.google.com` hosts for the measurements (GA4 picks a
  regional one, hence the wildcards), and `tagassistant.google.com` for Preview mode. Without
  these the container is blocked and no tag runs. **Anyone who can publish in the container
  can run JavaScript on this site**, so keep access to it tight; if GTM goes, remove the
  entries with it.
- **The privacy policy says so** (`constants/legal.ts`, "Cookies and analytics"). It
  previously promised no analytics cookies, which this makes untrue. There is no consent
  banner: visitors are told, not asked. See the note there before launching in a market that
  requires consent first.
- `tests/config/analytics.test.ts` fails if the tag would load outside production, or if the
  policy stops allowing Google, or starts allowing anything else.

### Search (SEO)

Every page is found by its own title and description, has one canonical address, previews as
itself when shared, and tells search engines what it is about.

- **Titles and descriptions**: `constants/seo.ts` (`HOME_SEO`, `PAGE_SEO`, `SERVICE_SEO`),
  written for the searches each page should win ("deep tissue massage at home", "massage
  UAE") and kept true to the page. Titles stay under 50 characters (the layout adds
  " | Restora"), descriptions 50–165.
- **`pageMetadata()`** (`config/metadata.ts`) gives every page its title, description,
  canonical URL (`alternates.canonical`) and its own Open Graph / X preview (`og:url` is the
  page; blog posts are shared as articles with their date). The canonical makes
  `/book?service=…`, the `restora.ae` redirect and preview deployments all count as one page.
- **`/sitemap.xml`** (`app/sitemap.ts`): every page, each treatment's and post's photo (image
  search) and each post's date. **`/robots.txt`** (`app/robots.ts`) allows everything and
  links the sitemap.
- **Preview deployments stay out of search**: on Vercel previews `robots.txt` disallows
  everything and every response carries `X-Robots-Tag: noindex, nofollow` (`isIndexable` in
  `config/site.ts`, mirrored in `next.config.ts`). `/coming-soon` is `noindex` everywhere.
- **Structured data** (JSON-LD, `lib/structured-data/`, rendered by `StructuredData`): the
  business on every page (`HealthAndBeautyBusiness` serving the UAE: hours, phone, price
  range); each treatment as a `Service` with its prices; the menu as an `ItemList`; posts as
  `BlogPosting`; the FAQ as `FAQPage`; and breadcrumbs. Built from the same constants as the
  pages, so they can't disagree. `serializeJsonLd` escapes `<`, `>` and `&`, so nothing in the
  data can close its `<script>`. Check changes with Google's Rich Results Test.
- **Photos as content**: treatment and post photos carry a description (`PHOTOS[…].alt`,
  `imageAlt`), used on their own page and for image search; repeated or decorative uses keep
  `alt=""`.
- `tests/app/seo.test.ts` fails if a page lacks its canonical or preview, has a title or
  description of the wrong length, or repeats another page's.

### Localization (`src/i18n/`)

- `messages/en.ts` holds all interface wording (buttons, labels, hints, form and error
  messages), grouped by feature. Functions build sentences with values in them
  (`messages.reviews.summary(4.5, 2)`), so another language can reorder words.
- `config.ts`: `LANGUAGE` (`<html lang>`) and `LOCALE` (dates: `formatDate`, fixed time zone).
- Components and Server Actions import `messages` from `@/i18n` instead of hard-coding text;
  page content (headings, copy) stays in `src/constants/`.
- To add a language: add `messages/<lang>.ts` typed as `Messages` (TypeScript lists anything
  missing) and select it in `config.ts`; for several languages at once, add a `[lang]`
  route segment and choose the messages per request.

### All services (`/services`)

`app/(site)/services/page.tsx` renders `ServicesOverview` (`components/services-overview/`):
every service as a card with the same category filters and cards as the desktop services
menu (`ServiceFilters`, `ServiceMenuCard` and the shared `useServiceFilter` hook from
`components/services-menu/`). One column on phones, two on tablets, three to four on desktop.
Content: `SERVICES_OVERVIEW` in `constants/services-menu.ts`. Both "View all services" links
(desktop menu, small-screen menu) open it.

### Service pages (`/services/<service>`)

Every service has its **own route folder** and its **own content file**; all six share one
layout component. To change a service, edit its content file; to change the layout of every
service page, edit `components/service-page/`.

```text
src/
├── app/(site)/services/
│   ├── deep-tissue/page.tsx          ─┐
│   ├── swedish-relaxation/page.tsx    │ one folder per service: metadata (title =
│   ├── sports-recovery/page.tsx       │ service name) + <ServicePage {...CONTENT} />
│   ├── prenatal/page.tsx              │
│   ├── signature-restora/page.tsx     │
│   └── reflexology/page.tsx          ─┘
├── constants/services/
│   ├── index.ts                      barrel: FEATURED_SERVICES, SERVICES
│   ├── catalogue.ts                  the menu: name, code, description, photo, link
│   ├── shared.ts                     copy shared by every service page (steps, aftercare,
│   │                                 gift, headings, gallery, row photos)
│   ├── create-service-page.ts        builds one page's props from the three sources above
│   ├── deep-tissue.ts … reflexology.ts   each service's own content
└── components/service-page/          the layout, one file per section
    ├── service-page.tsx              composes the sections (order documented at the top)
    ├── service-page.types.ts         all prop and content types
    ├── service-hero.tsx + service-booking.tsx
    ├── service-specs.tsx · service-outcomes.tsx · service-steps.tsx
    ├── service-details.tsx · service-aftercare.tsx · service-pairings.tsx
    ├── service-gift.tsx · service-reviews.tsx + review-card.tsx + star-rating.tsx
    └── section-label.tsx             small uppercase panel heading
```

Sections, top to bottom (mirroring the reference product page):

1. `ServiceHero`: off-white card under the navbar (`data-light-page`, so the navbar is dark);
   photo left; white panel right with the name (`<h1>`), code, lengths, description and
   `ServiceBooking` (length, date and time; see Booking).
2. `SocialGallery` ("felt by you"), the shared photo strip from the home page.
3. Six `SplitRow`s, alternating sides: `ServiceSpecs` (tagline + `<dl>` table),
   `ServiceOutcomes` (three large words), `ServiceSteps` (client carousel, one step at a time),
   `ServiceDetails` (`DisclosureList`), `ServiceAftercare` (`<ol>` with large numbers),
   `ServicePairings` (pill links to related services).
4. `ServiceGift`: gift-card row, shown only while `FEATURES.giftCards` is on.
5. `ServiceReviews`: average rating and review cards, or an invitation to share one when there
   are none. **Only add verified reviews**; none are included yet.

`ServiceBooking` is a `GET` form to `/book` (see Booking). Lengths and dates are radios styled
as pills (`has-[:checked]`); without JavaScript the length still works, and dates are chosen
on `/book`.

`createServicePage(slug, content)` finds the menu entry by slug and throws if it (or any
pairing) is missing, so a typo fails the build instead of shipping a broken page. It fills the
split rows from `shared.ts` photos in order, **skipping the hero photo**, so a page never shows
the same photo twice in a row.

**Adding a service**

1. Add it to `SERVICES` in `constants/services/catalogue.ts` (code, name, description,
   category, `href: "/services/<slug>"`, photo).
2. Create `constants/services/<slug>.ts` with `createServicePage("<slug>", { … })` (copy an
   existing file).
3. Create `app/(site)/services/<slug>/page.tsx` (copy an existing one and change the import).

The services menu picks it up automatically, and `tests/app/service-pages.test.tsx` fails if
a menu entry has no page folder.

### Text pages (contact, privacy, terms, accessibility, FAQ)

- `components/page-panel/`: `PagePanel` is the shared frame: an off-white card starting under
  the navbar, with a narrow centred column holding the `<h1>`, intro paragraphs and the page
  content. It carries `data-light-page`; while one is on the page the navbar uses dark text at
  the top (CSS only: `[body:has([data-light-page])_&]:text-brand-black/80` in `navbar.tsx`).
- `components/content-sections/`: `ContentSections` renders long-form copy (`ContentPage` in
  `constants/legal.ts` and `constants/accessibility.ts`): an `<h2>` per section with
  paragraphs, an optional list and an optional link.
- `components/faq/`: `FaqGroups` renders one labelled section per topic, each a
  `DisclosureList` of questions (`constants/faq.ts`).
- Privacy and Terms copy is a **placeholder that must be reviewed by a lawyer** before launch.
  The accessibility statement must stay truthful: update its "What we have done" and "Known
  limitations" lists whenever the site changes.

### Contact form (`components/contact/`)

- `contact-form.tsx` (Client Component): `useActionState` with the `sendContactMessage`
  Server Action. Errors appear under each field (`aria-invalid` + `aria-describedby`), the
  summary is a `role="alert"`, and typed values are returned by the server and restored. On
  success the form is replaced by a confirmation inside a persistent `aria-live` region.
- `form-field.tsx`: `TextField`, `TextAreaField`, `SelectField`. Each has a real (visually
  hidden) `<label>`; the design shows the label as the placeholder ("Email*").
- `attachment-field.tsx` + `use-attachments.ts`: optional images, added by the Upload button,
  drag-and-drop, or pasting anywhere in the form. They live in state and are appended to the
  `FormData` on submit.
- Validation rules live in `lib/contact.ts` and run in both places: the browser uses them for
  instant feedback on attachments, and the server runs every check again.

**Security**

- Server-side validation of every field (required, length limits, email format, reason must
  be one of `CONTACT_REASONS`).
- Attachments: up to 3 JPG/PNG/WebP images, 4 MB in total. The server reads each file's first
  bytes (its "magic number") and rejects anything that is not really an image, whatever its
  name or reported type.
- `serverActions.bodySizeLimit: "4.5mb"` in `next.config.ts`: large enough for the images,
  within Vercel's 4.5 MB request limit.
- A honeypot field (`website`, off-screen and `aria-hidden`) catches simple bots; they receive
  the normal success message so they learn nothing.
- Server Actions only accept `POST` requests from the same origin (built into Next.js), and the
  CSP's `form-action 'self'` stops forms posting elsewhere.
- Not yet connected: the message is validated but not sent (`TODO(contact)` in
  `actions/contact.ts`). Add rate limiting (e.g. per IP) when connecting it to a provider.

## Design tokens

Defined once in `src/app/globals.css`:

| Token                | Value           | Tailwind utility                |
| -------------------- | --------------- | ------------------------------- |
| `--color-background` | `#F1F0ED`       | `bg-brand-background`           |
| `--color-black`      | `#222222`       | `text-brand-black`              |
| `--color-white`      | `#FFFFFF`       | `text-brand-white`              |
| `--font-brand`       | Helvetica stack | `font-sans` (the default stack) |

Only `brand-*` colors may be used in components. Adding a color requires design approval and
an update to this table.

Usage: the page background is `--color-white`; the announcement bar is `--color-black` with
white text. `--color-background` (off-white) is used by the scrolled navbar and the service
cards. Opacity variants of brand colors (e.g.
`bg-brand-black/55`) are permitted for overlays; they introduce no new hues.

The `themeColor` value in `layout.tsx` mirrors `--color-white`, because Next.js metadata
cannot read CSS variables.

## Typography

The site uses one typeface stack, `--font-brand`:
`"Helvetica Neue", Helvetica, Arial, sans-serif` (no web fonts are downloaded), in **one
weight: regular (400)** for all text, headings included. It is set once on `body`; headings
inherit it through Tailwind's preflight.

Components must not set their own font family or weight (no `font-medium`, `font-bold`,
etc.); the single `body` rule covers the whole site.

## Home page

Layout (desktop reference measurements at 1900px wide): 43px side gutter; an announcement bar
11px from the top, 36px tall; a 30px gap; then a rounded (12px) media card filling the rest of
the viewport. On smaller screens the gutter shrinks to 12–24px.

- `AnnouncementBar` (`<aside aria-label="Announcement">`): black rounded strip, 11px white
  uppercase text, centered.
- `Navbar` (`<header>`, laid over the top of the hero card):
  - three columns: Services, About and Blogs on the left; the lowercase `restora.` wordmark in
    the center (the dot is `aria-hidden`, so the link is read as "Restora"); Search, Contact
    and Book on the right (links from `constants/navigation.ts`). On small screens the bar is
    Menu · wordmark · Search;
  - Search (`components/search/`): a button that opens a native modal `<dialog>`
    (`showModal()`: focus trap, Escape and an inert page come from the browser). The input
    filters every service as you type with `searchServices` (`lib/search.ts`: case-, accent-
    and punctuation-insensitive, every word must match the name, description, category, code
    or the service's `keywords` (everyday words such as "back", "feet", "pregnant"); name
    matches first). Results link to the service pages; a click on the backdrop or
    a result closes it, and the page behind does not scroll (`html:has(dialog[open]:modal)`);
  - reveal on scroll up: a zero-height `sticky` header docks the bar at the page's top padding
    (11px on desktop). At the top of the page it is transparent with white text. Scrolling down
    hides it (slides up and fades out); scrolling up brings it back as an off-white
    (`--color-background`) bar with `brand-black/80` text. Back at the top it is transparent
    again;
  - the direction comes from `hooks/use-scroll-direction.ts` (`top` | `down` | `up`; passive
    listener; movements under 8px are ignored; re-renders only when the value changes).
    `ScrollAwareHeader` is the navbar's client shell; it sets `data-scroll` and `data-menu`,
    and all styling stays in Tailwind `group-data-[scroll=…]:` / `group-data-[menu=…]:`
    classes;
  - below 1024px the link lists are hidden and `MobileMenu` (`navbar/mobile-menu.tsx`, Client
    Component) gives the same content as the desktop navbar: a `Menu` button
    (`aria-expanded` / `aria-controls`) slides down a full-width panel under the bar (same
    grid-row animation as the services menu, `inert` while closed). Inside:
    `MobileServiceList` (`mobile-service-list.tsx`), a `<details>` "Services" that expands to
    every service (photo, code, name) and "View all services", then every other page link.
    It closes on Escape (focus returns to the button), a tap outside (`useDismiss`) or a
    followed link. While open, the nav turns off-white via
    `has-[[data-mobile-menu=open]]:` classes; the panel scrolls inside itself if taller than
    the screen.
- Services menu (`components/services-menu/`, large screens): `Services` in the navbar is a
  button (`aria-expanded` / `aria-controls`) that slides a panel open inside the bar, which
  turns off-white while it is open.
  - `services-menu-context.tsx`: `ServicesMenuProvider` holds `open`; `useServicesMenu()`
    reads it.
  - `services-menu-trigger.tsx`: the navbar button. A mouse hover opens the menu; a click, tap
    or Enter / Space toggles it (a click right after a hover-open keeps it open).
  - `services-menu-panel.tsx`: the slide animation is the grid row going `0fr` → `1fr` (no
    measured heights) plus a fade; `inert` while closed. Followed links close it.
  - `service-filters.tsx`: toggle buttons (`aria-pressed`) that filter cards by `category`;
    the first filter has no category and shows everything.
  - `services-carousel.tsx`: snap-scrolling row (3 cards on `lg`, 4 on `xl`); white arrow
    buttons appear only when there is more to see and move one page per click.
  - `service-menu-card.tsx`: code badge, photo (zooms slightly on hover), name as a stretched
    link, description.
  - `ScrollAwareHeader` closes the menu on Escape (focus returns to the button), on a click
    outside the navbar (`hooks/use-dismiss.ts`), when the mouse leaves the navbar, and when the
    bar hides on scroll down.
  - Content: `SERVICES_MENU` in `constants/services-menu.ts`; the six services are
    `SERVICES` in `constants/services/catalogue.ts`. The cards (and their photos) are only
    rendered after the menu first opens (`hasOpened` in the context), so pages where nobody opens
    it download none of them.
- `Hero` (`<section>` labelled by its `<h1>`): eyebrow, large headline (46px desktop) and an
  outlined pill link, anchored bottom-left with 30px insets. Content comes from props, supplied
  by `constants/home.ts`.
- `HeroMedia`: the background layer. With no `video` prop it renders a neutral
  `brand-black/55` placeholder; with `video={VIDEOS.hero}` (a `VideoAsset`) it renders the
  shared `AutoplayVideo` (`eager`, decorative, `sizes="100vw"`) with its pause button in the
  bottom-right corner. A bottom scrim (brand black, 50% to transparent) keeps text legible over
  footage. One film serves every screen: phones and tablets held upright play it whole
  (`hero-mobile-v2.mp4`), wider screens a 16:9 band from the middle of the same frame
  (`hero-wide-1080p-v2.mp4`, `hero-wide-720p-v2.mp4`; the `-v2` files start 5 s into the take,
  and carry a new name because `public/videos` is cached for 30 days). Each has its own
  poster, and only the file
  that matches downloads.

### Shared video (`components/autoplay-video/`)

`AutoplayVideo` is used by the hero and by the photo strip's video tiles. It takes a
`VideoAsset` (`src/types/video.ts`): the encoded files, each with an optional `media` query, and
a poster with optional crops (`variants`). Every video on the site is declared once, in
`src/constants/videos.ts` (`VIDEOS`).

| File                      | Role                                                                    |
| ------------------------- | ----------------------------------------------------------------------- |
| `autoplay-video.tsx`      | Composes the poster, the `<video>` and its button (server component)    |
| `video-poster.tsx`        | The opening frame as an optimised `<picture>` (`getImageProps`)         |
| `video-player.tsx`        | The `<video>` with one `<source>` per file, and the play / pause button |
| `use-autoplay.ts`         | When to play and pause (on screen, tab visible, visitor's choice)       |
| `playback-preferences.ts` | `mayAutoplay()`: no autoplay for reduced motion or Data Saver           |
| `video-toggle.tsx`        | The play / pause button                                                 |

- **The poster appears at once.** It is the video's first frame, so the switch to the video is
  seamless. It goes through the image optimiser (resized, WebP at quality 95) with the
  caller's `sizes`; a `variants` image (e.g. the hero's upright poster for phones) is chosen
  with `<source media>`, and
  only the matching image downloads. `eager` (above the fold) loads it at high priority;
  otherwise it loads lazily. `preload` is not used: it would fetch the default crop on every
  screen.
- **The video downloads nothing until it plays** (`preload="none"`, no `autoplay` attribute).
  It plays while 25% or more is on screen and the tab is visible (`IntersectionObserver`,
  `visibilitychange`), and pauses when scrolled away. The browser then fetches the **first**
  `<source>` whose `media` matches, so only one file per visitor is downloaded.
- **Reduced motion or Data Saver:** no autoplay, so those visitors see the poster and download no
  video at all. The button still lets them play it.
- `VideoToggle` is a play / pause button (WCAG 2.2.2); once the visitor pauses, the video stays
  paused. A rejected `play()` (e.g. iOS Low Power Mode) is ignored and the poster stays.
- With `label` the video is announced (`aria-label`); without one it is decorative
  (`aria-hidden`). The poster is always decorative (`alt=""`).
- `className` is applied to both the poster and the video (e.g. `absolute inset-0 size-full
object-cover`); the poster comes first in the DOM, so the video paints over it once it has a
  frame (until then a `<video>` with no poster is transparent).

- First screen: `page.tsx` gives the hero a minimum height of the viewport minus the
  announcement bar and page padding, so the hero still fills the screen with sections below it.
- `FeaturedServices` (`<section>` labelled "Featured services", visually hidden `<h2>`): three
  service cards from `constants/services.ts` (type `FeaturedService` in `types/service.ts`).
  Desktop: three-column grid, 36px gap, cards 5:6. Below 1024px: horizontal scroll with snap
  points.
  - `ServiceCard`: off-white (`--color-background`) card with a large lowercase display word, a centred service icon (`iconSrc`), and the service name, duration
    and description. The `<h3>` link is stretched over the card, so the whole card is
    clickable.
  - Hover / keyboard focus: the icon fades and shrinks out, the service photo (`imageSrc`)
    fades in behind a brand-black scrim, and the text turns white. Transitions are disabled
    under `prefers-reduced-motion`.
  - Touch screens (`(hover: none)`) can't hover, so each card is wrapped in `RevealOnView`
    (`components/reveal-on-view/`, hook `hooks/use-touch-reveal.ts`): while 60% of a card is
    on screen it carries `data-revealed`, and the same change plays through the
    `in-data-revealed:` variants. Swiping to the next card reveals it and returns the last one
    to its icon. With a mouse nothing is observed and hover works as before.
  - Icons are `ICONS` in `constants/photos.ts` (`public/images/icons/`), transparent WebP in brand black
    (`#222222`). Source artwork on a coloured background is converted by mapping darkness to
    alpha and cropping to the artwork, so it sits cleanly on any brand surface.
- `FeatureBanner` (`<section>` labelled by its `<h2>`): full-width rounded photo card with a
  centred lowercase headline, short copy and a `PillLink`. Content from `HOME_FEATURE_BANNER`
  in `constants/home.ts`; photo from `PHOTOS`. Desktop ratio 21:10 (1800×857 at
  1900px), 16:9 from 640px, at least 520px tall on phones (`object-[30%_center]`, cropped
  towards the left of the photo). A 30% brand-black tint keeps the white text legible.
- `Editorial`: a stack of rows, each a photo square beside an off-white panel square
  (shared `SplitRow`, its own `<section>` labelled by the panel's `<h2>`). Desktop: two columns, 36px
  gap, photo side alternating start / end / start. Phones: photo first, then the panel. Content
  from `HOME_EDITORIAL` in `constants/home.ts`.
  - First row: `EditorialCarousel` (Client Component). One slide at a time (centred artwork,
    name, description, dark `PillLink`), a circular "Next slide" button that loops, and a
    large `1/3` counter. Each slide is a `role="group"` labelled "n of total" inside a polite
    live region; slides fade in (`animate-fade-in`, defined in `globals.css`, off under
    reduced motion). Its row heading is visually hidden.
  - Other rows: `StoryPanel` with a lowercase headline, short copy and a dark `PillLink`,
    anchored to the bottom of the panel.
- `BrandStory`: two blocks from `HOME_BRAND_STORY` in `constants/home.ts`; photographs
  from `PHOTOS` (see Images below).
  - `SocialGallery` (Client Component): off-white panel with a lowercase heading, a dark
    "Find us on social" `PillLink`, and a horizontally scrolling photo strip (snap points,
    hidden scrollbar, ~3.5 photos visible on desktop). Below it, a thin progress line and left
    / right `ArrowButton`s that scroll 80% of the visible width and disable at either end.
    **Phones (below 640px) show the pictures alone**: no panel, heading or link, and one
    square-cornered tile at a time running edge to edge (`-mx-3` cancels the page gutter).
    The heading stays as `sr-only`, since `aria-labelledby` points at it to name the section,
    and the progress line and arrows stay inside the gutter. Used by the home page and every
    service page, so both change together.
    Smooth scrolling comes from CSS, so reduced-motion users get instant jumps. Photos carry
    real `alt` text (they are content, not decoration).
  - Values row (`SplitRow`, photo on the right): `ValuesPanel` with a large statement, a dark
    `PillLink`, and an expandable list built on native `<details>` (no JavaScript); `+`
    rotates to `×` when open. Row heading is visually hidden.
- `Packages` (see Packages and pricing): the price list, after the values row.
- `MilestoneBanner` (`components/milestone-banner/`, content `HOME_MILESTONE`): the closing
  wide photo card (4:5 phones, 16:9 tablets, 9:5 desktop) with an uppercase headline and light
  `PillLink` in the top-left over a soft top scrim, just above the footer.
- `Footer` (`<footer>`, outside `<main>`): off-white rounded card. Content from
  `constants/footer.ts` (`FOOTER_CONTENT`).
  - Oversized lowercase wordmark, decorative (`aria-hidden`). Sized in container units
    (`@container` + `text-[34.3cqw]`) so `restora.` spans the footer's width at every size.
  - Below a divider: newsletter sign-up (left, with a vertical divider on desktop) and a
    `nav` labelled "Footer" with four `FooterColumn`s (Navigate, Social, Official, Support).
    Social lists only the accounts in `constants/social.ts` (Instagram, `@restora_ae`), which
    also feed the business's `sameAs` in the structured data.
    Column items are links or plain text notes; external links open in a new tab with
    `rel="noopener noreferrer"`.
  - `NewsletterForm` (Client Component): labelled email field + Subscribe button using
    `useActionState` with the `subscribeToNewsletter` Server Action (`src/actions/newsletter.ts`).
    The result is announced in a `role="status"` line; the button shows "Subscribing…" while
    pending. Email validation lives in `src/lib/newsletter.ts` (`normalizeEmail`).
  - **Not connected yet:** the action validates the address but does not store or send it.
    Connect it to the chosen email provider at the `TODO(newsletter)` line before launch.
  - The copyright year is a fixed string (computing it would make the page dynamic under
    `cacheComponents`); update it each January.
- `SplitRow` (shared): two equal squares, a photo and an off-white content panel; `mediaPosition`
  sets the photo side on desktop. Used by `Editorial` and `BrandStory`.
- `ArrowButton` (shared): small round outlined arrow button (`direction` left / right) for
  carousel and gallery controls.
- `PillLink` (shared): outlined pill call-to-action. `tone="light"` (default, white) over
  photos and video; `tone="dark"` (brand black) on light panels. Takes a `CallToAction`
  (`types/call-to-action.ts`) plus an optional `className` for spacing.

## About page (`/about`)

`components/about/about.tsx` composes the sections below (one file each); content and image
paths come from `ABOUT_CONTENT` in `constants/about.ts`. Images reuse existing site photos.

- `AboutHero` (`<section>` labelled by the page's `<h1>`): wide photo card (4:5 phones, 16:9
  tablets, 21:9 desktop), heading and dark `PillLink` in the bottom-right corner. The image is
  the page's largest paint, so it loads eagerly with `fetchPriority="high"` (Next.js 16
  deprecates `priority`). The heading and light `PillLink` are white, bottom-left; top and
  bottom scrims keep the navbar and heading legible over the light photo.
- `FounderNote`: off-white panel, small uppercase label, centred `<blockquote>` inside a
  `<figure>` with a `<figcaption>` sign-off. Quotation marks come from CSS (`open-quote` /
  `close-quote`), so the copy stays plain text.
- Offering row: shared `SplitRow` (photo left) with `OfferingPanel`: lowercase heading, copy,
  dark `PillLink`, and a divided list of links. The links are derived from
  `FEATURED_SERVICES`, so they always match the service cards.
- `FeaturedServices`: the same service cards as the home page.
- `StatementBanner`: wide photo shown in greyscale (fits the black-and-white palette) under a
  25% black tint, with one centred statement as the `<h2>`.
- `panel-intro.tsx`: `PanelHeading` (the lowercase `<h2>` shared by the panels below) and
  `PanelIntro` (that heading plus a line of intro copy).
- Philosophy row: shared `SplitRow` (photo left) with `PhilosophyPanel`: lowercase heading,
  short copy, and the shared `DisclosureList` of principles pinned to the bottom.
- `Techniques`: off-white panel with a heading, copy and a list of `TechniqueCard`s (square
  photo, uppercase `<h3>` name, one-line description); 2 columns on phones, 4 on desktop.
- `PromiseBanner`: off-white card with a visually hidden `<h2>`, a `<ul>` of short claims
  separated by CSS dots, a dark `PillLink` and a wide photo.

`DisclosureList` (`components/disclosure-list/`) is shared with the home page's values panel:
a divided `<ul>` of native `<details>` items, so it needs no JavaScript.

### Favicon, app icons and link previews

The icons are the logo's lowercase "r" in brand off-white (`#F1F0ED`) on a brand-black
(`#222222`) tile, in the brand typeface at regular weight (Arial, the brand stack's fallback,
whose "r" matches Helvetica's). Declared in `src/config/metadata.ts` and used by the root
layout and `app/manifest.ts`.

| File (`public/`)                   | Size                  | Used for                                       |
| ---------------------------------- | --------------------- | ---------------------------------------------- |
| `icons/favicon.ico`                | 16, 32, 48 (one file) | Browser tab (also served at `/favicon.ico`)    |
| `icons/icon-192.png`, `-512`       | 192, 512              | Bookmarks, search results, Android             |
| `icons/apple-touch-icon.png`       | 180, opaque square    | iPhone / iPad home screen (iOS rounds corners) |
| `icons/icon-maskable-512.png`      | 512, safe-zone art    | Android adaptive icons (manifest, `maskable`)  |
| `images/social/og-towel.jpg`       | 1200 × 630            | Link previews (`og:image`, `twitter:image`)    |
| `images/social/og-coming-soon.jpg` | 1200 × 630            | Link previews while coming-soon mode is on     |

- Every size is drawn at 2048 px and scaled down, so edges stay smooth. The "r" is centred
  optically (halfway between its ink box and its centre of mass, since the stem outweighs the
  arm) and fills 60% of the tile's height on the tab icons, whose corners are rounded (22%)
  and transparent. The Apple icon is an opaque square with the "r" at 52%; the maskable icon
  keeps it at 46%, inside Android's safe circle. The 16-48 px sizes get a light sharpen
  (unsharp mask, radius 0.5, 35%) so the stem stays crisp without a halo.
- Link previews: `socialMetadata()` (`src/config/metadata.ts`) builds the `openGraph` and
  `twitter` (`summary_large_image`) tags. The root layout uses the full-site image; the
  coming-soon page uses its own image and the offer text, so shared links show it while that
  mode is on and switch back automatically at launch. URLs are made absolute with `metadataBase` (the site URL, see deployment guide), so previews only
  work from the deployed site. No `og:url` is set, so each shared page keeps its own address.
- `/images/social/*` is sent with `Cross-Origin-Resource-Policy: cross-origin` so other sites'
  preview cards may show it; everything else stays `same-origin`.
- To replace the icons or preview, keep the same file names and sizes (or use new names and
  update `src/config/metadata.ts`; see the caching note in the deployment guide).

### Images

Every photograph is declared once in `src/constants/photos.ts` as `PHOTOS`, and every
line-art treatment mark in the same file as `ICONS`. Pages reference an entry
(`PHOTOS.deepTissue.src`), never a path, so one edit there changes a picture everywhere it
appears, and the browser downloads it once even when several sections show it. The files
under `public/images/` are laid out to match:

| Folder        | Holds                                                      |
| ------------- | ---------------------------------------------------------- |
| `brand/`      | signature detail shots, e.g. the embroidered Restora towel |
| `treatments/` | one photograph per treatment, named after its slug         |
| `details/`    | close-ups used by editorial rows, banners and the gallery  |
| `icons/`      | line-art treatment marks in brand black on white           |
| `social/`     | 1200 x 630 link-preview images (see Link previews above)   |

`tests/constants/photos.test.ts` fails if a declared file is missing, is not the size it
declares, is over budget (450 KB a photo, 80 KB an icon), or if a file sits in
`public/images/` that no entry points at.

A stored photo is a **master**, not what a visitor downloads: `next/image` resizes and
re-encodes it per screen as **WebP at quality 95** (`images.formats` and `images.qualities` in
`next.config.ts`; 95 is the only allowed quality, so every image gets it). Photos are cropped
with `object-cover`.

Why not AVIF, and why 95: `next/image` scales its `quality` by 50/80 for AVIF, so AVIF never
gets above encoder quality 63, and Restora's dark, low-key photos lose skin, stubble and towel
texture to it. Measured against the original photos at 1080 px (VMAF; 95+ is
indistinguishable): AVIF at the default quality 75 scored 87-89, AVIF at its best 92-93, WebP
90 93-94, **WebP 95 95-96**. WebP 95 costs about 60-90 KB for a 1080 px photo.

#### Adding or replacing a photo

1. **Store the photographer's file as delivered** (a high-quality JPEG; about 2000 px wide is
   ample). Do not re-compress it: the optimiser compresses it once for each screen, and every
   extra pass loses detail (re-encoding these masters as WebP cost about 2 VMAF points). Check
   it carries no location data first, since `public/` files are downloadable as they are; if
   it does, strip the metadata without re-encoding.

2. When **replacing** a photo, give the new file a new name. `public/images/*` is cached in
   visitors' browsers for 30 days (`next.config.ts`), so a reused name keeps showing the old
   picture for a month.
3. Add or update its entry in `src/constants/photos.ts` with the file's real pixel size:

   ```sh
   ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 <file>
   ```

4. Point the page at `PHOTOS.<name>.src` and delete the file it replaced. The test fails
   while an unused file is left in `public/images/`.

- **`sizes` must match the layout.** It tells the browser how wide the image is drawn, so it
  can pick the smallest file that is sharp enough. Write one condition per breakpoint where the
  width changes (e.g. the gallery tiles: `(min-width: 1024px) 28vw, (min-width: 640px) 40vw,
70vw`). A value that is too large makes every visitor download a bigger file than needed.
- **Above the fold** (page heroes): `loading="eager"` and `fetchPriority="high"`. Everything
  else stays lazy (the default).
- **Hidden UI** (dialogs, menus): render images only while it is open. A closed `<dialog>` is
  not displayed, but the browser's preload scanner still fetches images it finds in the HTML
  (see the search dialog).

### Gallery videos

Five portrait clips fill the six video tiles of the "you + restora" strip: the `gallery*`
entries in `VIDEOS` (files in `public/videos/gallery/`, one file each, named after what they
show). They are items with `type: "video"` and a `video` in `HOME_BRAND_STORY.gallery.items`
(`constants/home.ts`), alternating with the photos and opening and closing on a video
(`galleryCityView` appears twice). Each needs an `alt` description. The service pages reuse
the same strip ("felt by you").

Only the tiles on screen play: each clip downloads nothing until its tile scrolls into view
(`preload="none"`), and pauses again when it leaves. `tests/app/page.test.tsx` checks the
alternation and that every gallery video is shown at least once.

### Responsive design

Checked at 320, 390, 768, 1024, 1440 and 2560 px wide and on a landscape phone (844 × 390):
no horizontal scrolling anywhere.

- **Tap targets:** every link and button is at least 24px tall (navbar buttons 36px,
  expandable rows the full 56px row); extra padding is balanced by negative margins so the
  layout doesn't move.
- **Phones and in-app browsers** (Instagram, Facebook, TikTok, news apps): form fields use 16px
  text below `sm` (smaller text makes iOS zoom the page on focus); menu tap targets are at least
  36px tall; heights use `svh` so collapsing browser toolbars don't cause jumps.
- **Notched phones:** `viewportFit: "cover"` plus `env(safe-area-inset-*)` padding on `<body>`.
- **Forced dark modes:** `colorScheme: "light"` and `color-scheme: light` stop web views and
  browsers that auto-darken pages from inverting the palette.
- **Landscape phones:** the custom `short:` variant (`max-height: 500px`, in `globals.css`)
  lowers the hero's minimum height so the headline and button are on the first screen.
- **Tablets:** split-row photos are 3:2 between `sm` and `lg` (square photos at full width were
  ~720px tall).
- **Large monitors:** the page frame is capped at 1920px and centred.

### Adding or replacing a video

Videos are background loops: muted, under a minute. Encode them for the web before adding
them; a test (`tests/constants/videos.test.ts`) fails if a file is missing, cannot start
playing before it has fully downloaded, runs over 60 seconds, averages more than 2 Mbit/s (the
cap is per second, so a longer clip may be bigger but never heavier to stream), if a poster's
declared size is wrong, or if a file in `public/videos/` is not used.

1. **Encode** with [FFmpeg](https://ffmpeg.org) (on Windows: `winget install
Gyan.FFmpeg.Essentials`). H.264 plays everywhere with hardware decoding; `-an` drops the
   audio track (the video is always muted); `+faststart` lets playback begin before the whole
   file has arrived. `-crf` sets quality: lower is better and bigger. 26–27 suits the wide
   hero, which is drawn under text and a tint: the upright file is 1080 x 1920 at 24 (VMAF
   91.8; 720 px wide measured 85–87 on a 1080 px phone screen, so it is not worth the saving)
   and the wide crop 1920 x 1080 at 27 (VMAF 86.0 at 1.74 Mbit/s; a crop keeps more detail per
   pixel than a downscale, so it needs more bits for the same score — 26 measured 87.4 but ran
   over the 2 Mbit/s cap across the whole film). Measure the whole film, not a sample: a busy
   stretch can push the average over a cap a 10 s test clears. The gallery uses 22,
   which measured VMAF 92.7–97.2 against the
   4K camera files (95+ is indistinguishable) at 0.7–1.2 Mbit/s. Camera footage in 10-bit
   4:2:2 is converted to the 8-bit 4:2:0 every browser plays by `-pix_fmt yuv420p`, and
   rotated upright automatically.

   ```sh
   H264="-c:v libx264 -preset veryslow -profile:v high -pix_fmt yuv420p -movflags +faststart -an"

   # Wide (landscape) source: 1080p and 720p.
   # Use fps=25 if the source is 50/60 fps; slow motion doesn't need more.
   ffmpeg -i in.mp4 -vf "fps=25,scale=1920:-2:flags=lanczos" $H264 -crf 27 name-wide-1080p.mp4
   ffmpeg -i in.mp4 -vf "fps=25,scale=1280:-2:flags=lanczos" $H264 -crf 26 name-wide-720p.mp4

   # Upright source, e.g. the hero film: whole frame for phones, 16:9 band for wider screens.
   # Pick the band by eye (`crop=W:H:0:<y>`): a tight upright shot has little to spare.
   UPRIGHT="scale=2160:3840,crop=2160:1216:0:950"
   ffmpeg -i in.mp4 -map 0:v:0 -vf "fps=25,scale=1080:1920:flags=lanczos" $H264 -crf 24 name-mobile.mp4
   ffmpeg -i in.mp4 -map 0:v:0 -vf "fps=25,$UPRIGHT,scale=1920:1080:flags=lanczos" $H264 -crf 27 name-wide-1080p.mp4
   ffmpeg -i in.mp4 -map 0:v:0 -vf "fps=25,$UPRIGHT,scale=1280:720:flags=lanczos" $H264 -crf 25 name-wide-720p.mp4

   # Portrait clip, e.g. the gallery: one 720px-wide file, named after what it shows.
   ffmpeg -i in.mp4 -map 0:v:0 -vf "fps=25,scale=720:-2:flags=lanczos" $H264 -crf 22 name.mp4

   # Phone footage smaller than 720px wide: keep its own size and frame rate (never upscale).
   ffmpeg -i in.mov -map 0:v:0 $H264 -crf 20 name.mp4
   ```

2. **Make the poster from the first frame** (the same frame the video opens on), at full
   quality; the image optimiser resizes it per screen. A video with its own phone film gets a
   phone poster from that film's first frame:

   ```sh
   WEBP="-frames:v 1 -c:v libwebp -quality 95"
   ffmpeg -i in.mp4 -vf "scale=1920:-2:flags=lanczos" $WEBP name-poster-wide.webp
   ffmpeg -i in.mp4 -vf "scale=1080:1920:flags=lanczos,format=yuv420p" $WEBP name-poster-mobile.webp

   # Portrait clip: same scale as its video.
   ffmpeg -i in.mp4 -vf "scale=720:-2:flags=lanczos,format=yuv420p" $WEBP name-poster.webp
   ```

3. **Put the files in their own folder** in `public/videos/` (e.g. `public/videos/hero/`).
4. **Declare the video in `src/constants/videos.ts`**: its `sources` (most specific first, the
   fallback without `media` last) and its `poster` with the real `width` / `height` (and
   `variants` for the phone poster). Copy the hero entry for a wide video, a gallery entry for
   a portrait clip. Only renditions of the same video carry a suffix (`-1080p`, `-720p`,
   `-mobile`); a single-file clip is just `name.mp4`.
5. **Use it**: `video: VIDEOS.<name>` in the page's constants.
6. **Always use new file names when replacing a video** (e.g. add `-v2`). Browsers keep video
   for 30 days and cache it in byte ranges; reusing a name can mix old and new pieces. Delete
   the old files.

### Pending content

- **Reviews** (`reviews` in each `constants/services/<slug>.ts`) are empty; each service page
  invites visitors to share their experience instead. Add only real, verified reviews:
  presenting invented reviews as genuine is illegal in many jurisdictions.
- All copy and nav links are placeholders and need brand approval. Service cards show a
  duration rather than a price until pricing is confirmed.
- **Founder photo** of Bilal and Heidi for the About page: to follow from the client.
- **Corporate wellness** packages and details: to follow; the page has an introduction and a
  WhatsApp enquiry until then.
- **Packages layout**: a reference site was mentioned but not yet supplied.
- **Late hours**: Friday to Sunday may extend to 2am once the client confirms.
