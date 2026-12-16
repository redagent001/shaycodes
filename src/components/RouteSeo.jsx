import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ROUTES, headHtml } from '../seo.js'

// Keeps <head> in sync on client-side navigation. The first load is already
// correct because scripts/prerender.mjs bakes the same tags into each page.
export default function RouteSeo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
    document.head.querySelectorAll('[data-seo], meta[name="robots"][data-seo-404]').forEach((n) => n.remove())
    const html = headHtml(path)
    if (html) {
      const tpl = document.createElement('template')
      tpl.innerHTML = html
      document.head.append(...tpl.content.children)
    } else {
      document.title = 'Page not found — ShayCodes'
      const m = document.createElement('meta')
      m.name = 'robots'; m.content = 'noindex'; m.setAttribute('data-seo-404', '')
      document.head.appendChild(m)
    }
  }, [pathname])
  return null
}
