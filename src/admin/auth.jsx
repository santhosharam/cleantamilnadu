import { createContext, useCallback, useContext, useState } from 'react'
import { call, errText } from '../lib/api'

const AuthCtx = createContext(null)
export const useAuth = () => useContext(AuthCtx)
const KEY = 'ctnc_adm'
const read = () => { try { return sessionStorage.getItem(KEY) || '' } catch { return '' } }

/* Keeps the admin session token for this browser tab. Any call that reports an expired session logs out. */
export function AuthProvider({ children }) {
  const [token, setToken] = useState(read)
  const logout = useCallback(() => { setToken(''); try { sessionStorage.removeItem(KEY) } catch {} }, [])
  const login = useCallback(async (password) => {
    const t = await call('adminLogin', password)
    setToken(t); try { sessionStorage.setItem(KEY, t) } catch {}
  }, [])
  // call an admin function with the token as its first argument
  const api = useCallback(async (fn, ...args) => {
    try { return await call(fn, token, ...args) } catch (e) {
      if (/expired|log in/i.test(errText(e))) logout()
      throw e
    }
  }, [token, logout])
  return <AuthCtx.Provider value={{ token, login, logout, api }}>{children}</AuthCtx.Provider>
}
