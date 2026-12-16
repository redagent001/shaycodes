# 01 — Website Audit Report (Phase 1)

**Site:** https://shaycodes.com · **Audit date:** 2026-12-15 · **Repo baseline:** `master` @ `28c114d` + Projects update + `subscribe.js` ESM fix (commit `a270a27` on branch `phase-1-audit`)

## 1. How this was verified

| Source | What it covered |
|---|---|
| Full source read | Every file in `src/`, `netlify/functions/`, config files, `index.html` |
| `npm ci`, `npm run build`, `npm audit` | Build health and dependency risk |
| Headless Chromium against `vite preview` | Routes, link targets, 404 behaviour, form labels |
| Netlify (read-only) | Projects, current production deploy, form config, secret-scan result |
| MailerLite (read-only) | Custom fields and automations only. Groups, segments and auth status were **not** reviewed |
| Contrast math | WCAG ratios computed from `tokens.css` |

**Not verified (no access or blocked):** live-page rendering in a browser (the fetch tool only sees the empty SPA shell), Netlify environment variable *names/values*, function logs, Firebase (none in repo), analytics (none in repo), external site contents (redagentsol.com, blueprint.brandnamesites.com — fetch not permitted this session), YouTube channel (no URL in repo).

## 2. Architecture as found

- **Framework:** Vite 5 + React 18 + `react-router-dom` 6, CSS Modules, client-side rendered SPA. No TypeScript, no state library, no UI kit.
- **Hosting:** Netlify. Production `shaycodes.com` is the Netlify project **`shaycodesdev`** (branch `master`, GitHub `redagent001/shaycodes`).
- **Backend:** one Netlify Function, `subscribe` → MailerLite API. Contact form uses Netlify Forms (honeypot on, reCAPTCHA off; 2 submissions to date, most recent today).
- **Database / Auth / Admin:** **none.** There is no Firebase or Firestore dependency in `package.json` and no admin interface. All content (blog cards, projects, services, resources) is hard-coded in JSX.
- **Routes (7):** `/`, `/blog/full-stack-apps`, `/blog/flow-designer-patterns`, `/blog/firestore-data-modeling`, `/resources/build-buy-hire`, `/resources/app-audit`, `/resources/solo-dev-stack`.
- **Components:** Nav, Footer, Cursor, ScrollReveal, PostLayout (+ PostHero/PostBody/Callout/FAQ/PostCTA). Reusable and worth keeping.
- **Design tokens:** `src/styles/tokens.css` — near-black surfaces, teal `#0d9e87`, orange `#e8622a`, Outfit / DM Sans / DM Mono.

## 3. Production deployment status — action needed

The current production deploy (`6a24ac93…`, state *ready*) is commit **`28c114d` "feat: activate Solo Dev Stack whitepaper"**, built **June 6, 2026**. That means:

1. The BNS Digital Shop and Invigorate Hough project cards are **not live**.
2. The `subscribe.js` ESM fix is **not live**. The deployed function is the pre-fix build, which works today, but any new build of the old file fails Netlify bundling.
3. Three Netlify projects exist for this brand: `shaycodesdev` (production, `shaycodes.com`), `shaycodes` (`shaycodes.netlify.app`, older deploy) and `shaycodesos` (a separate app). The duplicate `shaycodes` project should be reviewed, **not deleted** without your approval.

The latest deploy's secret scan found **no secrets** in 45 scanned files.

## 4. Status of the ten known issues

| # | Issue | Finding | Status |
|---|---|---|---|
| 1 | Blog titles link to unrelated articles | **Confirmed — worse than reported.** All 4 homepage blog entries had titles that did not match the page they linked to. | **Fixed** on branch (cards now show the 3 real articles; browser-verified title = page H1) |
| 2 | Multiple articles use the Firestore URL | **Confirmed.** Two cards ("Why I Use Vite…", "My Exact Netlify + Firebase Deployment Workflow") pointed to `/blog/firestore-data-modeling`. Those two articles do not exist. | **Fixed** (cards removed; titles kept in Content Inventory as backlog) |
| 3 | Booking redirects to Red Agent Solutions unexplained | **Confirmed.** Nav, hero, contact, form sub-text and every article CTA go to `redagentsol.com/intake` in a new tab with no explanation. | **Open** — needs your wording approval (see approvals) |
| 4 | Developers and business owners not separated | **Confirmed.** One linear page; hero and services speak to business owners, resources split both ways. | Open — Phase 2 "Choose your path" |
| 5 | Skills have no dedicated pages | **Confirmed.** Skill tags are decorative. | Open — Phase 2 `/tech-stack` |
| 6 | YouTube not on homepage | **Confirmed.** The YouTube social link is `href="#"`. No channel URL in the repo. | Open — need channel URL |
| 7 | Proof relies on numbers | **Confirmed.** Hero and About show `30+`, `5+`, `100%`; no testimonials or case studies. | Open — see §5 |
| 8 | Few purchasing options | **Confirmed.** Only the contact form, the intake link and free gated resources. | Open — Phase 3 |
| 9 | Portfolio cards lack detail pages | **Confirmed.** 3 of 5 cards had `href="#"`. | **Partly fixed:** dead links removed, BrandNameSites linked to brandnamesites.com, BillWise/MediaHub show "Case study coming soon". Detail pages are Phase 2. |
| 10 | Verify links/forms/nav | See §6 | Done; fixes applied |

