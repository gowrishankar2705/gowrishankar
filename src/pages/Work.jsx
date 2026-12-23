import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { EASE, scrollToTarget } from '../hooks'
import { FILTERS, PROJECTS, img } from '../data'
import { Page, Picture, Scramble, Words } from '../components/Motion'
import PageExpand from '../components/PageExpand'

const COUNTS = Object.fromEntries(FILTERS.map(([k]) => [k, k === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.cat === k).length]))

function Card({ p, i, base }) {
  // Above-the-fold cards wait for the page wipe; the rest stagger by column as they scroll in.
  const d = i < 6 ? base + i * 0.07 : (i % 3) * 0.07
  return (
    <motion.li
      layout
      className="tile"
      initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE, delay: d } }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ layout: { duration: 0.7, ease: EASE } }}
    >
      <Link to={`/work/${p.slug}`} className="tile-link">
        <div className="tile-media">
          <Picture src={p.image} alt="" ratio="4 / 3" parallax={0.06} delay={d} />
        </div>
        <div className="tile-meta">
          <h3 className="tile-title">{p.title}</h3>
          <span className="tile-num">{p.num}</span>
        </div>
        <p className="tile-sub">{p.area}</p>
      </Link>
    </motion.li>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('all')
  // Cards on first load wait for the page wipe; later filter changes respond at once.
  const first = useRef('all')
  const items = useMemo(() => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cat === filter)), [filter])

  const pick = (k) => {
    first.current = null
    setFilter(k)
    // Bring the grid back into view if the visitor filtered from further down.
    const bar = document.querySelector('.toolbar')
    if (bar && bar.getBoundingClientRect().top < 0) scrollToTarget(bar, { offset: -100 })
  }

  return (
    <Page title="Work">
      <section className="wrap page-head">
        <Scramble className="eyebrow" text={`Work · ${PROJECTS.length} projects`} delay={0.7} />
        <Words as="h1" inView={false} delay={0.95} className="display" text="Things I've built, tested and shipped." />
      </section>

      <PageExpand
        src={img('inspection')}
        alt="An automated inspection line in a factory"
        title="Built for the line, the field and the device"
        kicker={`Work · ${PROJECTS.length} projects`}
        line="Computer vision, edge AI, multimodal apps and IoT, each one tested where it has to run."
      />

      <section className="wrap">
        <div className="toolbar">
          <LayoutGroup id="filters">
            <div className="filters" role="group" aria-label="Filter by category" data-lenis-prevent>
              {FILTERS.map(([k, label]) => (
                <button key={k} type="button" aria-pressed={filter === k} onClick={() => pick(k)}>
                  {label}<sup>{COUNTS[k]}</sup>
                  {filter === k && <motion.span layoutId="filter-line" className="filter-line" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                </button>
              ))}
            </div>
          </LayoutGroup>
          <p className="toolbar-count" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={items.length}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                {items.length} {items.length === 1 ? 'project' : 'projects'}
              </motion.span>
            </AnimatePresence>
          </p>
        </div>

        <motion.ul className="wgrid" layout>
          <AnimatePresence mode="popLayout">
            {items.map((p, i) => <Card key={p.slug} p={p} i={i} base={filter === first.current ? 1.15 : 0.1} />)}
          </AnimatePresence>
        </motion.ul>
      </section>
      <div className="spacer" />
    </Page>
  )
}
