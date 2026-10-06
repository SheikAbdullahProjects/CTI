# Cloudive Tech Innovation — company website

A single-page, high-conversion marketing site for **Cloudive Tech Innovation** (Web & App
Development, Digital Marketing, AI Automation).

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4**, animated with
**Framer Motion + GSAP ScrollTrigger + Lenis**, and themeable dark/light via CSS tokens.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run test:apps-script  # runs the Sheet/Gmail script against stubbed Google APIs
npm run check:contact     # health-checks the deployed script and submits a real test enquiry
```

Set the canonical URL for metadata/sitemap/robots in production:

```bash
NEXT_PUBLIC_SITE_URL=https://www.cloudivetechinnovation.in
```

## Animation architecture

| Layer | Used for | Where |
| --- | --- | --- |
| **Framer Motion** | Component transitions, staggered reveals, hover states, carousels, modals, counters, the success confetti | every section |
| **GSAP + ScrollTrigger** | Pinned horizontal process timeline, AI pipeline rail scrub, parallax | `components/sections/process.tsx`, `ai-spotlight.tsx` |
| **Lenis** | Site-wide inertia scrolling, synced to a single `gsap.ticker` frame loop | `components/providers/smooth-scroll-provider.tsx` |
| **CSS keyframes** | Composited-only ambient work (blobs, marquee, float, conic ring) — no main-thread cost | `app/globals.css` |

Notes:

- Lenis drives **native window scroll**, so ScrollTrigger `pin` + `scrub` work without a
  scroller proxy. `lenis.on("scroll", ScrollTrigger.update)` keeps them frame-synced.
- Scroll control outside of React (footer button, chip handlers) goes through the
  imperative `scrollApi` in `lib/scroll.ts`; inside components use `useScrollApi()`.
- `prefers-reduced-motion` is honoured three ways: Lenis is not started, GSAP effects are
  scoped inside `gsap.matchMedia()`, and Framer Motion runs with `reducedMotion="user"`.
  The process timeline falls back to a vertical, scroll-drawn list.

## Design system

Tokens live in `app/globals.css` as CSS variables (`--bg`, `--surface`, `--brand`,
`--brand-2`, `--brand-3`, …) exposed to Tailwind through `@theme inline`, so
`bg-bg`, `text-muted`, `border-border` and the brand gradients adapt to both themes.

Custom utilities: `glass`, `glass-strong`, `text-gradient`, `gradient-brand`, `bg-grid`,
`bg-noise`, `mask-fade-x`, `popular-ring`, `section-pad`, `container-x`.

Fonts: **Inter** (UI) + **Space Grotesk** (display) via `next/font`.

## Content

All copy, case studies, pricing, team, testimonials and posts are typed data in
`lib/content.ts` — edit there rather than in the section components.

Case-study artwork and the AI orb are generated from CSS/SVG (no binary assets), so the
site renders identically offline and re-themes automatically. Swap in real photography by
replacing `components/visuals/project-visual.tsx` / the team tiles with `next/image`.

## Contact form

`components/sections/contact.tsx` posts to the route handler in `app/api/contact/route.ts`,
which validates server-side (plus a honeypot and length caps), then delivers the enquiry to a
**Google Sheet** and **email** through a Google Apps Script web app:

```
contact form → /api/contact → Apps Script → Sheet row
                                          ↘ email to the team
```

Set `CONTACT_SHEET_WEBHOOK_URL` (and optionally `CONTACT_SHEET_WEBHOOK_SECRET`) — see
[docs/contact-form-setup.md](docs/contact-form-setup.md) for the deploy steps,
[docs/apps-script/Code.gs](docs/apps-script/Code.gs) for the script itself,and [.env.example](.env.example) for the full variable list. `npm run check:contact` verifies the
deployed script end to end — health check, one real submission, and confirmation that the row
landed and Gmail accepted the notification.

The row is written **before** the Gmail notification is attempted, and the outcome is recorded
in an `Email sent` column, so a mail outage can never lose an enquiry — `sendPendingEmails()`
re-sends anything missing a `Yes` and an hourly trigger can run it for you. A failed Sheet write
returns `502` rather than a false success, and an optional Resend sender can replace or join the
Apps Script mailer.

[docs/example-enquiries-sheet.csv](docs/example-enquiries-sheet.csv) is the sheet template
(import it, or let the script build the tab itself). `npm run test:apps-script` executes the
script locally against stubbed Google APIs and prints the sheet it produced.

With no target configured the route logs the enquiry and answers `{ stored: false }`, so local
development needs no secrets.

## SEO

Metadata, Open Graph, Twitter cards, robots directives and JSON-LD
(`Organization` + `ProfessionalService` + `WebSite`) are declared in `app/layout.tsx`.
`app/sitemap.ts` and `app/robots.ts` generate the crawler routes.

## Structure

```
app/                 layout, page, api/contact, sitemap, robots
docs/                contact-form-setup.md, example-enquiries-sheet.csv,
                     apps-script/ (Code.gs, appsscript.json)
components/
  layout/            navbar, footer, back-to-top, logo
  providers/         theme, smooth-scroll, motion
  sections/          hero, logos, services, why-us, process, portfolio,
                     ai-spotlight, testimonials, pricing, team, insights,
                     cta-banner, contact
  ui/                buttons, text, reveal, counter, marquee, stars,
                     spotlight-card, theme-toggle, social-icons, aurora
  visuals/           ai-orb, project-visual
lib/                 content.ts (site data), scroll.ts, utils.ts
scripts/             generate-logo-assets.mjs, test-apps-script.mjs
```
