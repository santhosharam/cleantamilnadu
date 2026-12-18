import { Link } from 'react-router-dom'
import { useSite } from '../lib/content'
import { SectionHead } from './Blocks'

const safe = (u) => (/^(https?:|\/|data:image\/)/i.test(String(u || '')) ? String(u) : '')
const initials = (n) => String(n).split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

/* Announcements from the admin panel. Hidden until there is at least one. */
export function Updates() {
  const { announcements } = useSite()
  if (!announcements.length) return null
  return (
    <section className="band" style={{ background: 'var(--soft)' }}><div className="wrap">
      <SectionHead kick="Updates" title="Latest announcements" />
      <div className="upd">
        {announcements.slice(0, 6).map((a) => {
          const link = String(a.link || '').trim(), internal = link.startsWith('/') || link.startsWith('#')
          return (
            <article key={a.id} className={a.pinned && /true|1/i.test(a.pinned) ? 'pin' : ''}>
              {/true|1/i.test(a.pinned) && <span className="tag">Pinned</span>}
              {a.date && <time>{new Date(a.date + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time>}
              <h3>{a.title}</h3>
              {a.body && <p>{a.body}</p>}
              {link && (internal ? <Link to={link.replace(/^#register.*/, '/register').replace(/^#/, '/')}>Read more →</Link> : <a href={safe(link)} target="_blank" rel="noreferrer">Read more →</a>)}
            </article>
          )
        })}
      </div>
    </div></section>
  )
}

/* Speakers from the admin panel, featured first. Hidden until there is at least one. */
export function Speakers({ limit = 8 }) {
  const { speakers } = useSite()
  if (!speakers.length) return null
  const list = [...speakers].sort((a, b) => /true|1/i.test(b.featured) - /true|1/i.test(a.featured)).slice(0, limit)
  return (
    <section className="band"><div className="wrap">
      <SectionHead kick="Speakers" title="Who you'll hear from" lead="Officials, experts, innovators and community leaders on cleanliness, sanitation and circular economy." />
      <div className="spk" data-st>
        {list.map((s) => (
          <figure key={s.id}>
            <div className="ph-wrap">{safe(s.photo) ? <img src={safe(s.photo)} alt={s.name} loading="lazy" /> : initials(s.name)}</div>
            <figcaption>{s.category && <small>{s.category}</small>}<b>{s.name}</b><span>{[s.designation, s.organisation].filter(Boolean).join(', ')}</span></figcaption>
          </figure>
        ))}
      </div>
    </div></section>
  )
}
