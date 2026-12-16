# 06 — Project Task List

Project: **ShayCodes — Technology Platform Expansion**. No launch dates (quality over speed). Tasks are in dependency order. Import-ready CSV: [`project-task-list.csv`](project-task-list.csv). I could not reach BluePrint from here, so nothing was created in it.

Status key: Backlog · Ready · In Progress · Blocked · In Review · Completed

| ID | Task | Phase | Priority | Status | Depends on | Complexity |
|---|---|---|---|---|---|---|
| T01 | Audit repo, deployment and integrations | 1 | High | Completed | — | M |
| T02 | Write Phase 1 documentation set | 1 | High | In Review | T01 | M |
| T03 | Apply low-risk verified fixes on branch phase-1-audit | 1 | High | In Review | T01 | S |
| T04 | Merge phase-1-audit and deploy to production | 1 | High | In Progress | T03; approval | S |
| T05 | Confirm proof points for hero and about | 1 | High | Completed | approval + Shay's numbers | S |
| T06 | Confirm brand of record (palette/logo) | 1 | High | Completed | approval | S |
| T07 | Review duplicate Netlify projects | 1 | Low | Backlog | T04 | S |
| T08 | Mobile responsive pass | 1 | High | In Review | T03 | M |
| T09 | Contrast and design-token fixes | 1 | Medium | In Review | T06 | S |
| T10 | Add security headers | 1 | Medium | Ready | T03 | S |
| T11 | Decide SEO rendering approach (ADR-002) | 1 | High | Completed | approval for new dependencies | M |
| T12 | Content data modules | 2 | High | Ready | T03 | M |
| T13 | Article and resource index pages | 2 | High | Backlog | T12 | M |
| T14 | Shared SEO head component | 2 | High | In Review | T11 | M |
| T15 | Homepage restructure | 2 | High | Blocked | T05,T06,T08,T12 | L |
| T16 | Service pages | 2 | High | Backlog | T12,T15 | M |
| T17 | Portfolio and case-study template | 2 | High | Backlog | T12 | M |
| T18 | Testimonial component | 2 | Medium | Backlog | T12 | S |
| T19 | Tech stack directory | 2 | Medium | Backlog | T12,T14 | M |
| T20 | About page and Beyond the Code page | 2 | Medium | Blocked | YouTube channel URL; T12 | M |
| T21 | Harden subscribe function and MailerLite segmentation | 2 | High | Ready | T04 | M |
| T22 | Newsletter section and welcome sequence for Beyond the Code | 2 | Medium | Backlog | T21 | M |
| T23 | Firebase project, rules and auth baseline | 3 | High | Blocked | approval (ADR-004) | L |
| T24 | Admin shell and first modules | 3 | High | Backlog | T23,T12 | L |
| T25 | Tech Help page with inquiry/waitlist | 3 | Medium | Backlog | T12 | S |
| T26 | Booking and payment decision (ADR-008) | 3 | High | Blocked | approval + prices | S |
| T27 | Stripe Checkout in test mode for Tech Help | 3 | High | Backlog | T26,T23 | L |
| T28 | Application directory | 3 | Medium | Backlog | T12,T21 | M |
| T29 | Digital product shop (Payhip-backed first) | 3 | Medium | Blocked | approval (ADR-007) | M |
| T30 | Affiliate links and disclosure | 3 | Low | Backlog | T19 | S |
| T31 | Legal pages | 3 | High | Blocked | counsel review | S |
| T32 | Analytics events | 3 | Medium | Blocked | approval (ADR-012) | M |
| T33 | Academy landing and waitlist | 4 | Low | Backlog | T21 | M |
| T34 | Membership interest page | 5 | Low | Backlog | T21 | S |
| T35 | Full accessibility pass | 6 | High | Backlog | T15-T34 | M |
| T36 | Performance pass | 6 | Medium | Backlog | T15 | M |
| T37 | Sitemap generation and structured data audit | 6 | Medium | Backlog | T14 | S |
| T38 | Deployment checklist and rollback drill | 6 | High | Backlog | T35-T37 | S |

Full descriptions, deliverables, acceptance criteria, files and testing are in the CSV.
