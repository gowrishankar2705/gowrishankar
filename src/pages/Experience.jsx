import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { EASE } from '../hooks'
import { RESUME, ROLES } from '../data'
import { Arrow, FadeUp, Page, Scramble, Words } from '../components/Motion'
import PageExpand from '../components/PageExpand'
import { img } from '../data'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.7'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <Page title="Experience">
      <section className="wrap page-head">
        <Scramble className="eyebrow" text="Experience" delay={0.7} />
        <Words as="h1" inView={false} delay={0.95} className="display" text="Since July 2025 at Forge, building AI products end to end." />
      </section>

      <PageExpand
        src={img('fencing')}
        alt="A worker walking past machines on a factory floor"
        title="From the first dataset to the factory floor"
        kicker="Forge Innovation and Ventures · since July 2025"
        line="Computer vision, edge AI and multimodal products, built and shipped end to end."
      />

      <section className="wrap section exp" ref={ref}>
        <div className="exp-rail" aria-hidden="true"><motion.span style={{ scaleY: progress }} /></div>
        {ROLES.map((r, i) => (
          <article className="role" key={r.title}>
            <FadeUp className="role-side">
              <p className="role-when">{r.when}</p>
              <p className="muted">{r.where}</p>
              {i === 0 && <p className="pill"><span className="dot" /> Current role</p>}
            </FadeUp>
            <div className="role-main">
              <Words as="h2" className="h2" text={r.title} />
              <FadeUp as="p" className="role-co">{r.co}</FadeUp>
              <ul className="role-list">
                {r.pts.map((t, k) => (
                  <motion.li
                    key={t}
                    initial={{ opacity: 0, x: -18, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, margin: '0px 0px -6% 0px' }}
                    transition={{ duration: 0.7, ease: EASE, delay: k * 0.04 }}
                  >
                    {t}
                  </motion.li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <FadeUp className="exp-cta">
          <a className="btn btn-coral" href={RESUME} download>Download full résumé <Arrow dir="s" /></a>
        </FadeUp>
      </section>
    </Page>
  )
}
