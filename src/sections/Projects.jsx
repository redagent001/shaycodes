import billwiseImg  from '../assets/billwise.jpg'
import mediahubImg  from '../assets/mediahub.jpg'
import bnsImg       from '../assets/bns.jpg'
import bnsShopImg   from '../assets/bns-shop.jpg'
import houghImg     from '../assets/invigorate-hough.jpg'
import styles from './Projects.module.css'

const projects = [
  {
    id: 'billwise', featured: true,
    img: billwiseImg, alt: 'BillWise Dashboard',
    type: 'Finance App · Full-stack', title: 'BillWise',
    desc: 'Personal finance app with debt payoff planner, safe-to-spend calculator, income reports, and real-time Firestore sync. Deployed on Netlify with Firebase backend.',
    stack: ['Vite','Firebase','Firestore','Netlify','JavaScript'],
    href: null,
  },
  {
    id: 'mediahub',
    img: mediahubImg, alt: 'MediaHub Dashboard',
    type: 'Internal Tool · Dashboard', title: 'MediaHub',
    desc: 'Media publishing dashboard with 16 routes, dark luxury design, and Supabase-ready mock data across 6 brands.',
    stack: ['Vite','TypeScript','Tailwind','Supabase'],
    href: null,
  },
  {
    id: 'bns',
    img: bnsImg, alt: 'BrandNameSites',
    type: 'Marketing Site · Brand System', title: 'BrandNameSites',
    desc: 'Full Vite + React marketing site with Firebase Firestore, 4-step lead capture quiz, dynamic blog, and Tiptap admin dashboard.',
    stack: ['React','Firebase','Tiptap','Netlify'],
    href: 'https://brandnamesites.com/',
  },
  {
    id: 'invigorate-hough',
    img: houghImg, alt: 'Invigorate Hough art gallery website',
    type: 'Non-profit · Community Site', title: 'Invigorate Hough',
    desc: 'Website for an outdoor public art gallery on Hough Ave in Cleveland, built with my team in partnership with the non-profit. Designed to bring more attention to the gallery and its new events in 2027, with pages for exhibitions, artists, visiting, space requests, and support.',
    stack: ['Firebase Auth','Firestore','Netlify','Vanilla JS'],
    href: 'https://6500hough.com/',
  },
  {
    id: 'bns-digital-shop',
    img: bnsShopImg, alt: 'BNS Digital Shop storefront preview',
    type: 'Digital Products · Passive Income', title: 'BNS Digital Shop',
    desc: 'My own storefront for workbooks, templates, and planners for small business owners. Payhip handles checkout and delivery, MailerLite runs the free-checklist email funnel, and Buffer schedules the content. Store opens December 1, 2026.',
    stack: ['Payhip','MailerLite','Buffer','Netlify'],
    href: 'https://tools.brandnamesites.com/',
  },
]

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <div className={`${styles.header} reveal`}>
          <div>
            <div className="eyebrow">Selected work</div>
            <h2>Things I've <span className="grad">shipped.</span></h2>
          </div>
          <a href="/#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn btn-outline">Start a project →</a>
        </div>

        <div className={styles.grid}>
          {projects.map(({ id, featured, img, alt, type, title, desc, stack, href }) => (
            <div
              key={id}
              className={`${styles.card} ${featured ? styles.featured : ''} reveal ${featured ? '' : 'reveal-delay-1'}`}
            >
              <div className={styles.preview}>
                <img src={img} alt={alt} className={styles.previewImg} />
                <div className={styles.previewLabel}>// {title}</div>
              </div>
              <div className={styles.info}>
                <div className={styles.type}>{type}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className={styles.stack}>
                  {stack.map(s => <span key={s} className={styles.pill}>{s}</span>)}
                </div>
                {href ? (
                  <a
                    href={href}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View project →
                  </a>
                ) : (
                  <span className={styles.soon}>Case study coming soon</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
