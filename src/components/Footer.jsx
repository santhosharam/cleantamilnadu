import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { REG } from '../data/site'
import { useSite } from '../lib/content'
import { reduceMotion } from './SmoothScroll'
import logoFull from '../assets/logo-full.webp'

export default function Footer() {
  const { event: EVENT, partners: PARTNERS } = useSite()
  const big = useRef(null)
  useLayoutEffect(() => {
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(big.current, { xPercent: 8 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: big.current.closest('footer'), start: 'top bottom', end: 'bottom bottom', scrub: true } })
    })
    return () => ctx.revert()
  }, [])
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <span className="flogo"><img src={logoFull} alt="Clean Tamil Nadu Confluence: National Summit on Cleanliness, Sanitation and Circular Economy" width="480" height="390" /></span>
            <p>Help desk: {EVENT.email}</p>
          </div>
          <div><h4>Take part</h4><ul>
            <li><Link to="/register">All registrations</Link></li>
            <li><a href={REG + 'delegate'}>Delegate pass</a></li>
            <li><a href={REG + 'visitor'}>Visitor pass</a></li>
            <li><Link to="/contests">Contests</Link></li>
            <li><a href={REG + 'stall'}>Green Expo stall</a></li>
          </ul></div>
          <div><h4>Event</h4><ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/agenda">Agenda</Link></li>
            <li><Link to="/showcase">Showcase & Expo</Link></li>
            <li><Link to="/venue">Venue & travel</Link></li>
          </ul></div>
          <div><h4>Partners</h4><ul>{PARTNERS.map(([n]) => <li key={n}>{n}</li>)}</ul></div>
        </div>
        <div className="fbig" ref={big}>Clean Kumari · Clean Tamil Nadu</div>
        <div className="fb"><span>{EVENT.host}</span><span>{EVENT.campaign}</span></div>
      </div>
    </footer>
  )
}
