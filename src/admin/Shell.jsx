import { NavLink, Outlet, Link } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from './auth'
import logo from '../assets/logo.webp'

const NAV = [
  ['/admin', 'Registrations', 'M4 6h16M4 12h16M4 18h10', true],
  ['/admin/speakers', 'Speakers', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'],
  ['/admin/agenda', 'Agenda', 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4'],
  ['/admin/partners', 'Partners', 'M7 11l5-5 5 5M7 18l5-5 5 5'],
  ['/admin/announcements', 'Announcements', 'M4 10v4h3l6 4V6L7 10H4zM17 9a4 4 0 0 1 0 6'],
  ['/admin/settings', 'Settings', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-2-4-2 1-2-1V5h-4v2l-2 1-2-1-2 4 2 1v0l-2 1 2 4 2-1 2 1v2h4v-2l2-1 2 1 2-4z'],
]

export default function Shell() {
  const { logout } = useAuth()
  const [open, setOpen] = useState(false)
  return (
    <div className={`adm ${open ? 'nav-open' : ''}`}>
      <aside className="adm-side">
        <Link to="/admin" className="adm-brand"><img src={logo} alt="" width="120" height="80" /><span>Admin</span></Link>
        <nav onClick={() => setOpen(false)}>
          {NAV.map(([to, label, d, end]) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'on' : undefined)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>{label}
            </NavLink>
          ))}
        </nav>
        <div className="adm-side-foot">
          <Link to="/checkin" target="_blank">Desk check-in ↗</Link>
          <Link to="/" target="_blank">View website ↗</Link>
          <button onClick={logout}>Log out</button>
        </div>
      </aside>
      <div className="adm-main">
        <div className="adm-top"><button className="adm-burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">☰</button><span>Clean Tamil Nadu Confluence 2027</span></div>
        <Outlet />
      </div>
    </div>
  )
}
