# 03 — Sitemap and Technical Architecture

## 1. Sitemap (adapted to the existing router)

Existing live URLs are **frozen**: they stay exactly as they are. New routes follow your proposal wherever it doesn't conflict.

| Page | Route | State today | Phase | Notes |
|---|---|---|---|---|
| Home | `/` | Live | 2 | Restructure into the 13-section journey |
| About | `/about` | Section on home | 2 | Dedicated page; keep `/#about` working |
| Work With Me | `/services` | Section on home | 2 | |
| Custom Development | `/services/development` | — | 2 | |
| Workflow Automation | `/services/automation` | — | 2 | Includes ServiceNow |
| AI Solutions | `/services/ai` | — | 2 | Publish only what you've actually delivered |
| Tech Help | `/tech-help` | — | 3 | Inquiry/waitlist first; payments after approval |
| Technology Advisory | `/advisory` | — | 3 | Qualification form, no fixed prices |
| Portfolio | `/work` | Section on home | 2 | |
| Case studies | `/work/:slug` | — | 2 | |
| Learn (hub) | `/learn` | — | 2 | |
| Articles | `/blog` | — (no index) | 2 | Index page |
| **Article** | `/blog/:slug` | **3 live — frozen** | 2 | `full-stack-apps`, `flow-designer-patterns`, `firestore-data-modeling` |
| Beyond the Code | `/beyond-the-code` | — | 2 | Needs YouTube channel URL |
| Free Resources | `/resources` | — (no index) | 2 | Index page |
| **Resource** | `/resources/:slug` | **3 live — frozen** | 2 | `build-buy-hire`, `app-audit`, `solo-dev-stack` |
| Shop | `/shop`, `/shop/:slug` | — | 3 | Coming-soon state until products exist |
| Academy | `/academy`, `/academy/:slug` | — | 4 | Waitlist only |
| Tech Stack | `/tech-stack`, `/tech-stack/:slug` | — | 2 | |
| Applications | `/apps`, `/apps/:slug` | — | 3 | Status badges + waitlist |
| Membership | `/membership` | — | 5 | Interest list only; not in nav |
| Contact | `/contact` | Section on home | 2 | Keep `/#contact` |
| Booking | `/book` | — | 3 | Explains RAS relationship, then hands off |
| Policies | `/privacy`, `/terms`, `/affiliate-disclosure`, `/refund-policy` | — | 3 | Have counsel review |
| Admin | `/admin/*` | — | 3 | Auth + role-checked, `noindex` |
| 404 | `*` | **Added on branch** | 1 | |

**Redirect policy:** none of the existing 7 URLs change, so no redirects are required yet. When `/#about` etc. become pages, keep the hash anchors working on the homepage.

**Navigation (proposed):** Home · Work With Me ▾ · Learn ▾ · Tech Stack · Apps · About · Book a Call. Hide Apps and Membership until they have publishable content (Rule: no empty placeholders).

## 2. Target architecture

```
Browser (Vite + React SPA, prerendered public routes)
  ├─ Public routes ──► static content modules (src/content/*) → later Firestore (published only)
  ├─ /admin (role-gated) ──► Firebase Auth + Firestore (rules enforce roles)
  └─ Forms / actions ──► Netlify Functions
                          ├─ subscribe  → MailerLite (groups, consent, source)
                          ├─ checkout   → Stripe Checkout (test mode first)
                          ├─ stripe-webhook (signature-verified) → Firestore
                          └─ download   → signed, expiring URLs (paid files)
```

**Principles:** keep the current stack; add Firebase only when a feature needs it; keep content in plain data modules until the admin exists, so the move to Firestore is a swap of the data source, not a rewrite.

## 3. Architecture decisions

| ADR | Decision | Reason | Needs approval |
|---|---|---|---|
| 001 | **Keep Vite + React + Router; no rebuild** | Site works, small, fits your stack | No |
| 002 | **Prerender public routes at build time** and add per-page `<head>` management | Per-page titles/OG are impossible in the current SPA shell; shared links all preview as the homepage. Options: `react-helmet-async` + a prerender script, or migrating to a static-site framework (not recommended now) | **Yes** — new dependencies |
| 003 | **Content as typed data modules first, Firestore second** | Gets blog/resources/projects/tech-stack data-driven now with zero new infra | No |
| 004 | **Firebase (Auth + Firestore + Storage) as the one backend** | Matches your stack; needed for admin, leads, bookings, orders | **Yes** — creating a Firebase project |
| 005 | **Authorization = Firestore Security Rules + custom claims**, not UI hiding | Required by your security rules | With 004 |
| 006 | **Reuse MailerLite**; add groups/fields for audience, consent, source, resource downloaded | Existing account already has automations; avoids a second email system | No |
| 007 | **Digital products: start on Payhip** (already used for BNS Digital Shop) and link/embed from `/shop`; build custom Stripe + protected downloads only if volume justifies it | Reuses existing checkout and file delivery; avoids building secure downloads prematurely | **Yes** |
| 008 | **Tech Help booking: buy before build.** Evaluate a scheduling tool + Stripe Checkout vs. a custom calendar; build custom only for what the tool can't do | A custom scheduler, reminders and rescheduling is weeks of work with real failure modes | **Yes** |
| 009 | **Academy: evaluate an existing platform** (Payhip courses, Circle, Thinkific-type) before any custom LMS | Per your own instruction | **Yes** |
| 010 | **Admin: build only the modules in use** — articles, videos, testimonials, leads first; evaluate whether BluePrint already covers customers/orders/bookings | Avoid duplicate sources of truth | **Yes** |
| 011 | **Security headers in `netlify.toml`** (CSP, Referrer-Policy, X-Content-Type-Options, frame-ancestors) | Currently none | No (test first) |
| 012 | **Analytics**: pick one privacy-respecting tool; no PII in events | None today | **Yes** — tool choice and cost |

## 4. Safe development workflow

1. Work on feature branches off `master` (`phase-1-audit` is the first).
2. Every branch gets a **Netlify deploy preview** (enable branch/PR previews on `shaycodesdev`) — nothing reaches production without a preview check.
3. `npm run build` + the browser checks in `docs/07-checklists.md` before merge.
4. Payment and auth work uses Stripe **test mode** and a separate Firebase project (or emulator) until approved.
5. Production data is never migrated without a backup and your explicit approval.
6. Rollback = Netlify "Publish deploy" on the previous good deploy (currently `6a24ac93…`).
