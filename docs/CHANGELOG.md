# Changelog

## [Unreleased] — branch `phase-1-audit`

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
