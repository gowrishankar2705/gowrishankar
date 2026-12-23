import { Fragment, createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import { EASE, EASE_IO, useTitle } from '../hooks'
import Footer from './Footer'

/**
 * Two motion styles share these components:
 *  - "classic" is the home page: a panel wipe, words sliding out of masks,
 *    images unmasking upward.
 *  - "studio" is every other page: a five-column shutter, words that rise
 *    out of a blur, images that open from the centre in monochrome and then
 *    take on their colour.
 * Page sets the style for everything inside it.
 */
const MotionStyle = createContext('studio')
export const useMotionStyle = () => useContext(MotionStyle)

const COLS = 5

export function Page({ title, label, children, footer = true, variant = 'studio' }) {
  useTitle(title)
  const name = label ?? title ?? 'Home'
  return (
    <MotionStyle.Provider value={variant}>
      {variant === 'classic' ? <Wipe name={name} /> : <Shutter name={name} />}
      <motion.div
        className="page"
        initial={variant === 'classic' ? { y: 80 } : { y: 40, opacity: 0 }}
        animate={variant === 'classic'
          ? { y: 0, transition: { duration: 1.1, ease: EASE, delay: 0.6 } }
          : { y: 0, opacity: 1, transition: { duration: 1, ease: EASE, delay: 0.55 } }}
        exit={{ y: -60, transition: { duration: 0.6, ease: EASE_IO } }}
      >
        {children}
        {footer && <Footer />}
      </motion.div>
    </MotionStyle.Provider>
  )
}

/** Home: a dark panel lifts away carrying the page name. */
function Wipe({ name }) {
  return (
    <motion.div
      className="wipe"
      aria-hidden="true"
      initial={{ y: '0%' }}
      animate={{ y: '-100%', transition: { duration: 0.8, ease: EASE_IO, delay: 0.55 } }}
      exit={{ y: '0%', transition: { duration: 0.55, ease: EASE_IO } }}
    >
      <motion.span
        className="wipe-label"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: [0, 1, 1, 0], y: [24, 0, 0, -30], transition: { duration: 1.05, times: [0, 0.3, 0.6, 1], ease: EASE } }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
      >
        {name}
      </motion.span>
    </motion.div>
  )
}

/**
 * Other pages: five columns close from the bottom over the old page, the
 * page name appears with a cobalt bar under it, then the columns lift away
 * one after another.
 */
function Shutter({ name }) {
  return (
    <div className="shutter" aria-hidden="true">
      {Array.from({ length: COLS }, (_, i) => (
        <motion.span
          key={i}
          className="shutter-col"
          initial={{ scaleY: 1, originY: 0 }}
          animate={{ scaleY: 0, originY: 0, transition: { duration: 0.75, ease: EASE_IO, delay: 0.5 + i * 0.06 } }}
          exit={{ scaleY: 1, originY: 1, transition: { duration: 0.5, ease: EASE_IO, delay: i * 0.05 } }}
        />
      ))}
      <motion.div
        className="shutter-label"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0, transition: { duration: 0.25, delay: 0.42 } }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
      >
        <motion.span initial={{ y: '0.4em', opacity: 0, filter: 'blur(8px)' }} animate={{ y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 0.4, ease: EASE } }}>
          {name}
        </motion.span>
        <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1, transition: { duration: 0.45, ease: EASE_IO } }} />
      </motion.div>
    </div>
  )
}

/** Heading text. Classic: words slide up out of masks. Studio: words rise out of a blur. */
export function Words({ text, as: Tag = 'h2', className, delay = 0, stagger = 0.045, inView = true }) {
  const style = useMotionStyle()
  const words = text.split(' ')
  if (style === 'classic') {
    const trigger = inView
      ? { whileInView: { y: '0%' }, viewport: { once: true, margin: '0px 0px -10% 0px' } }
      : { animate: { y: '0%' } }
    return (
      <Tag className={className}>
        <span className="sr">{text}</span>
        <span aria-hidden="true">
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="mask">
                <motion.span className="mask-in" initial={{ y: '105%' }} {...trigger} transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}>
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 && ' '}
            </Fragment>
          ))}
        </span>
      </Tag>
    )
  }
  // Page titles wait for the shutter; the old delays were tuned for the wipe.
  const d = inView ? delay : Math.max(0, delay - 0.15)
  const shown = { opacity: 1, y: '0em', filter: 'blur(0px)' }
  const trigger = inView
    ? { whileInView: shown, viewport: { once: true, margin: '0px 0px -10% 0px' } }
    : { animate: shown }
  return (
    <Tag className={className}>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <motion.span
              className="blur-word"
              initial={{ opacity: 0, y: '0.45em', filter: 'blur(12px)' }}
              {...trigger}
              transition={{ duration: 0.9, ease: EASE, delay: d + i * Math.min(stagger, 0.05) }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </Tag>
  )
}

export function FadeUp({ children, delay = 0, y = 32, className, as = 'div', ...rest }) {
  const style = useMotionStyle()
  const M = motion[as]
  const from = style === 'classic' ? { opacity: 0, y } : { opacity: 0, y: Math.min(y, 20), filter: 'blur(6px)' }
  const to = style === 'classic' ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, filter: 'blur(0px)' }
  return (
    <M
      className={className}
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/**
 * Image with a reveal and a gentle drift against the scroll.
 * Classic: unmasks upward. Studio: opens from the centre in monochrome,
 * then the colour comes in.
 */
export function Picture({ src, alt, ratio = '4 / 5', className = '', parallax = 0.12, eager = false, delay = 0 }) {
  const style = useMotionStyle()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const shift = `${parallax * 100}%`
  const y = useTransform(scrollYProgress, [0, 1], [`-${shift}`, shift])
  const studio = style !== 'classic'
  return (
    <motion.figure
      ref={ref}
      className={`pic ${className}`}
      style={{ aspectRatio: ratio }}
      initial={{ clipPath: studio ? 'inset(0% 50% 0% 50%)' : 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
      transition={{ duration: studio ? 1.1 : 1.25, ease: EASE_IO, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={{ y, scale: 1 + parallax * 2 }}
        {...(studio && {
          initial: { filter: 'grayscale(1) contrast(1.1)' },
          whileInView: { filter: 'grayscale(0) contrast(1)' },
          viewport: { once: true },
          transition: { duration: 1.4, ease: EASE, delay: delay + 0.5 },
        })}
      />
    </motion.figure>
  )
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-·'

/** Small label text that decodes from random characters into the real text. */
export function Scramble({ text, as: Tag = 'p', className, delay = 0, duration = 0.7 }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -5% 0px' })
  const [out, setOut] = useState(() => text.replace(/\S/g, ' '))
  useEffect(() => {
    if (!seen) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOut(text); return }
    let raf = 0
    let start = 0
    const total = duration * 1000
    const wait = setTimeout(() => {
      const tick = (t) => {
        if (!start) start = t
        const p = Math.min(1, (t - start) / total)
        const done = Math.floor(p * text.length)
        setOut(text.split('').map((c, i) => (i < done || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay * 1000)
    return () => { clearTimeout(wait); cancelAnimationFrame(raf) }
  }, [seen, text, delay, duration])
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </Tag>
  )
}

export const Arrow = ({ dir = 'e', size = '1em' }) => {
  const rot = { e: 0, ne: -45, n: -90, w: 180, s: 90 }[dir]
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  )
}
