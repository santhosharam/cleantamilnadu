import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from './auth'
import { errText, yes } from '../lib/api'
import { useToast, Spinner, Msg, Drawer, DeleteButton } from './ui'
import { TABLES } from './schema'

const safeImg = (u) => (/^(https?:|data:image\/)/i.test(String(u || '')) ? String(u) : '')

export default function TableEditor({ table }) {
  const T = TABLES[table]
  const { api } = useAuth()
  const toast = useToast()
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  const [editing, setEditing] = useState(null) // row object, or {} for new
  const [q, setQ] = useState('')

  const load = useCallback(() => { setErr(''); api('adminList', table).then(setRows).catch((e) => setErr(errText(e))) }, [api, table])
  useEffect(() => { setRows(null); load() }, [load])

  const shown = useMemo(() => {
    if (!rows) return []
    const n = q.trim().toLowerCase()
    return rows.filter((r) => !n || T.cols.some((c) => String(r[c] ?? '').toLowerCase().includes(n)))
  }, [rows, q, T])

  const remove = async (id) => {
    try { await api('adminDelete', table, id); toast(`Deleted. The website updates within 30 seconds.`); load() } catch (e) { toast(errText(e), 'err') }
  }

  return (
    <div className="adm-page">
      <div className="adm-head">
        <div><h1>{T.label}</h1><p className="adm-sub">Changes appear on the website within 30 seconds.</p></div>
        <button className="adm-btn" onClick={() => setEditing({ visible: 'TRUE' })}>+ Add {T.one}</button>
      </div>
      <div className="adm-card">
        <div className="adm-tools">
          <h2>{rows ? `${rows.length} ${rows.length === 1 ? T.one : T.many}` : T.label}</h2>
          <input type="search" placeholder={`Search ${T.many}…`} value={q} onChange={(e) => setQ(e.target.value)} aria-label={`Search ${T.label}`} />
        </div>
        <Msg>{err}</Msg>
        {!rows && !err ? <Spinner /> : rows && shown.length === 0 ? (
          <p className="adm-empty">{rows.length ? 'Nothing matches your search.' : `No ${T.many} yet. Use “Add ${T.one}” to create the first one.`}</p>
        ) : rows && (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead><tr>{T.fields.some((f) => f[2] === 'image') && <th />}{T.cols.map((c) => <th key={c}>{c}</th>)}<th>On website</th><th /></tr></thead>
              <tbody>
                {shown.map((r) => (
                  <tr key={r.id}>
                    {T.fields.some((f) => f[2] === 'image') && <td className="adm-thumb">{safeImg(r.photo || r.logo) ? <img src={safeImg(r.photo || r.logo)} alt="" /> : <span />}</td>}
                    {T.cols.map((c) => <td key={c}>{String(r[c] ?? '')}</td>)}
                    <td><span className={`adm-chip ${yes(r.visible) ? 'st-confirmed' : 'st-cancelled'}`}>{yes(r.visible) ? 'Shown' : 'Hidden'}</span></td>
                    <td className="adm-actions"><button className="adm-btn ghost sm" onClick={() => setEditing(r)}>Edit</button><DeleteButton onConfirm={() => remove(r.id)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {editing && <EditRow table={table} row={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load() }} />}
    </div>
  )
}

function EditRow({ table, row, onClose, onSaved }) {
  const T = TABLES[table]
  const { api } = useAuth()
  const toast = useToast()
  const [v, setV] = useState(() => Object.fromEntries(T.fields.map(([k]) => [k, row[k] == null ? '' : String(row[k])])))
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [speakers, setSpeakers] = useState(null)
  const set = (k, x) => setV((o) => ({ ...o, [k]: x }))

  useEffect(() => { if (T.fields.some((f) => f[2] === 'speakers')) api('adminList', 'Speakers').then(setSpeakers).catch(() => setSpeakers([])) }, [api, T])

  const upload = (k, file) => {
    if (!file) return
    if (file.size > 3e6) return setErr('That image is larger than 3 MB. Please use a smaller one.')
    setErr('')
    const rd = new FileReader()
    rd.onload = async () => {
      setBusy(true)
      try { const url = await api('adminUpload', file.name, file.type, String(rd.result).split(',')[1]); set(k, url); toast('Image uploaded.') }
      catch (e) { setErr(errText(e)) } finally { setBusy(false) }
    }
    rd.readAsDataURL(file)
  }

  const save = async () => {
    const o = { id: row.id || '' }
    for (const [k, l, type, req] of T.fields) {
      o[k] = type === 'bool' ? (yes(v[k]) ? 'TRUE' : 'FALSE') : String(v[k]).trim()
      if (req && !o[k]) return setErr(`${l} is required.`)
    }
    setBusy(true); setErr('')
    try { await api('adminSave', table, o); toast(`${row.id ? 'Saved' : 'Added'}. The website updates within 30 seconds.`); onSaved() }
    catch (e) { setErr(errText(e)); setBusy(false) }
  }

  return (
    <Drawer title={`${row.id ? 'Edit' : 'Add'} ${T.one}`} onClose={onClose}
      footer={<><Msg>{err}</Msg><div className="adm-row"><button className="adm-btn ghost" onClick={onClose}>Cancel</button><button className="adm-btn" onClick={save} disabled={busy}>{busy ? 'Working…' : 'Save'}</button></div></>}>
      {T.fields.map(([k, label, type, req, opts]) => {
        const id = `f-${k}`
        if (type === 'bool') return <label key={k} className="adm-check"><input id={id} type="checkbox" checked={yes(v[k])} onChange={(e) => set(k, e.target.checked ? 'TRUE' : 'FALSE')} /> {label}</label>
        if (type === 'select') return <div key={k} className="adm-field"><label htmlFor={id}>{label}{req ? ' *' : ''}</label><select id={id} value={v[k]} onChange={(e) => set(k, e.target.value)}>{(req ? [] : ['']).concat(opts).map((o) => <option key={o} value={o}>{o || '—'}</option>)}</select></div>
        if (type === 'textarea') return <div key={k} className="adm-field"><label htmlFor={id}>{label}</label><textarea id={id} rows={4} value={v[k]} onChange={(e) => set(k, e.target.value)} /></div>
        if (type === 'speakers') {
          const sel = v[k].split(',').map((s) => s.trim()).filter(Boolean)
          const toggle = (sid) => set(k, (sel.includes(sid) ? sel.filter((x) => x !== sid) : [...sel, sid]).join(','))
          return <fieldset key={k} className="adm-field"><legend>{label}</legend>{!speakers ? <Spinner /> : speakers.length ? <div className="adm-multi">{speakers.map((s) => <label key={s.id}><input type="checkbox" checked={sel.includes(s.id)} onChange={() => toggle(s.id)} />{s.name}</label>)}</div> : <p className="adm-sub">Add speakers first, then pick them here.</p>}</fieldset>
        }
        if (type === 'image') return (
          <div key={k} className="adm-field"><label htmlFor={id}>{label}</label>
            <div className="adm-img">
              {safeImg(v[k]) ? <img src={safeImg(v[k])} alt="" /> : <span className="adm-img-empty">No image</span>}
              <div><input id={id} type="text" placeholder="Paste an image link, or upload" value={v[k]} onChange={(e) => set(k, e.target.value)} />
                <label className="adm-btn ghost sm">Upload image<input type="file" accept="image/*" hidden onChange={(e) => upload(k, e.target.files[0])} /></label></div>
            </div>
          </div>
        )
        const it = { number: 'number', date: 'date', time: 'time' }[type] || 'text'
        return <div key={k} className="adm-field"><label htmlFor={id}>{label}{req ? ' *' : ''}</label><input id={id} type={it} value={v[k]} onChange={(e) => set(k, e.target.value)} /></div>
      })}
    </Drawer>
  )
}