## 5. Claims verification (nothing below can be confirmed from the repo)

| Claim (location) | Evidence | Recommendation |
|---|---|---|
| "30+ Projects shipped" (Hero stat, About badge) | None in repo. It also sits well above your own description of your track record (3 client systems plus roughly a dozen apps for your own businesses). | Replace with a count you can list, or remove. **Needs your numbers.** |
| "5+ Years building" (Hero) | None | Confirm or reword |
| "100% Client satisfaction" (Hero) | No testimonials or reviews | Remove until backed by approved testimonials |
| "First call is always free", "I'll get back within 24 hours" (Contact) | Commitments, not facts | Confirm you want to keep them |
| "The average small business uses 8–12 SaaS tools…" (Build vs Buy vs Hire) | No source | Add a source or reword as an estimate |
| "$261/mo × 5 tools = $9,396 over 36 months" and "custom build $6,000–$8,000" (same paper) | Arithmetic is correct (261×36 = 9,396); inputs are illustrative and unlabeled; the build range is effectively published pricing | Label as an example scenario; confirm you're happy publishing the range |
| "Free — Email Required" badge (Resources) | The gate has a "Skip for now" button and the full text ships in the JS bundle, so email is not required | Reword to "Free — email optional", or accept the gate is a nudge only |
| Terminal "git log" lines in hero (`a1f2b3c feat: launched BillWise…`) | Decorative; hashes are fake | Fine as visual flavour; do not present as real history |
| "Charts.js" (Services) | Typo | Should be Chart.js. Not yet changed |

## 6. Functional status

| Area | Status | Notes |
|---|---|---|
| Home page sections | Working | Responsive only for Projects (breakpoint added earlier). **Nav, hero and other sections have no mobile layout.** |
| Contact form | Working | Netlify Forms, honeypot on. Labels were not associated with inputs — fixed |
| Email gate (2 whitepapers) | Working in production (old function) | Client-side only: not access control. Fails open on network error; empty email unlocks |
| Blog / resources pages | Working (7 routes) | No index pages (`/blog`, `/resources`); no back-link (PostLayout accepts `backHref` but never renders it) |
| Unknown URLs | **Broken** | Netlify rewrites everything to `index.html` with HTTP 200, and no catch-all route existed, so bad URLs showed an empty page. Added a 404 page (still HTTP 200 — soft-404; see SEO) |
| Social links | **Broken** | Twitter, LinkedIn, YouTube were `href="#"` opening a new tab. Hidden until real URLs exist. Only GitHub shows |
| "All posts →" | **Broken** | `href="#"`. Removed (no index page yet) |
| "See all projects →" | Mislabelled | Scrolled to Contact. Renamed "Start a project →" |
| Footer links from sub-pages | Works, causes full reload | Plain `<a href="/#x">` instead of router navigation |
| Firebase / Auth / Firestore / Admin / Analytics | **Missing** | Not present |
| Resource library | Partial | 3 resources, no index, no categories |
| Digital products / apps / shop / academy / membership | Missing | Expected — future phases |

## 7. SEO

- **Single static `<title>` and description for every URL.** Article and whitepaper pages share the homepage title in the HTML shell.
- No canonical, Open Graph, structured data, sitemap, robots.txt or social image. **Added (branch):** canonical, basic OG tags, `robots.txt`, a 7-URL `sitemap.xml`. Still missing: per-page titles/descriptions, OG image, JSON-LD.
- **Rendering:** pure client-side. Google can render it; link-preview scrapers and many other crawlers cannot, so shared article links will show the homepage preview. A prerender step is recommended (see ADR-002).
- Catch-all redirect returns 200 for every path, so missing pages are soft-404s.

## 8. Accessibility

