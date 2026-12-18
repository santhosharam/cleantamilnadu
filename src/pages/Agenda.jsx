import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Page from '../components/Page'
import { PageHeader, CtaBand } from '../components/Blocks'
import { reduceMotion } from '../components/SmoothScroll'
import { HALL_FILTERS } from '../data/agenda'
import { useSite } from '../lib/content'

const TAG = { Keynote: '#fde9b0', Ceremony: '#f7d3d4', Panel: '#f1e4d8', Workshop: '#e6eef2', Competition: '#fbe1c8', MUN: '#ece4f3', Showcase: '#f7d3d4', Roundtable: '#fde9b0' }

export default function Agenda() {
  const { agenda: AGENDA } = useSite()
  const halls = [...HALL_FILTERS, ...new Set(AGENDA.map((a) => a[3]).filter((h) => h && h !== 'All halls' && !HALL_FILTERS.includes(h)))]
  const [day, setDay] = useState(1)
  const [hall, setHall] = useState('All')
  const tabs = useRef(null)
  const pill = useRef(null)
  const rows = useRef(null)
  const list = AGENDA.filter((a) => a[0] === day && (hall === 'All' || a[3] === hall || a[3] === 'All halls'))

  useLayoutEffect(() => {   // slide the highlight under the chosen day
    const b = tabs.current?.querySelector(`[data-day="${day}"]`)
    if (b && pill.current) { pill.current.style.left = b.offsetLeft + 'px'; pill.current.style.width = b.offsetWidth + 'px' }
  }, [day])
  useLayoutEffect(() => {   // rows ripple in when the filter changes
    if (reduceMotion || !rows.current) return
    const ctx = gsap.context(() => gsap.from(rows.current.children, { y: 16, opacity: 0, duration: 0.45, stagger: 0.025, ease: 'power3.out', clearProps: 'all' }))
    return () => ctx.revert()
  }, [day, hall, AGENDA])

  return (
    <Page id="agenda" title="Agenda">
      <PageHeader crumb="Agenda" title="Agenda" lead="The programme is tentative and will be updated as sessions and speakers are confirmed. The Green Expo is open all day on both days." img="h-agenda" alt="A speaker addressing a large audience" />
      <section className="band"><div className="wrap">
        <div className="ctl">
          <div className="tabs" role="group" aria-label="Day" ref={tabs}>
            <span id="tabpill" ref={pill} />
            {[[1, 'Day 1 · Fri 29 Jan'], [2, 'Day 2 · Sat 30 Jan']].map(([d, l]) => (
              <button key={d} data-day={d} aria-pressed={day === d} onClick={() => setDay(d)}>{l}</button>
            ))}
          </div>
          <label className="sel" htmlFor="hall">Hall
            <select id="hall" value={hall} onChange={(e) => setHall(e.target.value)}>
              {halls.map((h) => <option key={h} value={h}>{h === 'All' ? 'All halls' : h}</option>)}
            </select>
          </label>
        </div>
        <div className="tbl">
          <div className="row thead"><span>Time</span><span>Session</span><span>Hall</span><span>Format</span></div>
          <div ref={rows}>
            {list.length ? list.map((a, i) => (
              <div className="row" key={`${day}-${hall}-${i}`}>
                <time>{a[1] ? `${a[1]} – ${a[2]}` : 'Time TBA'}</time>
                <div><h3>{a[5]}</h3>{(a[6] || a[7]) && <p className="who">{[a[6], a[7] && `Moderator: ${a[7]}`].filter(Boolean).join(' · ')}</p>}</div>
                <span className="hl">{a[3]}</span>
                <span className="tag" style={{ '--c': TAG[a[4]] || '#f1ece8' }}>{a[4]}</span>
              </div>
            )) : <p style={{ color: 'var(--mut)', padding: '24px 8px' }}>No sessions in this hall on this day.</p>}
          </div>
        </div>
        <p className="note">Speakers will be announced shortly.</p>
      </div></section>
      <CtaBand />
    </Page>
  )
}
