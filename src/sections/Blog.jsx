import { Link } from 'react-router-dom'
import styles from './Blog.module.css'

const posts = [
  {
    slug: '/blog/full-stack-apps',
    featured: true,
    icon: '⚡',
    gradient: 'linear-gradient(135deg,#0a2420 0%,#0d9e87 60%,#e8622a 100%)',
    cat: 'Development · 8 min read',
    date: 'Jun 2026', tag: 'Full-Stack',
    title: 'How I Build Full-Stack Apps Solo in Under a Week',
    desc: 'A practical solo developer workflow for building full-stack apps quickly using Vite, Firebase, Netlify, and Claude Code — without getting stuck in overplanning.',
  },
  {
    slug: '/blog/flow-designer-patterns',
    icon: '🔁',
    gradient: 'linear-gradient(135deg,#0a1a2e 0%,#0d4d6e 50%,#0d9e87 100%)',
    cat: 'ServiceNow · 5 min read',
    date: 'May 2026', tag: 'ServiceNow',
    title: 'Flow Designer Patterns I Use Every Day',
  },
  {
    slug: '/blog/firestore-data-modeling',
    icon: '🔥',
    gradient: 'linear-gradient(135deg,#0d1a0a 0%,#1a4a0d 40%,#0d9e87 100%)',
    cat: 'Firebase · 4 min read',
    date: 'Apr 2026', tag: 'Firebase',
    title: 'Firestore Data Modeling for Small Business Apps',
  },
]

export default function Blog() {
  return (
    <section id="blog">
      <div className="container">
        <div className={`${styles.header} reveal`}>
          <div>
            <div className="eyebrow">Content</div>
            <h2>Writing & <span className="grad">sharing.</span></h2>
          </div>
        </div>

        <div className={styles.grid}>
          {posts.map(({ slug, featured, icon, gradient, cat, date, tag, title, desc }) => (
            <div key={slug} className={`${styles.card} ${featured ? styles.featured : ''} reveal`}>
              <div className={styles.thumb} style={{ background: gradient }}>
                <span className={styles.thumbIcon}>{icon}</span>
                <div className={styles.thumbCat}>{cat}</div>
              </div>
              <div className={styles.info}>
                <div className={styles.meta}>
                  <span>{date}</span>
                  <span className={styles.dot} />
                  <span>{tag}</span>
                </div>
                <h3>{title}</h3>
                {desc && <p>{desc}</p>}
                <Link to={slug} className={styles.read}>Read post →</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
