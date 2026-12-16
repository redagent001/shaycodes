import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    const prev = document.title
    document.title = 'Page not found — ShayCodes'
    return () => { document.head.removeChild(meta); document.title = prev }
  }, [])

  return (
    <main style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '140px 24px 80px', textAlign: 'center' }}>
      <div>
        <div className="eyebrow">404</div>
        <h1 style={{ fontSize: 'clamp(36px, 6vw, 64px)', marginBottom: 16 }}>Page not found.</h1>
        <p style={{ color: 'var(--text-2)', marginBottom: 28 }}>That page doesn't exist or has moved.</p>
        <Link to="/" className="btn btn-primary btn-lg">Back to home</Link>
      </div>
    </main>
  )
}
