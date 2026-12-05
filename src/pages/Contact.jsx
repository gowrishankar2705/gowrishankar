import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE, EASE_IO, useCopy, useLocalTime } from '../hooks'
import { EMAIL, LINKS, img } from '../data'
import { Arrow, FadeUp, Page, Words } from '../components/Motion'
import PageExpand from '../components/PageExpand'

const TOPICS = ['A full-time role', 'A freelance build', 'A collaboration', 'Something else']
const MAX = 800

// Plain line icons for the links: a profile card, code brackets and a page.
const svg = (d) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const ICONS = {
  LinkedIn: svg(<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M15 10h3M15 13h3" /></>),
  GitHub: svg(<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />),
  'Résumé': svg(<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 15h6M9 18h4" /></>),
}
/** Text whose letters roll upward, one after another, on hover. */
function Roll({ text, className = '' }) {
  return (
    <span className={`roll ${className}`}>
      <span className="sr">{text}</span>
      {[...text].map((c, i) => (
        <span className="roll-c" key={i} aria-hidden="true" style={{ '--i': i }}>
          <span>{c === ' ' ? ' ' : c}</span>
          <span>{c === ' ' ? ' ' : c}</span>
        </span>
      ))}
    </span>
  )
}

/** A small analogue clock on Coimbatore time. */
function Clock() {
  const [t, setT] = useState(() => new Date())
  useEffect(() => {
    const i = setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(i)
  }, [])
  // Seconds since midnight-ish in IST (UTC+5:30, no daylight saving). The count only
  // grows, so the hands always turn forward instead of spinning back at 12.
  const sec = Math.floor(t.getTime() / 1000) + 330 * 60
  const hand = (deg) => ({ transform: `rotate(${deg}deg)` })
  return (
    <svg className="clock" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" />
      <line style={hand(sec / 120)} x1="20" y1="20" x2="20" y2="11" />
      <line style={hand(sec / 10)} x1="20" y1="20" x2="20" y2="7" />
      <line className="clock-s" style={hand(sec * 6)} x1="20" y1="23" x2="20" y2="5" />
      <circle className="clock-dot" cx="20" cy="20" r="1.6" />
    </svg>
  )
}

/** Input with a label that settles above it and an underline that draws on focus. */
function Field({ label, value, onChange, multiline, ...rest }) {
  const [focus, setFocus] = useState(false)
  const up = focus || value.length > 0
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <label className={`field ${multiline ? 'field-area' : ''}`}>
      <motion.span
        className="field-label"
        animate={{ y: up ? -26 : 0, scale: up ? 0.8 : 1, color: focus ? 'var(--accent-ink)' : 'var(--ink-3)' }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {label}
      </motion.span>
      <Tag value={value} onChange={onChange} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} {...rest} />
      <motion.span className="field-line" initial={false} animate={{ scaleX: focus ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE }} />
    </label>
  )
}

export default function Contact() {
  const [copied, copy] = useCopy()
  const time = useLocalTime()
  const [topic, setTopic] = useState(TOPICS[0])
  const [form, setForm] = useState({ name: '', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value.slice(0, k === 'message' ? MAX : 120) }))

  // No backend: the form writes the email for you and opens your mail app.
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    const subject = `${topic} — from ${form.name || 'your portfolio'}`
    setTimeout(() => {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(form.message)}`
    }, 650)
    setTimeout(() => setSent(false), 3200)
  }

  const [user, domain] = EMAIL.split('@')

  return (
    <Page title="Contact">
      <section className="wrap page-head ct-head">
        <motion.p className="eyebrow ct-time" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, transition: { delay: 1.1, duration: 0.7, ease: EASE } }}>
          <Clock /> {time} in Coimbatore
        </motion.p>
        <Words as="h1" inView={false} delay={0.95} className="display" text="Tell me what you're working on." />
      </section>

      <section className="wrap contact">
        <div className="contact-side">
          <div>
            <FadeUp as="p" className="label" delay={1.1} y={10}>Email</FadeUp>
            <a className="ct-mail" href={`mailto:${EMAIL}`}>
              {[user, '@', domain].map((part, i) => (
                <span className="mask" key={i}>
                  <motion.span
                    className="mask-in"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.9, ease: EASE, delay: 1.15 + i * 0.08 }}
                  >
                    <Roll text={part} />
                  </motion.span>
                </span>
              ))}
            </a>
            <FadeUp delay={1.35} y={10}>
              <button type="button" className="chip-btn" onClick={() => copy(EMAIL)} aria-label="Copy email address">
                <span className="chip-swap">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={copied ? 'y' : 'n'}
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '-110%' }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      {copied ? 'Copied' : 'Copy address'}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.path key="tick" d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} />
                    ) : (
                      <motion.g key="copy" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.25 }}>
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15V6a2 2 0 0 1 2-2h8" />
                      </motion.g>
                    )}
                  </AnimatePresence>
                </svg>
              </button>
            </FadeUp>
          </div>

          <div>
            <FadeUp as="p" className="label" delay={1.3} y={10}>Elsewhere</FadeUp>
            <motion.ul
              className="links"
              initial="hide"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.35 } } }}
            >
              {LINKS.slice(1).map((l) => (
                <motion.li key={l.label} variants={{ hide: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } } }}>
                  <a href={l.href} target={l.ext ? '_blank' : undefined} rel={l.ext ? 'noopener' : undefined} download={l.download || undefined}>
                    <span className="lk-icon">{ICONS[l.label]}</span>
                    <span className="lk-text">
                      <span className="lk-label">{l.label}</span>
                      <span className="lk-value">{l.value}</span>
                    </span>
                    <span className="lk-arrow"><Arrow dir={l.download ? 's' : 'ne'} size="18" /></span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>

        <motion.form
          className="form"
          onSubmit={submit}
          initial={{ clipPath: 'inset(100% 0% 0% 0% round 8px)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 8px)' }}
          transition={{ duration: 1.1, ease: EASE_IO, delay: 1.0 }}
        >
          <motion.div
            className="form-inner"
            initial="hide"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 1.5 } } }}
          >
            <motion.fieldset variants={ITEM}>
              <legend className="label">I'm reaching out about</legend>
              <div className="topics">
                {TOPICS.map((t) => (
                  <button type="button" key={t} aria-pressed={topic === t} onClick={() => setTopic(t)}>
                    {topic === t && <motion.span layoutId="topic-bg" className="topic-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                    <span className="topic-t">{t}</span>
                  </button>
                ))}
              </div>
            </motion.fieldset>
            <motion.div variants={ITEM}>
              <Field label="Your name" value={form.name} onChange={set('name')} autoComplete="name" required />
            </motion.div>
            <motion.div variants={ITEM}>
              <Field label="Message" value={form.message} onChange={set('message')} multiline rows="5" required />
              <p className="count small" aria-live="polite">
                <motion.span key={form.message.length > MAX * 0.9 ? 'warn' : 'ok'} animate={{ color: form.message.length > MAX * 0.9 ? 'var(--accent-ink)' : 'var(--ink-3)' }}>
                  {form.message.length} / {MAX}
                </motion.span>
              </p>
            </motion.div>
            <motion.div className="form-foot" variants={ITEM}>
                <button type="submit" className="btn btn-dark send" disabled={sent}>
                  <span className="chip-swap">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={sent ? 's' : 'w'} initial={{ y: '110%' }} animate={{ y: '0%' }} exit={{ y: '-110%' }} transition={{ duration: 0.45, ease: EASE }}>
                        {sent ? 'Opening your mail app' : 'Write the email'}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <motion.span
                    className="send-arrow"
                    animate={sent ? { x: [0, 36, -36, 0], opacity: [1, 0, 0, 1] } : { x: 0, opacity: 1 }}
                    transition={{ duration: 0.9, times: [0, 0.4, 0.41, 1], ease: EASE }}
                  >
                    <Arrow />
                  </motion.span>
                </button>
              <p className="muted small">Opens your mail app with the message filled in.</p>
            </motion.div>
          </motion.div>
        </motion.form>
      </section>

      <PageExpand
        src={img('assistant')}
        alt="A studio microphone"
        title="Let's build something that runs"
        kicker="Coimbatore, India · replies within a day"
        line={EMAIL}
      />

      <AnimatePresence>
        {copied && (
          <motion.div className="toast" role="status" initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} transition={{ type: 'spring', stiffness: 420, damping: 30 }}>
            Email address copied
          </motion.div>
        )}
      </AnimatePresence>
      <div className="spacer" />
    </Page>
  )
}

const ITEM = { hide: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }
