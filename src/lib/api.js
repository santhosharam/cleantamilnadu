// Talks to the event backend (Google Apps Script behind /api/call on Vercel).
// In development, Vite forwards /api to the live site (see vite.config.js), so the admin panel works locally.
const BASE = import.meta.env.VITE_API_BASE || ''

export async function call(fn, ...args) {
  if (window.CTN_MOCK) return window.CTN_MOCK(fn, args)   // used only for offline testing
  let res
  try {
    res = await fetch(`${BASE}/api/call`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ fn, args }) })
  } catch {
    throw new Error("Can't reach the server. Check your connection and try again.")
  }
  let j
  try { j = await res.json() } catch { throw new Error(`The server replied with an error (${res.status}).`) }
  if (!j.ok) throw new Error(j.error || 'Something went wrong.')
  return j.data
}

export async function getContent() {
  if (window.CTN_MOCK) return window.CTN_MOCK('getContent', [])
  const res = await fetch(`${BASE}/api/content`, { cache: 'no-store' })
  if (!res.ok) throw new Error(`Content request failed (${res.status})`)
  return res.json()
}

export const exportUrl = (form, token) => `${BASE}/api/export?form=${encodeURIComponent(form)}&token=${encodeURIComponent(token)}`
export const errText = (e) => (e && e.message ? e.message : String(e)).replace(/^Exception:\s*/, '')
export const yes = (v) => !/^(false|0|)$/i.test(String(v == null ? '' : v).trim())
