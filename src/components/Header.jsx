import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { EASE, EASE_IO, useLockScroll } from '../hooks'
import { LINKS } from '../data'

export const NAV = [
  ['/work', 'Work'],
  ['/about', 'About'],
  ['/experience', 'Experience'],
  ['/certificates', 'Certificates'],
  ['/contact', 'Contact'],
]

export default function Header() {
  const { scrollY } = useScroll()
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useLockScroll(open)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 160)
    setSolid(v > 10)
  })
  useEffect(() => { setOpen(false); setHidden(false) }, [pathname])

  return (
    <>
      <motion.header
        className={`header ${solid ? 'is-solid' : ''} ${open ? 'is-open' : ''}`}
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="wrap header-bar">
          <Link to="/" className="brand" aria-label="Gowrishankar S, home">
            <img className="brand-mark" src={`logo-mark.png`} alt="" width="44" height="44" />
            <span>Gowrishankar S</span>
          </Link>
          <nav className="header-nav" aria-label="Main">
            {NAV.map(([to, label]) => (
              <NavLink key={to} to={to}>
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && <motion.span layoutId="nav-mark" className="nav-mark" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <span className="menu-txt">
              <motion.span animate={{ y: open ? '-100%' : '0%' }} transition={{ duration: 0.4, ease: EASE }}>Menu</motion.span>
              <motion.span animate={{ y: open ? '-100%' : '0%' }} transition={{ duration: 0.4, ease: EASE }}>Close</motion.span>
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.75, ease: EASE_IO }}
          >
            <nav className="wrap menu-links" aria-label="Mobile">
              {[['/', 'Home'], ...NAV].map(([to, label], i) => (
                <span className="mask" key={to}>
                  <motion.span
                    style={{ display: 'block' }}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '110%', transition: { duration: 0.3 } }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.06 }}
                  >
                    <NavLink to={to} end>{label}</NavLink>
                  </motion.span>
                </span>
              ))}
            </nav>
            <motion.div
              className="wrap menu-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              {LINKS.map((l) => (
                <a key={l.label} href={l.href} target={l.ext ? '_blank' : undefined} rel={l.ext ? 'noopener' : undefined} download={l.download || undefined}>{l.label}</a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
