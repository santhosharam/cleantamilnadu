import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { call, errText } from '../lib/api'
import { EVENT } from '../data/site'
import logo from '../assets/logo.webp'

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

/* Registration desk. Staff enter the PIN once; scanning a QR pass opens this page with the pass filled in. */
export default function CheckIn() {
  const [params] = useSearchParams()
  const [pin, setPin] = useState(() => { try { return sessionStorage.getItem('ctnc_pin') || '' } catch { return '' } })
  const [id, setId] = useState(params.get('checkin') || '')
  const [tok, setTok] = useState(params.get('t') || '')
  const [day, setDay] = useState(today() === '2027-01-30' ? '2' : '1')
  const [res, setRes] = useState(null)
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)
  const idRef = useRef(null)

  const look = async () => {
    const ID = id.trim().toUpperCase()
    try { sessionStorage.setItem('ctnc_pin', pin.trim()) } catch {}
    setRes(null); setMsg(null)
    if (!ID) return setMsg({ kind: 'err', text: 'Type or scan a Registration ID.' })
    setBusy(true)
    try {
      const r = await call('checkLookup', pin.trim(), ID, tok)
      if (!r.ok) setMsg({ kind: 'err', text: r.msg }); else setRes(r)
    } catch (e) { setMsg({ kind: 'err', text: errText(e) }) } finally { setBusy(false) }
  }
  useEffect(() => { if (id && pin) look() }, []) // a scanned pass looks itself up

  const checkIn = async () => {
    setBusy(true)
    try {
      const x = await call('checkIn', pin.trim(), res.id, tok, day)
      setMsg({ kind: x.ok ? (x.already ? 'warn' : 'ok') : 'err', text: x.msg, done: true })
    } catch (e) { setMsg({ kind: 'err', text: errText(e) }) } finally { setBusy(false) }
  }
  const next = () => { setId(''); setTok(''); setRes(null); setMsg(null); idRef.current?.focus() }
  const done = res && (day === '1' ? res.day1 : res.day2)

  return (
    <div className="adm-login">
      <div className="adm-login-card wide">
        <img src={logo} alt="Clean Tamil Nadu Confluence" width="160" height="106" />
        <h1>Desk check-in</h1>
        <p>Scan a pass with the phone camera (it opens this page with the pass filled in), or type the Registration ID.</p>
        <div className="adm-grid2">
          <div className="adm-field"><label htmlFor="ck-pin">Staff PIN</label><input id="ck-pin" type="password" inputMode="numeric" autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value)} /></div>
          <div className="adm-field"><label htmlFor="ck-day">Day</label>
            <select id="ck-day" value={day} onChange={(e) => setDay(e.target.value)}><option value="1">Day 1 · 29 January</option><option value="2">Day 2 · 30 January</option></select></div>
        </div>
        <div className="adm-field"><label htmlFor="ck-id">Registration ID</label>
          <input id="ck-id" ref={idRef} type="text" placeholder="CTNC27-DL-0001" autoCapitalize="characters" value={id} onChange={(e) => { setId(e.target.value); setTok('') }} onKeyDown={(e) => e.key === 'Enter' && look()} /></div>
        <button className="adm-btn" onClick={look} disabled={busy}>{busy && !res ? 'Looking up…' : 'Look up'}</button>

        {res && (
          <div className="adm-pass">
            <small>{res.form}</small>
            <b>{res.name}</b>
            <code>{res.id}</code>
            <p>{[res.org, res.team, res.days].filter(Boolean).join(' · ')}</p>
            <p>Status: <strong>{res.status}</strong></p>
            {res.support && <div className="adm-msg warn">Support needed: {res.support}</div>}
            {res.duplicate && <div className="adm-msg warn">Possible duplicate registration</div>}
            {done && !msg?.done ? <div className="adm-msg ok">Already checked in for Day {day} at {done}</div>
              : !msg?.done && <button className="adm-btn" onClick={checkIn} disabled={busy}>{busy ? 'Saving…' : `Check in for Day ${day}`}</button>}
          </div>
        )}
        {msg && <div className={`adm-msg ${msg.kind}`}>{msg.text}</div>}
        {(msg?.done || done) && <button className="adm-btn ghost" onClick={next}>Next person</button>}
        <div className="adm-login-links"><Link to="/admin">Admin</Link><span>Help desk: {EVENT.email}</span></div>
      </div>
    </div>
  )
}
