# Changelog

## [Unreleased] — branch `phase-1-headers`

### Added
- **Security headers (T10)** in `netlify.toml`: Content-Security-Policy (own scripts only, Google Fonts, inline styles, same-origin fetch/forms, no framing), X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy; immutable caching for `/assets/*`. Tested in a browser on 5 routes with the exact header: 0 CSP violations.
- **Share image** `public/og-image.png` (1200x630, maroon, tagline) plus `og:image`, size, alt and `twitter:card=summary_large_image` on every route.

## [Unreleased] — branch `phase-1-audit`

### Changed (after approval, 2026-12-16)
- **Brand: maroon.** New tokens in `src/styles/tokens.css`: `--brand-fill #8a1c3c` (solid fills; white text 9.1:1), `--brand #e06a8c` / `--brand-hi` (text and borders on dark), `--accent #f0a878`. Surfaces have a faint warm tint. `--text-3` raised to pass AA. `--teal`/`--orange` variables renamed `--brand`/`--accent`.
- **Removed unverified proof:** hero stats (30+ / 5+ / 100%) and the About "30+ Projects shipped" badge.
- **Booking handoff wording** added under the hero buttons and in Contact: "Discovery calls for custom builds are booked through Red Agent Solutions, the development company I run."
- **Mobile layout:** hamburger menu (<=900px), single-column hero/about/services/blog/resources/contact, stacked footer, article padding, custom cursor hidden on touch devices.
- **Per-page SEO without new dependencies:** `src/seo.js` route map, `RouteSeo` (client head updates), `scripts/prerender.mjs` (build-time HTML + head for all 7 public routes, JSON-LD for home and articles). `netlify.toml` fallback now serves `/app-shell.html` so unknown URLs are not hydrated as the homepage. Build command unchanged (`npm run build`).

### Fixed
- Homepage blog cards now show the three real articles; titles match each article's H1 (previously all four cards mismatched, and two pointed to the same URL).
- Removed dead `href="#"` links: "All posts →", Twitter, LinkedIn, YouTube (shown again once real URLs exist).
- Project cards: no more dead "View project" links. BrandNameSites links to https://brandnamesites.com/; BillWise and MediaHub show "Case study coming soon". "See all projects →" renamed "Start a project →".
- Unknown URLs now render a 404 page (`noindex`) instead of an empty page.
- Contact form labels are associated with their inputs.
- "Skip for now" on gated resources is a keyboard-operable button.
- Visible keyboard focus ring; `prefers-reduced-motion` honoured; custom cursor only on fine-pointer devices.

### Added
- `public/robots.txt`, `public/sitemap.xml` (7 URLs), canonical link and basic Open Graph tags in `index.html`.
- `docs/` — Phase 1 documentation set.

### Security
- `npm audit fix`: `react-router-dom` 6.30.6. Total advisories 9 → 4. Remaining need major upgrades (React Router 7, Vite 8); scheduled.

## Previously delivered (applied to repo, **not yet deployed**)
- Projects section: Invigorate Hough and BNS Digital Shop cards; mobile breakpoint for Projects.
- `netlify/functions/subscribe.js` converted to ESM (`export async function handler`) to fix the Netlify bundling failure.

## Production (as of 2026-12-15)
- `shaycodes.com` serves commit `28c114d` (June 6, 2026).
