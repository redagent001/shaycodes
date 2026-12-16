// Build-time prerender: bakes real HTML + per-page <head> into dist/ for every public route.
// Runs after `vite build` (client) and `vite build --ssr` (dist-ssr). No extra dependencies.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { ROUTES, headHtml } from '../src/seo.js'

const dist = path.resolve('dist')
const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

// Unprerendered shell for unknown URLs (netlify.toml rewrites everything else here).
fs.writeFileSync(path.join(dist, 'app-shell.html'), template)

for (const route of Object.keys(ROUTES)) {
  const app = render(route)
  let html = template
    .replace('<div id="root"></div>', `<div id="root">${app}</div>`)
    .replace(/<title>.*?<\/title>\s*/s, '')
    .replace('</head>', `    ${headHtml(route)}\n  </head>`)
  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html')
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log('prerendered', route, `(${(html.length / 1024).toFixed(0)} kB)`)
}
