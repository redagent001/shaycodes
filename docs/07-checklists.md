# 07 — Testing, Security and Deployment Checklists

Status legend: ✅ passed on the audit branch · ⬜ not yet done · ➖ not applicable yet

## Testing checklist

| Check | Status |
|---|---|
| `npm ci && npm run build` succeeds | ✅ |
| All 7 existing routes render | ✅ (blog titles matched H1s for 3/3) |
| Unknown URL shows 404 page with `noindex` | ✅ |
| No `href="#"` anchors on home | ✅ |
| Project external links resolve to the intended URLs | ✅ (URL values; live responses not fetched) |
| Contact form labels associated | ✅ |
| Contact form submits on Netlify deploy preview | ⬜ (production form is healthy: 2 submissions) |
| Whitepaper email gate subscribes a test address after deploy | ⬜ |
| Mobile layout at 360 / 768 / 1280: no horizontal overflow, menu opens and closes | ✅ |
| Hydration of prerendered pages: no console errors | ✅ |
| Per-page title/canonical in served HTML; unknown URL gets noindex and no canonical | ✅ |
| Keyboard-only walk-through of every page | ⬜ |
| axe / Lighthouse accessibility | ⬜ (T35) |
| Link preview (OG) for each page | ⚠ tags present; no OG image yet |
| Payments in test mode | ➖ |
| Auth and role permissions | ➖ |

## Security checklist

| Check | Status |
|---|---|
| No secrets in repo, git history, or last deploy scan | ✅ |
| `.env` ignored by git | ✅ |
| API keys only in Netlify env vars | ✅ (MailerLite); names/values not inspected |
| Dependency audit | ⚠ 4 remaining (2 prod, router 7 needed; 2 dev, Vite major) |
| Security headers | ⬜ (T10) |
| Subscribe function: origin restriction, validation, rate limit, no email logging | ⬜ (T21) |
| Contact form spam control | ✅ honeypot · ⬜ consider reCAPTCHA/Turnstile |
| Admin routes protected by rules, not UI hiding | ➖ |
| Webhook signature verification | ➖ |
| Protected downloads (no public storage URLs) | ➖ |
| No credentials requested in booking forms | ➖ |
| Backups and recovery documented | ➖ |

## Deployment checklist

1. Branch builds locally.
2. Push branch → open Netlify deploy preview.
3. Check preview: home, one article, one resource, contact form, 404, gate submit.
4. Check function logs for `subscribe` after the gate test.
5. Merge to `master`; confirm production deploy is *ready* and newer than the previous one.
6. Re-check production on a phone.
7. Rollback if broken: Netlify → Deploys → previous good deploy → **Publish deploy**. Last known good: `6a24ac936bc50800080558a1` (commit `28c114d`).
8. Record in `CHANGELOG.md`.
