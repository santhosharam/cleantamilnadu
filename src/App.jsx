import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import SmoothScroll, { reduceMotion } from './components/SmoothScroll'
import { ContentProvider } from './lib/content'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Agenda from './pages/Agenda'
import Contests from './pages/Contests'
import Showcase from './pages/Showcase'
import Venue from './pages/Venue'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

const AdminApp = lazy(() => import('./admin/AdminApp'))

/* buttons lean gently toward the cursor */
function useMagneticButtons() {
  useEffect(() => {
    if (reduceMotion || !matchMedia('(hover:hover)').matches) return
    let cur = null
    const move = (e) => {
      const b = e.target.closest?.('.btn')
      if (cur && cur !== b) { gsap.to(cur, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)' }); cur = null }
      if (!b) return
      cur = b
      const r = b.getBoundingClientRect()
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.18, y: (e.clientY - r.top - r.height / 2) * 0.25, duration: 0.4 })
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])
}

export default function App() {
  const location = useLocation()
  useMagneticButtons()
  // QR passes link to /?checkin=ID&t=TOKEN; send them to the desk page
  if (new URLSearchParams(location.search).has('checkin') && location.pathname === '/') return <Navigate to={`/checkin${location.search}`} replace />
  // the admin panel and the desk check-in have their own layout
  if (location.pathname.startsWith('/admin') || location.pathname === '/checkin') {
    return <Suspense fallback={null}><Routes><Route path="/admin/*" element={<AdminApp />} /><Route path="/checkin" element={<AdminApp checkin />} /></Routes></Suspense>
  }
  return (
    <ContentProvider>
    <SmoothScroll>
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/contests" element={<Contests />} />
          <Route path="/showcase" element={<Showcase />} />
          <Route path="/venue" element={<Venue />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </SmoothScroll>
    </ContentProvider>
  )
}
