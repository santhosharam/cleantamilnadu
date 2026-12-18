import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export const reduceMotion = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

const Ctx = createContext(null)
export const useLenis = () => useContext(Ctx)

/* One Lenis instance for the whole app, driven by GSAP's ticker so ScrollTrigger stays in sync. */
export default function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null)
  const raf = useRef()
  useEffect(() => {
    if (reduceMotion) return
    const l = new Lenis({ lerp: 0.085 })
    l.on('scroll', ScrollTrigger.update)
    raf.current = (t) => l.raf(t * 1000)
    gsap.ticker.add(raf.current)
    gsap.ticker.lagSmoothing(0)
    setLenis(l)
    return () => { gsap.ticker.remove(raf.current); l.destroy() }
  }, [])
  return <Ctx.Provider value={lenis}>{children}</Ctx.Provider>
}
