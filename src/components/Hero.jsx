import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSite } from '../lib/content'
import useCountdown from '../hooks/useCountdown'
import { reduceMotion } from './SmoothScroll'

export default function Hero() {
  const sec = useRef(null)
  const canvas = useRef(null)
  const progress = useRef(0)
  const { event: EVENT } = useSite()
  const countdown = useCountdown(EVENT.start)

  // start the 3D scene (loaded on demand so other pages stay light) and stop it on leave
  useEffect(() => {
    let stop = () => {}, alive = true
    import('../three/sunrise.js').then(({ createSunrise }) => {
      if (!alive || !canvas.current) return
      try { stop = createSunrise(canvas.current, () => progress.current) } catch (e) { console.warn(e) }
    })
    return () => { alive = false; stop() }
  }, [])

  // scroll progress through the hero drives the sun and camera; text drifts up
  useLayoutEffect(() => {
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: sec.current, start: 'top top', end: 'bottom top', onUpdate: (s) => (progress.current = s.progress) })
      gsap.to('.hero .wrap', { y: -140, ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.facts', { y: -40, ease: 'none', scrollTrigger: { trigger: sec.current, start: 'top top', end: 'bottom top', scrub: true } })
    }, sec)
    return () => ctx.revert()
  }, [])

  return (
    <section id="top" ref={sec}>
      <canvas id="sea" ref={canvas} aria-hidden="true" />
      <div className="hero"><div className="wrap">
        <p className="kick">National summit · Kanniyakumari</p>
        <h1>
          <span className="mask"><span>Clean Tamil Nadu</span></span><br />
          <span className="mask"><span><em>Confluence</em> 2027</span></span>
        </h1>
        <p className="lead">A national summit on cleanliness, waste management and circular economy, held where three seas meet. It also launches the Clean Kumari Campaign.</p>
        <div className="cta">
          <Link className="btn gold" to="/register">Register to attend</Link>
          <Link className="btn line" to="/agenda">View the agenda</Link>
        </div>
      </div></div>
      <div className="facts"><div className="wrap">
        <div className="f"><small>Dates</small><b>{EVENT.dates}</b></div>
        <div className="f"><small>Venue</small><b>{EVENT.venueShort}</b></div>
        <div className="f"><small>Opens in</small><b id="cd">{countdown}</b></div>
      </div></div>
    </section>
  )
}
