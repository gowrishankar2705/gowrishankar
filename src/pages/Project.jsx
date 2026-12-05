import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { EASE } from '../hooks'
import { CAT_LABEL, PROJECTS } from '../data'
import { Arrow, FadeUp, Page, Words } from '../components/Motion'
import NotFound from './NotFound'
import PageExpand from '../components/PageExpand'

export default function Project() {
  const { slug } = useParams()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  if (index < 0) return <NotFound />
  const p = PROJECTS[index]
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  const meta = [
    ['Category', CAT_LABEL[p.cat]],
    ['Type', p.area],
    ['Project', `${p.num} of ${PROJECTS.length}`],
  ].filter(([k, v]) => !(k === 'Type' && v.toLowerCase() === CAT_LABEL[p.cat].toLowerCase()))

  return (
    <Page title={p.title} label={p.title}>
      <section className="wrap case-head">
        <FadeUp y={10}>
          <Link to="/work" className="back ulink"><Arrow dir="w" /> All work</Link>
        </FadeUp>
        <Words as="h1" inView={false} delay={0.9} className="display case-title" text={p.title} />
        <motion.dl
          className="case-meta"
          initial="hide"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 1.2 } } }}
        >
          {meta.map(([k, v]) => (
            <motion.div key={k} variants={{ hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
              <dt>{k}</dt><dd>{v}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </section>

      <PageExpand
        src={p.image}
        alt=""
        title={p.title}
        kicker={`Project ${p.num} of ${PROJECTS.length}`}
        line={p.area}
      />

      <section className="wrap case-body">
        <FadeUp as="p" className="label">Overview</FadeUp>
        <div>
          <Words as="p" className="lead" text={p.desc} stagger={0.012} />
          <FadeUp className="case-stack">
            <p className="label">Built with</p>
            <ul className="tags">
              {p.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </FadeUp>
        </div>
      </section>

      <Link to={`/work/${next.slug}`} className="next">
        <div className="wrap next-inner">
          <span className="eyebrow">Next project</span>
          <span className="next-title">{next.title}</span>
          <span className="next-arrow"><Arrow size="40" /></span>
        </div>
        <div className="next-img"><img src={next.image} alt="" loading="lazy" /></div>
      </Link>
    </Page>
  )
}
