import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { EASE, useFinePointer } from '../hooks'
import { FOCUS, RESUME, SKILLS, img } from '../data'
import { Arrow, FadeUp, Page, Scramble, Words } from '../components/Motion'
import PageExpand from '../components/PageExpand'

const FACTS = [
  ['Based in', 'Coimbatore, India'],
  ['Currently', 'Engineer at Forge Innovation and Ventures'],
  ['Focus', 'Computer vision and edge AI'],
  ['Open to', 'Computer vision and ML roles'],
]

const PRINCIPLES = [
  ['Start where the problem is', 'I go to the line, the field or the room first. The data collected there decides most of what comes after.'],
  ['Build for the device', "A model that only runs on a big GPU isn't finished. I size it for the board it ships on and test it at real speed."],
  ['Stay after launch', 'I watch models after release, retrain when the inputs change, and version every step with Docker and CI/CD.'],
]

const FOCUS_IMG = ['maintenance', 'inspection', 'assistant', 'navigation', 'swiftsports', 'energy']

const BIO =
  "I'm Gowrishankar, an AI and machine learning engineer from Coimbatore. Most of my work is computer vision and deep learning, and my models run on manufacturing lines, on edge devices and inside multimodal apps."

/** Paragraph whose words darken one by one as it scrolls through the screen. */
function ScrollText({ text, className }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
        ))}
      </span>
    </p>
  )
}
function Word({ progress, range, children }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const filter = useTransform(progress, range, ['blur(5px)', 'blur(0px)'])
  return <><motion.span style={{ opacity, filter, display: 'inline-block' }}>{children}</motion.span>{' '}</>
}

/** Areas of work: a list on the left drives a sticky panel on the right. */
function Focus() {
  const fine = useFinePointer()
  const [active, setActive] = useState(0)
  const f = FOCUS[active]
  return (
    <div className="ab-focus">
      <ol className="ab-focus-list">
        {FOCUS.map((item, i) => {
          const on = i === active
          return (
            <FadeUp as="li" key={item.title} delay={i * 0.05} y={24}>
              <button
                type="button"
                className={`ab-focus-row ${on ? 'on' : ''}`}
                aria-pressed={on}
                onPointerEnter={() => fine && setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="ab-focus-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="ab-focus-t">{item.title}</span>
                {on && <motion.span layoutId="focus-bar" className="ab-focus-bar" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              </button>
              {/* On small screens the detail opens under its row. */}
              <AnimatePresence initial={false}>
                {!fine && on && (
                  <motion.div className="ab-focus-inline" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                    <p>{item.desc}</p>
                    <ul>{item.pts.map((t) => <li key={t}>{t}</li>)}</ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </FadeUp>
          )
        })}
      </ol>

      {fine && (
        <div className="ab-focus-panel">
          <div className="ab-focus-media">
            <AnimatePresence initial={false}>
              <motion.img
                key={active}
                src={img(FOCUS_IMG[active])}
                alt=""
                initial={{ clipPath: 'inset(0% 50% 0% 50%)', scale: 1.15 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.35 } }}
                transition={{ duration: 0.8, ease: EASE }}
              />
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className="ab-focus-copy"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <p className="ab-focus-desc">{f.desc}</p>
              <ul>{f.pts.map((t) => <li key={t}>{t}</li>)}</ul>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}

function Tools() {
  return (
    <div className="tl-grid">
      {SKILLS.map((g, i) => (
        <motion.article
          className="tl-card"
          key={g.name}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.9, ease: EASE, delay: (i % 2) * 0.12 }}
        >
          <header className="tl-head">
            <span className="tl-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="tl-count">{g.items.length} tools</span>
          </header>
          <h3 className="tl-title">{g.name}</h3>
          <motion.ul
            className="tl-list"
            initial="hide"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            variants={{ show: { transition: { staggerChildren: 0.03, delayChildren: 0.25 + (i % 2) * 0.12 } } }}
          >
            {g.items.map((s) => (
              <motion.li key={s} variants={{ hide: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } } }}>
                <span>{s}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.article>
      ))}
    </div>
  )
}
export default function About() {
  return (
    <Page title="About">
      <section className="wrap page-head ab-head">
        <Scramble className="eyebrow" text="About" delay={0.7} />
        <Words as="h1" inView={false} delay={0.95} className="display" text="Engineer first. I like problems you can point a camera at." />
        <motion.dl
          className="ab-facts"
          initial="hide"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 1.35 } } }}
        >
          {FACTS.map(([k, v]) => (
            <motion.div key={k} variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}>
              <dt>{k}</dt><dd>{v}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </section>

      <PageExpand
        src={img('maintenance')}
        alt="Industrial machinery in a plant"
        title="Engineer first"
        kicker="Gowrishankar S · Coimbatore, India"
        line="Computer vision and deep learning that runs on factory lines, edge devices and multimodal apps."
      />

      <section className="wrap section ab-bio">
        <FadeUp as="p" className="label">Who I am</FadeUp>
        <div className="ab-bio-text">
          <ScrollText className="ab-bio-lead" text={BIO} />
          <div className="ab-bio-more">
            <FadeUp as="p">
              I don't stop at training. I build the whole pipeline: collecting and labelling data, training, squeezing
              the model onto the hardware it has to live on, and keeping an eye on it after release.
            </FadeUp>
            <FadeUp as="p" delay={0.08}>
              At Forge Innovation and Ventures I also mentor student founders and help early-stage teams turn ideas into products.
            </FadeUp>
            <FadeUp delay={0.16} className="ab-bio-cta">
              <a className="btn btn-coral" href={RESUME} download>Download résumé <Arrow dir="s" /></a>
              <Link to="/experience" className="btn btn-coral">See my experience <Arrow /></Link>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="wrap ab-principles">
        <div className="section-head"><Words text="How I work" className="h2" /></div>
        <div className="ab-principles-grid">
          {PRINCIPLES.map(([t, d], i) => (
            <div className="ab-principle" key={t}>
              <motion.span
                className="ab-principle-line"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: EASE, delay: i * 0.12 }}
              />
              <FadeUp delay={0.15 + i * 0.12}>
                <span className="ab-principle-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </FadeUp>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap section band-top">
        <div className="section-head"><Words text="What I work on" className="h2" /></div>
        <Focus />
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="section-head">
            <Words text="Tools I use" className="h2" />
            <FadeUp as="p" className="tl-total" y={12}>{SKILLS.reduce((n, g) => n + g.items.length, 0)} tools across {SKILLS.length} areas</FadeUp>
          </div>
          <Tools />
        </div>
      </section>
    </Page>
  )
}
