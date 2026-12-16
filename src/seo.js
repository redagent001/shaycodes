// Single source of truth for per-page metadata.
// Used by the client (RouteSeo) and the build-time prerender (scripts/prerender.mjs).
export const SITE_URL = 'https://shaycodes.com'
export const SITE_NAME = 'ShayCodes'

export const ROUTES = {
  '/': {
    title: 'ShayCodes — Developer & Builder',
    description: 'Developer, builder, and systems thinker based in Cleveland. Web apps, client portals, and workflow automation for small businesses.',
    type: 'website',
  },
  '/blog/full-stack-apps': {
    title: 'How I Build Full-Stack Apps Solo in Under a Week — ShayCodes',
    description: 'A practical solo developer workflow for building full-stack apps quickly using Vite, Firebase, Netlify, and Claude Code — without getting stuck in overplanning.',
    type: 'article', headline: 'How I Build Full-Stack Apps Solo in Under a Week',
  },
  '/blog/flow-designer-patterns': {
    title: 'Flow Designer Patterns I Use Every Day — ShayCodes',
    description: 'A practical look at repeatable ServiceNow Flow Designer patterns — approvals, notifications, task creation, guardrails, and scheduled checks that actually support business processes.',
    type: 'article', headline: 'Flow Designer Patterns I Use Every Day',
  },
  '/blog/firestore-data-modeling': {
    title: 'Firestore Data Modeling for Small Business Apps — ShayCodes',
    description: 'How to structure Firestore data for small business apps — users, businesses, records, categories, permissions, and reporting — so the app can actually scale.',
    type: 'article', headline: 'Firestore Data Modeling for Small Business Apps',
  },
  '/resources/build-buy-hire': {
    title: 'Build vs Buy vs Hire — A Decision Guide for Small Businesses — ShayCodes',
    description: 'A practical decision framework for small businesses choosing between SaaS tools, no-code platforms, and custom development — and how to stop paying for the wrong one.',
    type: 'article', headline: 'Build vs Buy vs Hire',
  },
  '/resources/app-audit': {
    title: 'The Small Business App Audit — ShayCodes',
    description: 'A complete framework for auditing your current software stack, scoring each tool, and identifying exactly which workflows are ready for a custom-built solution.',
    type: 'article', headline: 'The Small Business App Audit',
  },
  '/resources/solo-dev-stack': {
    title: 'The Solo Dev Stack — Vite, Firebase and Netlify Guide — ShayCodes',
    description: 'A complete guide to building, deploying, and maintaining client apps with Vite, Firebase, and Netlify — from zero to production.',
    type: 'article', headline: 'The Solo Dev Stack',
  },
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function urlFor(path) {
  return SITE_URL + (path === '/' ? '/' : path)
}

function jsonLd(path, r) {
  const url = urlFor(path)
  if (path === '/') {
    return [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url },
      { '@context': 'https://schema.org', '@type': 'Person', name: 'Shay Carter', url, jobTitle: 'Developer', sameAs: ['https://github.com/redagent001'] },
    ]
  }
  if (r.type === 'article') {
    return [{
      '@context': 'https://schema.org', '@type': 'Article', headline: r.headline, description: r.description,
      url, mainEntityOfPage: url, author: { '@type': 'Person', name: 'Shay Carter', url: SITE_URL + '/' },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL + '/' },
    }]
  }
  return []
}

// Returns head tags (all marked data-seo) as an HTML string, or null for unknown routes.
export function headHtml(path) {
  const r = ROUTES[path]
  if (!r) return null
  const url = urlFor(path)
  const t = [
    `<title data-seo>${esc(r.title)}</title>`,
    `<meta data-seo name="description" content="${esc(r.description)}" />`,
    `<link data-seo rel="canonical" href="${url}" />`,
    `<meta data-seo property="og:type" content="${r.type}" />`,
    `<meta data-seo property="og:site_name" content="${SITE_NAME}" />`,
    `<meta data-seo property="og:title" content="${esc(r.title)}" />`,
    `<meta data-seo property="og:description" content="${esc(r.description)}" />`,
    `<meta data-seo property="og:url" content="${url}" />`,
    `<meta data-seo property="og:image" content="${SITE_URL}/og-image.png" />`,
    `<meta data-seo property="og:image:width" content="1200" />`,
    `<meta data-seo property="og:image:height" content="630" />`,
    `<meta data-seo property="og:image:alt" content="ShayCodes: Build smarter. Work better. Go beyond the code." />`,
    `<meta data-seo name="twitter:card" content="summary_large_image" />`,
    `<meta data-seo name="twitter:image" content="${SITE_URL}/og-image.png" />`,
    `<meta data-seo name="twitter:title" content="${esc(r.title)}" />`,
    `<meta data-seo name="twitter:description" content="${esc(r.description)}" />`,
  ]
  for (const ld of jsonLd(path, r)) t.push(`<script data-seo type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`)
  return t.join('\n    ')
}
