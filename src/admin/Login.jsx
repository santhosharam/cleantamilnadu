import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from './auth'
import { errText } from '../lib/api'
import { Msg } from './ui'
import logo from '../assets/logo.webp'

export default function Login() {
  const { login } = useAuth()
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    if (!pw) return setErr('Enter the admin password.')
    setBusy(true); setErr('')
    try { await login(pw) } catch (x) { setErr(errText(x)); setBusy(false) }
  }
  return (
    <div className="adm-login">
      <form className="adm-login-card" onSubmit={submit}>
        <img src={logo} alt="Clean Tamil Nadu Confluence" width="180" height="119" />
        <h1>Admin</h1>
        <p>For the organising team. Manage registrations, speakers, the agenda, partners, announcements and event settings.</p>
        <label htmlFor="adm-pw">Password</label>
        <input id="adm-pw" type="password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
        <Msg>{err}</Msg>
        <button className="adm-btn" disabled={busy}>{busy ? 'Signing in…' : 'Log in'}</button>
        <div className="adm-login-links"><Link to="/checkin">Desk check-in</Link><Link to="/">Back to the website</Link></div>
      </form>
    </div>
  )
}
