import { useEffect, useState } from 'react'

export default function useCountdown(iso) {
  const target = new Date(iso).getTime()
  const calc = () => {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000))
    const p = (n) => String(n).padStart(2, '0')
    return `${Math.floor(s / 86400)} days ${p(Math.floor((s % 86400) / 3600))}:${p(Math.floor((s % 3600) / 60))}:${p(s % 60)}`
  }
  const [txt, setTxt] = useState(calc)
  useEffect(() => {
    setTxt(calc())
    const id = setInterval(() => setTxt(calc()), 1000)
    return () => clearInterval(id)
  }, [iso])
  return txt
}
