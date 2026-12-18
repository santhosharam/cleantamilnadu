import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getContent, yes } from './api'
import { EVENT, PARTNERS } from '../data/site'
import { AGENDA } from '../data/agenda'

/* Live content edited in the admin panel (/api/content). Until it arrives, or if the server can't be reached,
   the site uses the built-in data in src/data/, so every page always has something to show. */
const Ctx = createContext(null)
export const useSite = () => useContext(Ctx)

const byOrder = (a, b) => (+a.order || 999) - (+b.order || 999)
const fmtDates = (s) => s.dates_text ? s.dates_text.replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*day\b/g, '$1').replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g, (m) => m.slice(0, 3)) : null

function shape(c) {
  const s = c?.settings || {}
  const event = {
    ...EVENT,
    start: s.start_iso || EVENT.start,
    dates: fmtDates(s) || EVENT.dates,
    venue: s.venue_name || EVENT.venue,
    place: s.venue_place || EVENT.place,
    map: s.map_url || EVENT.map,
    email: s.contact_email || EVENT.email,
    host: s.host_line || EVENT.host,
    deadlines: { contests: s.deadline_contests || '15 January 2027', stalls: s.deadline_stalls || '10 January 2027', showcase: s.deadline_showcase || '10 January 2027' },
    open: s.registrations_open == null ? true : yes(s.registrations_open),
  }
  const speakers = (c?.speakers || []).filter((x) => yes(x.visible)).sort(byOrder)
  const names = Object.fromEntries(speakers.map((x) => [x.id, x.name]))
  const agenda = c?.agenda?.length
    ? c.agenda.filter((a) => yes(a.visible))
        .map((a) => [+a.day, a.start || '', a.end || '', a.hall || '', a.type || '', a.title || '', String(a.speakers || '').split(',').map((i) => names[i.trim()]).filter(Boolean).join(', '), a.moderator || '', a.description || '', +a.order || 999])
        .sort((x, y) => x[0] - y[0] || (x[1] || '99') .localeCompare(y[1] || '99') || x[9] - y[9])
    : AGENDA
  const announcements = (c?.announcements || []).filter((x) => yes(x.visible))
    .sort((a, b) => (yes(b.pinned) - yes(a.pinned)) || String(b.date).localeCompare(String(a.date)))
  const partners = c?.partners?.length ? c.partners.filter((p) => yes(p.visible)).sort(byOrder).map((p) => [p.name, p.tier, p.url]) : PARTNERS
  return { event, speakers, agenda, announcements, partners, live: Boolean(c) }
}

export function ContentProvider({ children }) {
  const [raw, setRaw] = useState(null)
  useEffect(() => {
    let alive = true
    getContent().then((c) => alive && setRaw(c)).catch(() => {})
    return () => { alive = false }
  }, [])
  const value = useMemo(() => shape(raw), [raw])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