| Finding | Detail | Status |
|---|---|---|
| Form labels not linked to inputs | 4 labels | Fixed |
| "Skip for now" was a clickable `<span>` | Not keyboard operable | Fixed (now a `<button>`) |
| No visible focus style | `:focus-visible` absent | Fixed (teal outline) |
| No `prefers-reduced-motion` handling | Blinking dot, floating orbs, scroll reveal | Fixed |
| Native cursor hidden everywhere (`cursor:none`) | Affects touch/hybrid devices and anyone whose JS cursor fails | Fixed — now only for fine-pointer devices |
| Low-contrast secondary text | `--text-3 #606060` is **3.00:1** on `#111` (2.82:1 on `#181818`); AA needs 4.5:1 | **Open** — token change needs sign-off |
| White text on teal / orange buttons | **3.36:1 / 3.38:1** at 13px semibold; AA needs 4.5:1 | **Open** — options: darker button fills or dark text; design decision |
| Teal and orange text on dark | 5.63:1 / 5.59:1 | Pass |
| Emoji used as icons | No text alternative | Open |
| Hero terminal is decorative text read by screen readers | | Open (`aria-hidden`) |

A full axe/Lighthouse pass is scheduled for Phase 6; the above is from source review and computed contrast only.

## 9. Security

| Finding | Severity | Status |
|---|---|---|
| No secrets in repo, git history or latest deploy | — | Good. `.env` is git-ignored |
| `subscribe` function: `Access-Control-Allow-Origin: *`, no rate limiting, email check is only `includes('@')`, error responses to the browser echo MailerLite messages | Low–Medium | Open (Task T23) |
| `subscribe` logs subscriber emails to function logs | Low (privacy) | Open |
| Collects no marketing-consent record; `source` is logged but not stored in MailerLite | Medium for Phase 2 funnels | Open |
| Dependencies: `react-router` advisories (open redirect, constructor injection via SSR hydration, ReDoS) | Moderate/High on paper | **Reduced** 9 → 4 total by `npm audit fix` (router 6.30.6). Remaining 2 production advisories need React Router 7 (major). Practical exposure is low: no SSR, no `redirect()`, navigation targets are hard-coded |
| Remaining dev-only advisories (Vite/esbuild) | Dev server only | Needs Vite major upgrade; scheduled |
| No security headers (CSP, X-Frame-Options, Referrer-Policy) | Low–Medium | Open — add via `netlify.toml` |
| Gated content shipped in JS bundle | Informational | Do not reuse this pattern for paid content |

## 10. Performance

- Build is small: JS 243 kB (76 kB gzip), CSS 27 kB (6 kB gzip), build time ~1 s.
- Images are JPG/PNG, 97–248 kB each; `bns.jpg` (248 kB) is the largest. WebP/AVIF and `loading="lazy"` / explicit `width`/`height` are not used.
- Three Google font families with many weights loaded render-blocking from Google. Self-hosting or subsetting would help (and is also a privacy improvement).
- Lighthouse was not run (no live-page access from here).

## 11. Integrations

- **MailerLite:** `subscribe` function requires `MAILERLITE_API_KEY` (and optional `MAILERLITE_GROUP_ID`) in Netlify. Account has 4 automations (3 active): *BNS Digital Shop – Checklist Welcome Sequence*, *BNS Checklist – Welcome Sequence*, *Brand Platform Assessment — Tiered Nurture (Split)* (active) and *Brand Platform Assessment — Nurture Sequence* (inactive). All are BrandNameSites-oriented; **none is a ShayCodes sequence**. Custom fields include `assessment_score` and `assessment_tier` plus e-commerce fields; **no audience-type, consent or source fields exist**. Recommendation: **reuse the account**; add fields/groups rather than a second platform.
- **Netlify Forms:** enabled; contact form healthy.
- **Payments:** none on this site. BNS Digital Shop uses Payhip (separate property).
- **Analytics:** none.
- **Firebase:** none on this site.

## 12. What can be reused

Everything structural: routing, PostLayout components, design tokens, section components, Netlify config, the subscribe function (with hardening), the three articles and three resources, the project card system. **No rebuild is justified** (Development Rule 4).

## 13. Update — 2026-12-16 (after approvals)

Resolved on branch `phase-1-audit`: unverified stats removed (§5), booking handoff worded (issue 3), maroon brand applied and contrast failures fixed (§8: all text now >= 4.5:1, white on fill 9.1:1), mobile layout added (hamburger nav, single-column sections, 0 px horizontal overflow at 360/768/1280), per-page titles/descriptions/canonical/OG/JSON-LD via build-time prerender (§7). Still open: OG image, structured data beyond Person/WebSite/Article, security headers, `subscribe` hardening, React Router 7 / Vite upgrades, and the items in the Content Inventory. GitHub `master` was found at commit `90bee29`, which already contained the Projects update but not the `subscribe.js` ESM fix; this branch includes it.
