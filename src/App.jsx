import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'
import { jumpToTop, scrollToTarget, useLenis } from './hooks'
import Header from './components/Header'
import Home from './pages/Home'
import Work from './pages/Work'
import Project from './pages/Project'
import About from './pages/About'
import Experience from './pages/Experience'
import Contact from './pages/Contact'
import Certificates from './pages/Certificates'
import NotFound from './pages/NotFound'

function Routed() {
  const location = useLocation()
  return (
    // The old page finishes its exit wipe before the new one mounts at the top.
    <AnimatePresence mode="wait" onExitComplete={jumpToTop}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<Project />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  )
}

if (typeof window !== 'undefined' && 'scrollRestoration' in history) history.scrollRestoration = 'manual'

export default function App() {
  useLenis()
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById('main'); m?.focus({ preventScroll: true }); scrollToTarget(m) }}>Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>
          <Routed />
        </main>
      </HashRouter>
    </MotionConfig>
  )
}
