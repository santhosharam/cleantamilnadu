import { createContext, useCallback, useContext, useEffect, useState } from 'react'

/* ---------- toasts ---------- */
const ToastCtx = createContext(() => {})
export const useToast = () => useContext(ToastCtx)
export function Toasts({ children }) {
  const [list, setList] = useState([])
  const push = useCallback((text, kind = 'ok') => {
    const id = Math.random()
    setList((l) => [...l, { id, text, kind }])
    setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), kind === 'err' ? 7000 : 3500)
  }, [])
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="adm-toasts" role="status" aria-live="polite">
        {list.map((t) => <div key={t.id} className={`adm-toast ${t.kind}`}>{t.text}</div>)}
      </div>
    </ToastCtx.Provider>
  )
}

/* ---------- small pieces ---------- */
export const Msg = ({ kind = 'err', children }) => children ? <div className={`adm-msg ${kind}`}>{children}</div> : null
export const Spinner = ({ label = 'Loading…' }) => <div className="adm-loading"><span className="adm-spin" />{label}</div>

export function Drawer({ title, onClose, children, footer }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="adm-drawer-wrap" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="adm-drawer" role="dialog" aria-modal="true" aria-label={title}>
        <header><h2>{title}</h2><button className="adm-x" onClick={onClose} aria-label="Close">×</button></header>
        <div className="adm-drawer-body">{children}</div>
        {footer && <footer>{footer}</footer>}
      </aside>
    </div>
  )
}

/* two-step delete: first click arms it, second click confirms */
export function DeleteButton({ onConfirm }) {
  const [armed, setArmed] = useState(false)
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 4000); return () => clearTimeout(t) }, [armed])
  return <button className={`adm-btn sm ${armed ? 'danger' : 'ghost'}`} onClick={() => (armed ? onConfirm() : setArmed(true))}>{armed ? 'Confirm delete' : 'Delete'}</button>
}
