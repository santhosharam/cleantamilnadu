import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { reduceMotion } from '../components/SmoothScroll'

/* Scroll-driven reveals for everything inside one page. Reverted when the page unmounts. */
export default function usePageMotion(root) {
  useLayoutEffect(() => {
    if (reduceMotion || !root.current) return
    const q = gsap.utils.selector(root)
    const ctx = gsap.context(() => {
      // page intro: kicker, masked headline, lead, buttons, facts bar
      const tl = gsap.timeline({ delay: 0.15 })
      tl.from(q('.hero .kick, .ph .crumb'), { y: 20, duration: 0.7, ease: 'power3.out' })
        .from(q('.hero h1 .mask>span, .ph h1 .mask>span'), { yPercent: 110, duration: 1.1, stagger: 0.08, ease: 'expo.out' }, '-=.4')
        .from(q('.hero .lead, .ph .lead'), { y: 24, duration: 0.8, ease: 'power3.out' }, '-=.75')
        .from(q('.hero .cta .btn'), { y: 20, duration: 0.6, stagger: 0.08, ease: 'back.out(2)' }, '-=.55')
        .from(q('.facts .f'), { y: 20, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, '-=.4')

      // photos: wipe in from the bottom, then drift slightly as the page scrolls
      q('.ph-img, .intro-img').forEach((f) => {
        gsap.from(f, { clipPath: 'inset(100% 0% 0% 0% round 22px)', duration: 1.3, ease: 'expo.inOut', delay: f.classList.contains('ph-img') ? 0.3 : 0,
          scrollTrigger: f.classList.contains('intro-img') ? { trigger: f, start: 'top 85%' } : undefined })
        const img = f.querySelector('img')
        if (img) gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
      q('h2.split').forEach((h) =>
        gsap.from(h.querySelectorAll('.mask>span'), { yPercent: 110, duration: 1, stagger: 0.04, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }))
      q('.rv').forEach((el) =>
        gsap.from(el, { y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }))
      q('[data-st]').forEach((w) =>
        gsap.from(w.children, { y: 50, duration: 0.9, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: w, start: 'top 86%' } }))
      q('.nums b').forEach((b) => {
        const o = { v: 0 }, N = +b.dataset.n, pf = b.dataset.p || ''
        gsap.to(o, { v: N, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 92%' },
          onUpdate: () => (b.textContent = pf + Math.round(o.v)), onComplete: () => (b.textContent = pf + N) })
      })
      const pils = q('.pil')
      pils.forEach((p, i) => { if (i < pils.length - 1) gsap.to(p, { scale: 0.94, ease: 'none', scrollTrigger: { trigger: pils[i + 1], start: 'top 85%', end: 'top 170px', scrub: true } }) })
      if (q('#dline').length) gsap.from(q('#dline'), { scaleX: 0, ease: 'none', scrollTrigger: { trigger: q('.dates')[0], start: 'top 80%', end: 'top 40%', scrub: true } })
      if (q('#ring').length) {
        gsap.fromTo(q('#ring'), { attr: { 'stroke-dashoffset': 603 } }, { attr: { 'stroke-dashoffset': 0 }, ease: 'none', scrollTrigger: { trigger: q('#six')[0], start: 'top 85%', end: 'center 40%', scrub: true } })
        gsap.from(q('#six b'), { scale: 0.5, rotate: -12, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: q('#six')[0], start: 'top 75%' } })
      }
    }, root)
    const t = setTimeout(() => ScrollTrigger.refresh(), 700)
    return () => { clearTimeout(t); ctx.revert() }
  }, [root])
}
