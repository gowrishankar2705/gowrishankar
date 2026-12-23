import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { EASE, EASE_IO } from '../hooks'
import { FOCUS, PORTRAIT, PROJECTS, ROLES, img } from '../data'
import { Arrow, FadeUp, Page, Picture, Words } from '../components/Motion'
import ProjectTile from '../components/ProjectTile'
import GridMotion from '../components/GridMotion'

const FEATURED = PROJECTS.filter((p) => p.featured)

// Every project photo, shuffled so neighbouring tiles differ.
const TILES = [...PROJECTS]
  .sort((a, b) => (a.slug.length * 7) % 5 - (b.slug.length * 7) % 5)
  .map((p) => ({ src: p.image, alt: '' }))

function Intro() {
  return (
    <>
      <section className="hero">
        <GridMotion
          className="hero-grid"
          items={TILES}
          rows={4}
          aspectRatio={1.33}
          gap={14}
          radius={6}
          angle={-10}
          speed={22}
          direction="alternate"
          parallax={0}
          spotlight={0}
          dim={0}
          fade={0.3}
          theme="light"
          tileColor="#E6E1D6"
        />
        <div className="wrap hero-inner">
          <motion.div
            className="hero-card"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.1, ease: EASE_IO, delay: 0.8 }}
          >
            <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 1.3 } }}>
              AI &amp; machine learning engineer — Coimbatore, India
            </motion.p>
            <Words
              as="h1"
              inView={false}
              delay={1.1}
              stagger={0.035}
              className="display hero-title"
              text="I build computer vision for factory lines, farm fields and boards the size of a credit card."
            />
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { delay: 1.7, duration: 0.8, ease: EASE } }}>
              <Link to="/work" className="btn btn-coral">
                See the work <Arrow />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="wrap intro">
        <div className="intro-text">
          <Words as="p" className="lead" text="Engineer at Forge Innovation and Ventures. I take models from the first dataset to the device they run on, and I'm open to computer vision and ML roles." />
          <FadeUp className="intro-foot">
            <Link to="/about" className="ulink">More about me</Link>
          </FadeUp>
        </div>
        <motion.figure
          className="intro-photo"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.3, ease: EASE_IO }}
        >
          <img src={PORTRAIT} alt="Gowrishankar S standing outdoors" loading="lazy" />
          <figcaption>
            <span className="dot" /> Available for new work
          </figcaption>
        </motion.figure>
      </section>
    </>
  )
}
function Selected() {
  return (
    <section className="wrap section">
      <div className="section-head">
        <Words text="Selected work" className="h2" />
        <FadeUp y={12}>
          <Link to="/work" className="ulink">All {PROJECTS.length} projects</Link>
        </FadeUp>
      </div>
      <div className="featured">
        {FEATURED.map((p, i) => (
          <ProjectTile key={p.slug} p={p} ratio="4 / 5" delay={i * 0.08} />
        ))}
      </div>
    </section>
  )
}

function WhatIDo() {
  return (
    <section className="section band">
      <div className="wrap">
        <div className="section-head">
          <Words text="What I work on" className="h2" />
        </div>
        <div className="focus-grid">
          {FOCUS.map((f, i) => (
            <FadeUp key={f.title} className="focus-item" delay={(i % 3) * 0.08}>
              <span className="focus-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <section className="wrap section story">
      <div className="story-pic">
        <Picture src={img('anomaly')} alt="" ratio="3 / 4" />
      </div>
      <div className="story-text">
        <Words as="p" className="lead" text="Most of my work starts on a factory floor or a field, not in a notebook. A model only counts once it runs on the hardware, in the light, at the speed the job needs." />
        <FadeUp className="story-roles">
          {ROLES.map((r) => (
            <Link key={r.title} to="/experience" className="row-link">
              <span>{r.title}</span>
              <span className="muted">{r.co}</span>
              <span className="muted">{r.when}</span>
            </Link>
          ))}
        </FadeUp>
        <FadeUp>
          <Link to="/about" className="ulink">More about me</Link>
        </FadeUp>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <Page label="Gowrishankar S" variant="classic">
      <Intro />
      <Selected />
      <WhatIDo />
      <Story />
    </Page>
  )
}
