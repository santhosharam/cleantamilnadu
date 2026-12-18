import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLenis, reduceMotion } from './SmoothScroll'
import usePageMotion from '../hooks/usePageMotion'

/* Wraps every route: sets the title, scrolls to the top (or to #hash), fades the page in and out,
   and runs the page's scroll animations. The header and footer stay mounted. */
export default function Page({ id, title, children }) {
  const ref = useRef(null)
  const lenis = useLenis()
  const { hash } = useLocation()
  useLayoutEffect(() => {
    document.title = title ? `${title} · Clean Tamil Nadu Confluence 2027` : 'Clean Tamil Nadu Confluence 2027'
    document.body.dataset.page = id
    if (lenis) lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0)
  }, [id, title])
  usePageMotion(ref)
  const settle = () => {
    ScrollTrigger.refresh()
    if (hash) {
      const el = document.querySelector(hash)
      if (el) lenis ? lenis.scrollTo(el, { offset: -90, duration: 1.2 }) : el.scrollIntoView({ behavior: 'smooth' })
    }
  }
  const anim = reduceMotion
    ? {}
    : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] } },
        exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: 'easeIn' } } }
  return (
    <motion.main ref={ref} className="page" {...anim} onAnimationComplete={(d) => d && d.opacity === 1 && settle()}>
      {children}
    </motion.main>
  )
}
