import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { EASE, EASE_IO, scrollToTarget, useLockScroll } from '../hooks'
import { CERTS, CERT_GROUPS } from '../data'
import { Arrow, FadeUp, Page, Scramble, Words } from '../components/Motion'

const GROUP_LABEL = Object.fromEntries(CERT_GROUPS)
const SPECS = CERTS.filter((c) => c.spec)
const COURSES = [...CERTS.filter((c) => !c.spec)].sort((a, b) => b.sort.localeCompare(a.sort))
const COUNTS = Object.fromEntries(CERT_GROUPS.map(([k]) => [k, k === 'all' ? COURSES.length : COURSES.filter((c) => c.group === k).length]))
const ISSUERS = new Set(CERTS.map((c) => c.issuer)).size
const YEARS = (() => {
  const ys = CERTS.map((c) => +c.sort.slice(0, 4))
  return `${Math.min(...ys)}–${String(Math.max(...ys)).slice(2)}`
})()

/** A certificate shown as a sheet of paper on a darker mat. */
function Sheet({ c, big = false }) {
  return (
    <span className={`ct-sheet ${big ? 'is-big' : ''}`}>
      <img src={c.thumb} alt="" loading="lazy" decoding="async" width="720" height="557" />
    </span>
  )
}

function SpecCard({ c, i, onOpen }) {
  return (
    <motion.li
      className="cs-spec"
      initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
    >
      <button type="button" className="cs-spec-btn" onClick={() => onOpen(c.id)} aria-label={`View certificate: ${c.title}`}>
        <span className="cs-spec-top">
          <span className="cs-badge">Specialization</span>
          <span className="cs-count">{c.spec} courses</span>
        </span>
        <Sheet c={c} big />
        <span className="cs-spec-title">{c.title}</span>
        <span className="cs-meta">{c.issuer} · {c.date}</span>
        <span className="cs-spec-note">{c.note}</span>
        <span className="cs-view">View certificate <Arrow /></span>
      </button>
    </motion.li>
  )
}

function CourseCard({ c, i, onOpen }) {
  return (
    <motion.li
      layout
      className="cs-card"
      initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE, delay: Math.min(i, 8) * 0.05 } }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ layout: { duration: 0.6, ease: EASE } }}
    >
      <button type="button" className="cs-card-btn" onClick={() => onOpen(c.id)} aria-label={`View certificate: ${c.title}`}>
        <Sheet c={c} />
        <span className="cs-meta">
          <span>{GROUP_LABEL[c.group]}</span>
          <span>{c.date}</span>
        </span>
        <span className="cs-title">{c.title}</span>
        <span className="cs-issuer">{c.issuer}{c.via ? ` · ${c.via}` : ''}</span>
      </button>
    </motion.li>
  )
}

/** Full-screen viewer: arrow keys or buttons step through the list, Esc closes. */
function Viewer({ list, id, onClose, onMove }) {
  const index = list.findIndex((c) => c.id === id)
  const c = list[index]
  const dir = useRef(1)
  useLockScroll(true)
  const closeRef = useRef(null)

  const step = useCallback((d) => {
    dir.current = d
    onMove(list[(index + d + list.length) % list.length].id)
  }, [index, list, onMove])

  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus({ preventScroll: true })
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', key)
    return () => { window.removeEventListener('keydown', key); prev?.focus?.({ preventScroll: true }) }
  }, [onClose, step])

  if (!c) return null
  return (
    <motion.div
      className="cv"
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      initial={{ clipPath: 'inset(50% 0% 50% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(50% 0% 50% 0%)', transition: { duration: 0.45, ease: EASE_IO } }}
      transition={{ duration: 0.6, ease: EASE_IO }}
      data-lenis-prevent
    >
      <div className="cv-bar">
        <span className="cv-count">{String(index + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}</span>
        <button ref={closeRef} type="button" className="cv-close" onClick={onClose}>Close <span aria-hidden="true">✕</span></button>
      </div>

      <div className="cv-body">
        <div className="cv-stage">
          <AnimatePresence mode="popLayout" initial={false} custom={dir.current}>
            <motion.img
              key={c.id}
              src={c.full}
              alt={`Certificate: ${c.title}, ${c.issuer}`}
              className="cv-img"
              custom={dir.current}
              variants={{
                in: (d) => ({ opacity: 0, x: d * 60, filter: 'blur(10px)' }),
                show: { opacity: 1, x: 0, filter: 'blur(0px)' },
                out: (d) => ({ opacity: 0, x: d * -60, filter: 'blur(10px)' }),
              }}
              initial="in"
              animate="show"
              exit="out"
              transition={{ duration: 0.5, ease: EASE }}
            />
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.aside
            key={c.id}
            className="cv-info"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE, delay: 0.1 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <p className="cv-group">{c.spec ? `Specialization · ${c.spec} courses` : GROUP_LABEL[c.group]}</p>
            <h2 className="cv-title">{c.title}</h2>
            <dl className="cv-dl">
              <div><dt>Issued by</dt><dd>{c.issuer}</dd></div>
              {c.via && <div><dt>{c.group === 'workshop' ? 'With' : 'Through'}</dt><dd>{c.via}</dd></div>}
              <div><dt>Date</dt><dd>{c.date}</dd></div>
            </dl>
            {c.note && <p className="cv-note">{c.note}</p>}
            <div className="cv-actions">
              {c.verify && <a className="btn btn-coral" href={c.verify} target="_blank" rel="noopener">Verify <Arrow dir="ne" /></a>}
              <a className="btn cv-open" href={c.full} target="_blank" rel="noopener">Open full size <Arrow dir="ne" /></a>
            </div>
          </motion.aside>
        </AnimatePresence>
      </div>

      <div className="cv-nav">
        <button type="button" onClick={() => step(-1)} aria-label="Previous certificate"><Arrow dir="w" /> Previous</button>
        <button type="button" onClick={() => step(1)} aria-label="Next certificate">Next <Arrow /></button>
      </div>
    </motion.div>
  )
}

