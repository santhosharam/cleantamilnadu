import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV } from '../data/site'
import { useSite } from '../lib/content'
import logo from '../assets/logo.webp'

export default function Header() {
  const { event: EVENT } = useSite()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const prog = useRef(null)
  const nav = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 60)
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      if (prog.current) prog.current.style.transform = `scaleX(${window.scrollY / max})`
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.classList.toggle('open', open)
    if (open && nav.current) document.documentElement.style.setProperty('--navb', nav.current.getBoundingClientRect().bottom + 'px')
  }, [open])

  return (
    <>
      <div id="prog" ref={prog} />
      <div className="util"><div className="wrap"><span>{EVENT.host}</span><span>{EVENT.campaign}</span></div></div>
      <header id="nav" ref={nav} className={scrolled ? 'on' : ''}>
        <div className="wrap">
          <Link className="logo" to="/" aria-label="Clean Tamil Nadu Confluence, home">
            <img src={logo} alt="Clean Tamil Nadu Confluence" width="300" height="199" />
          </Link>
          <nav id="links" aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'active' : undefined)}>{n.label}</NavLink>
            ))}
          </nav>
          <button id="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}><i /></button>
          <Link className="btn" to="/register">Register</Link>
        </div>
      </header>
    </>
  )
}
