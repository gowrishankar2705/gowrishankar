import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useMedia } from '../hooks'

/**
 * Scroll band under the page heading on every page except home.
 * While the band is pinned, a tilted photo card lies back flat and grows,
 * a large title slides across it, and the caption comes up at the end.
 * Driven by the scroll position only; nothing follows the mouse.
 */
export default function PageExpand({ src, alt = '', title, kicker, line }) {
  const ref = useRef(null)
  const narrow = useMedia('(max-width: 700px)')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })

  const rotateX = useTransform(p, [0, 0.6], [narrow ? 18 : 24, 0])
  const scale = useTransform(p, [0, 0.6], [narrow ? 0.86 : 0.72, 1])
  const y = useTransform(p, [0, 0.6], ['6%', '0%'])
  const radius = useTransform(p, [0, 0.6], [22, 8])
  const imgScale = useTransform(p, [0, 1], [1.25, 1.02])
  const titleX = useTransform(p, [0, 1], narrow ? ['12%', '-62%'] : ['18%', '-38%'])
  const capOpacity = useTransform(p, [0.62, 0.85], [0, 1])
  const capY = useTransform(p, [0.62, 0.85], [24, 0])
  const shade = useTransform(p, [0.55, 0.85], [0, 0.55])
  const meter = useTransform(p, [0, 1], [0, 1])

  return (
    <section ref={ref} className="band-x" aria-label={title}>
      <div className="band-x-stage">
        <div className="band-x-persp">
          <motion.div className="band-x-card" style={{ rotateX, scale, y, borderRadius: radius }}>
            <motion.img src={src} alt={alt} style={{ scale: imgScale }} loading="lazy" decoding="async" />
            <motion.span className="band-x-shade" style={{ opacity: shade }} />
            <motion.div className="band-x-cap" style={{ opacity: capOpacity, y: capY }}>
              {kicker && <p className="band-x-kicker">{kicker}</p>}
              {line && <p className="band-x-line">{line}</p>}
            </motion.div>
          </motion.div>
        </div>
        <motion.p className="band-x-title" aria-hidden="true" style={{ x: titleX }}>{title}</motion.p>
        <div className="band-x-meter" aria-hidden="true"><motion.span style={{ scaleX: meter }} /></div>
      </div>
    </section>
  )
}