export default function Certificates() {
  const [group, setGroup] = useState('all')
  const [open, setOpen] = useState(null)
  const items = useMemo(() => (group === 'all' ? COURSES : COURSES.filter((c) => c.group === group)), [group])
  // The viewer steps through what is on screen: the specializations, then the filtered courses.
  const viewList = useMemo(() => [...SPECS, ...items], [items])

  const pick = (k) => {
    setGroup(k)
    const bar = document.querySelector('.cs-toolbar')
    if (bar && bar.getBoundingClientRect().top < 0) scrollToTarget(bar, { offset: -100 })
  }

  const stats = [
    [CERTS.length, 'certificates'],
    [SPECS.length, 'specializations'],
    [ISSUERS, 'issuers'],
    [YEARS, 'years'],
  ]

  return (
    <Page title="Certificates">
      <section className="wrap page-head cs-head">
        <Scramble className="eyebrow" text={`Certificates · ${CERTS.length}`} delay={0.7} />
        <Words as="h1" inView={false} delay={0.95} className="display" text="The courses behind the work, and the paper to prove it." />
        <motion.dl
          className="cs-stats"
          initial="hide"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.25 } } }}
        >
          {stats.map(([n, l]) => (
            <motion.div key={l} variants={{ hide: { opacity: 0, y: 18, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } } }}>
              <dt>{l}</dt><dd>{n}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </section>

      <section className="wrap cs-specs-wrap">
        <div className="section-head">
          <Words text="Specializations" className="h2" />
          <FadeUp as="p" className="muted small" y={10}>Multi-course programmes, each with its own final certificate</FadeUp>
        </div>
        <ul className="cs-specs">
          {SPECS.map((c, i) => <SpecCard key={c.id} c={c} i={i} onOpen={setOpen} />)}
        </ul>
      </section>

      <section className="wrap section cs-all">
        <div className="section-head">
          <Words text="Every course" className="h2" />
        </div>
        <div className="toolbar cs-toolbar">
          <LayoutGroup id="cert-filters">
            <div className="filters" role="group" aria-label="Filter by area" data-lenis-prevent>
              {CERT_GROUPS.map(([k, label]) => (
                <button key={k} type="button" aria-pressed={group === k} onClick={() => pick(k)}>
                  {label}<sup>{COUNTS[k]}</sup>
                  {group === k && <motion.span layoutId="cert-filter-line" className="filter-line" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                </button>
              ))}
            </div>
          </LayoutGroup>
          <p className="toolbar-count" aria-live="polite">{items.length} {items.length === 1 ? 'course' : 'courses'}</p>
        </div>
        <motion.ul className="cs-grid" layout>
          <AnimatePresence mode="popLayout">
            {items.map((c, i) => <CourseCard key={c.id} c={c} i={i} onOpen={setOpen} />)}
          </AnimatePresence>
        </motion.ul>
      </section>

      {/* Rendered on the body so the page's own transform cannot offset the fixed overlay. */}
      {createPortal(
        <AnimatePresence>
          {open && <Viewer list={viewList} id={open} onClose={() => setOpen(null)} onMove={setOpen} />}
        </AnimatePresence>,
        document.body,
      )}
    </Page>
  )
}
