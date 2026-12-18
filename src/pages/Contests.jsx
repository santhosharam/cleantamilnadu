import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Page from '../components/Page'
import { PageHeader, CtaBand } from '../components/Blocks'
import { reduceMotion } from '../components/SmoothScroll'
import { CONTESTS, AUDIENCES } from '../data/contests'
import { REG } from '../data/site'
import Photo from '../components/Photo'
import { CONTEST_PHOTO } from '../data/photos'

export default function Contests() {
  const [aud, setAud] = useState('All')
  const grid = useRef(null)
  const list = CONTESTS.map((c, i) => [c, i]).filter(([c]) => aud === 'All' || c[2] === aud)
  useLayoutEffect(() => {
    if (reduceMotion || !grid.current) return
    const ctx = gsap.context(() => gsap.from(grid.current.children, { y: 40, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power3.out', clearProps: 'all' }))
    return () => ctx.revert()
  }, [aud])
  return (
    <Page id="contests" title="Contests">
      <PageHeader crumb="Contests" title="Eight ways to take part" lead="For students, creators, citizens and startups, all on the theme of cleanliness, sanitation, waste management and circular economy. Entries close on 15 January 2027." img="h-contests" alt="Volunteers working together outdoors" />
      <section className="band"><div className="wrap">
        <div className="filters" role="group" aria-label="Filter contests">
          {AUDIENCES.map((x) => <button key={x} aria-pressed={aud === x} onClick={() => setAud(x)}>{x === 'All' ? 'All contests' : x}</button>)}
        </div>
        <div className="cg" ref={grid}>
          {list.map(([[k, t, g, intro, rules], n]) => (
            <article className="card" key={k}>
              <div className="card-img"><Photo name={CONTEST_PHOTO[k]} alt="" /></div>
              <span className="n">0{n + 1}</span><h3>{t}</h3><p>{intro}</p>
              <ul>{rules.map((r) => <li key={r}>{r}</li>)}</ul>
              <div className="ft"><small>For {g.toLowerCase()} · closes 15 Jan 2027</small><a className="btn" href={REG + k}>Register</a></div>
            </article>
          ))}
        </div>
      </div></section>
      <CtaBand />
    </Page>
  )
}
