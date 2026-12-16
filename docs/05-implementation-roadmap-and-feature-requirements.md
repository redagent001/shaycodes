# 05 — Implementation Roadmap and Feature Requirements

No dates. Each phase ends with a report (done / files / tested / issues / decisions / approvals / remaining / next). Task IDs refer to `06-project-task-list.md`.

## Phase 1 — Audit and Foundation (this report)
**Done:** audit (T01), docs (T02), verified low-risk fixes on a branch (T03).
**Next:** deploy approval (T04), proof points (T05), brand of record (T06), responsive pass (T08), headers (T10), SEO rendering decision (T11).
**Exit criteria:** production runs the current code; mobile layout works; no broken links; unverified claims resolved.

## Phase 2 — Website Expansion
Content modules (T12) → index pages (T13) → SEO head (T14) → homepage (T15) → services (T16) → portfolio/case studies (T17) → testimonials (T18) → tech stack (T19) → About/Beyond the Code (T20) → subscribe hardening and newsletter (T21–22).
**Exit criteria:** both audience paths exist; every section links to a real page; nothing is published that you haven't verified.

## Phase 3 — Monetization
Firebase baseline (T23) → admin (T24) → Tech Help inquiry (T25) → booking/payment decision (T26) → Stripe test mode (T27) → apps (T28) → shop (T29) → affiliates (T30) → legal (T31) → analytics (T32).
**Exit criteria:** one working revenue path in test mode; live payments only after your sign-off.

## Phase 4 — Education: Academy landing + waitlist (T33). Evaluate platforms before building anything.
## Phase 5 — Membership: interest page only (T34); decide after demand data.
## Phase 6 — Optimization and Launch: a11y, performance, sitemap/schema, deploy and rollback (T35–T38).

## Feature requirements (condensed)

| Feature | Must | Should | Not now |
|---|---|---|---|
| Homepage journey | 13 sections, two audience paths, real links only | Section order test | A/B testing |
| Services | Problem → solution → benefit → capabilities → CTA | Related case study | Fixed prices |
| Portfolio | Status labels; no invented results | Screenshots gallery | Client-confidential data |
| Testimonials | Approval flag, consent, hidden when empty | Video format | Auto-import reviews |
| Tech stack | Why I use it, limits, alternatives, last-reviewed date, pricing link | Tutorials cross-links | Invented affiliate links |
| Tech Help | Inquiry form, no credential fields, clear scope | Booking + payment (after approval) | Reminders, rescheduling (buy a tool) |
| Shop | Draft/coming-soon states; free + paid | Versioning, changelog | Custom LMS or custom file store before volume |
| Apps | Status badges, waitlist | Changelog, docs links | Treating every project as for sale |
| Academy | Landing + waitlist | Learning-path pages | Progress tracking, certificates |
| Membership | Interest list | Demand survey | Subscriptions |
| Admin | Role-gated; articles, videos, testimonials, leads | Resources, tech stack, apps | Empty modules for everything |
| Email | Groups by audience, consent field, source field | Per-resource follow-ups | New email platform |
| Analytics | Listed events, no PII | Admin chart view | Session replay |
| Security | Server/database-enforced auth, verified webhooks, rate limits, headers | Dependency audit in CI | — |
