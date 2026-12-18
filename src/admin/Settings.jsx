import { useEffect, useState } from 'react'
import { useAuth } from './auth'
import { errText } from '../lib/api'
import { useToast, Spinner, Msg } from './ui'

const nice = (k) => k.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase())

export default function Settings() {
  const { api } = useAuth()
  const toast = useToast()
  const [rows, setRows] = useState(null)
  const [vals, setVals] = useState({})
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const load = () => api('adminList', 'Settings').then((r) => { setRows(r); setVals(Object.fromEntries(r.map((x) => [x.key, x.value ?? '']))) }).catch((e) => setErr(errText(e)))
  useEffect(() => { load() }, [api])
  const changed = rows ? rows.filter((r) => String(vals[r.key]) !== String(r.value ?? '')) : []
  const save = async () => {
    setBusy(true); setErr('')
    try {
      await Promise.all(changed.map((r) => api('adminSave', 'Settings', { key: r.key, value: vals[r.key], note: r.note })))
      toast(`Saved ${changed.length} setting${changed.length === 1 ? '' : 's'}.`); await load()
    } catch (e) { setErr(errText(e)) } finally { setBusy(false) }
  }
  return (
    <div className="adm-page">
      <div className="adm-head">
        <div><h1>Settings</h1><p className="adm-sub">Event details used across the website and in emails.</p></div>
        <button className="adm-btn" onClick={save} disabled={busy || !changed.length}>{busy ? 'Saving…' : changed.length ? `Save ${changed.length} change${changed.length === 1 ? '' : 's'}` : 'No changes'}</button>
      </div>
      <Msg>{err}</Msg>
      {!rows && !err ? <Spinner /> : rows && (
        <div className="adm-card adm-settings">
          {rows.map((r) => (
            <div key={r.key} className={`adm-field ${String(vals[r.key]) !== String(r.value ?? '') ? 'changed' : ''}`}>
              <label htmlFor={`s-${r.key}`}>{nice(r.key)}</label>
              {r.note && <p className="adm-hint">{r.note}</p>}
              <input id={`s-${r.key}`} type="text" value={vals[r.key]} onChange={(e) => setVals((o) => ({ ...o, [r.key]: e.target.value }))} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
