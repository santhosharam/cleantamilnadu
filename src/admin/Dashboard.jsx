import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from './auth'
import { errText, exportUrl } from '../lib/api'
import { useToast, Spinner, Msg } from './ui'
import { STATUSES, HIDDEN_REG_COLS } from './schema'

const statusClass = (s) => 'st-' + String(s || '').toLowerCase().replace(/[^a-z]+/g, '-')

export default function Dashboard() {
  const { api, token } = useAuth()
  const toast = useToast()
  const [stats, setStats] = useState(null)
  const [err, setErr] = useState('')
  const [form, setForm] = useState('')
  const [regs, setRegs] = useState(null)
  const [q, setQ] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [busyRow, setBusyRow] = useState('')

  useEffect(() => {
    api('adminStats').then((st) => { setStats(st); setForm((f) => f || Object.keys(st)[0] || '') }).catch((e) => setErr(errText(e)))
  }, [api])

  const loadRegs = useCallback(() => {
    if (!form) return
    setRegs(null)
    api('adminRegs', form).then(setRegs).catch((e) => setErr(errText(e)))
  }, [api, form])
  useEffect(loadRegs, [loadRegs])

  const keys = stats ? Object.keys(stats) : []
  const total = keys.reduce((a, k) => a + (stats[k].count || 0), 0)
  const max = Math.max(1, ...keys.map((k) => stats[k].count || 0))
  const inD1 = keys.reduce((a, k) => a + (+stats[k].day1 || 0), 0)
  const inD2 = keys.reduce((a, k) => a + (+stats[k].day2 || 0), 0)

  const table = useMemo(() => {
    if (!regs) return null
    const H = regs.headers
    const show = H.filter((h) => !HIDDEN_REG_COLS.includes(h)).slice(0, 9)
    for (const extra of ['day1', 'day2']) if (H.includes(extra) && !show.includes(extra)) show.push(extra)
    const si = H.indexOf('status')
    const needle = q.trim().toLowerCase()
    const rows = regs.rows.filter((r) => (!statusFilter || r[si] === statusFilter) && (!needle || r.join(' ').toLowerCase().includes(needle)))
    return { H, show, idx: show.map((h) => H.indexOf(h)), si, rows }
  }, [regs, q, statusFilter])

  const setStatus = async (id, status) => {
    if (!status) return
    setBusyRow(id)
    try {
      await api('adminSetStatus', form, id, status, true)
      toast(`${id} set to ${status}. The person has been emailed.`)
      loadRegs()
    } catch (e) { toast(errText(e), 'err') } finally { setBusyRow('') }
  }

  if (err) return <div className="adm-page"><h1>Registrations</h1><Msg>{err}</Msg></div>
  if (!stats) return <div className="adm-page"><h1>Registrations</h1><Spinner /></div>

  return (
    <div className="adm-page">
      <div className="adm-head">
        <div><h1>Registrations</h1><p className="adm-sub">Everyone who has registered, by form.</p></div>
        <a className="adm-btn" href={exportUrl('all', token)} target="_blank" rel="noopener">Download all (CSV)</a>
      </div>

      <div className="adm-kpis">
        <div><span>Total registrations</span><b>{total.toLocaleString('en-IN')}</b></div>
        <div><span>Checked in, Day 1</span><b>{inD1.toLocaleString('en-IN')}</b></div>
        <div><span>Checked in, Day 2</span><b>{inD2.toLocaleString('en-IN')}</b></div>
        <div><span>Forms</span><b>{keys.length}</b></div>
      </div>

      <div className="adm-card">
        <h2>By form</h2>
        <div className="adm-bars">
          {keys.map((k) => (
            <button key={k} className={k === form ? 'on' : ''} onClick={() => setForm(k)}>
              <span className="lbl">{stats[k].title}</span>
              <span className="bar"><i style={{ width: `${(100 * (stats[k].count || 0)) / max}%` }} /></span>
              <b>{stats[k].count}</b>
              <small>In: D1 {stats[k].day1} · D2 {stats[k].day2}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-tools">
          <h2>{stats[form]?.title || form}</h2>
          {regs && <span className="adm-sub">{table.rows.length} of {regs.rows.length}</span>}
          <input type="search" placeholder="Search name, email, ID…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search registrations" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
            <option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <a className="adm-btn ghost sm" href={exportUrl(form, token)} target="_blank" rel="noopener">Download CSV</a>
        </div>
        {!regs ? <Spinner /> : table.rows.length === 0 ? <p className="adm-empty">No registrations match.</p> : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead><tr>{table.show.map((h) => <th key={h}>{h.replace(/_/g, ' ')}</th>)}<th>Change status</th></tr></thead>
              <tbody>
                {table.rows.map((r) => (
                  <tr key={r[0]}>
                    {table.idx.map((i, c) => <td key={c}>{table.H[i] === 'status' ? <span className={`adm-chip ${statusClass(r[i])}`}>{r[i]}</span> : String(r[i] ?? '')}</td>)}
                    <td>
                      <select disabled={busyRow === r[0]} value="" onChange={(e) => setStatus(r[0], e.target.value)} aria-label={`Change status of ${r[0]}`}>
                        <option value="">{busyRow === r[0] ? 'Saving…' : 'Set…'}</option>
                        {STATUSES.map((s) => <option key={s} disabled={s === r[table.si]}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="adm-note">Changing a status emails the person automatically. The list shows the latest 2,000 registrations; download the CSV for everything.</p>
      </div>
    </div>
  )
}
