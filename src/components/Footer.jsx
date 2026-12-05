import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { EMAIL, LINKS } from '../data'
import { EASE, scrollToTarget, useLocalTime } from '../hooks'
import { NAV } from './Header'
import { Arrow } from './Motion'

/**
 * Minimal footer with a pill form: a visitor leaves their email and the
 * site opens a short "let's talk" message to me in their mail app.
 */
export default function Footer() {
  const time = useLocalTime()
  const [mail, setMail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setDone(true)
    const body = `Hi Gowrishankar,\n\nI'd like to talk. You can reach me at ${mail}.`
    setTimeout(() => {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Let's talk")}&body=${encodeURIComponent(body)}`
    }, 600)
    setTimeout(() => { setDone(false); setMail('') }, 3200)
  }

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="ft-top">
          <div>
            <p className="ft-title">Have a project in mind?</p>
            <p className="ft-sub">Leave your email and I'll get back to you within a day.</p>
          </div>

          <form className="ft-pill" onSubmit={submit}>
            <label className="sr" htmlFor="ft-email">Your email</label>
            <input
              id="ft-email"
              type="email"
              required
              placeholder="you@company.com"
              autoComplete="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
            />
            <button type="submit" disabled={done} aria-label="Send">
              <span className="ft-swap">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={done ? 'd' : 'w'}
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-110%' }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    {done ? 'Opening mail' : 'Get in touch'}
                  </motion.span>
                </AnimatePresence>
              </span>
              <Arrow />
            </button>
          </form>
        </div>

        <div className="ft-bottom">
          <nav className="ft-links" aria-label="Footer">
            {NAV.map(([to, label]) => <Link key={to} className="ulink" to={to}>{label}</Link>)}
            {LINKS.slice(1).map((l) => (
              <a key={l.label} className="ulink" href={l.href} target={l.ext ? '_blank' : undefined} rel={l.ext ? 'noopener' : undefined} download={l.download || undefined}>{l.label}</a>
            ))}
          </nav>
          <div className="ft-meta">
            <span>© 2026 Gowrishankar S</span>
            <span>Coimbatore · {time} IST</span>
            <button type="button" className="back-top" onClick={() => scrollToTarget(0, { duration: 1.8 })}>
              Top <Arrow dir="n" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
