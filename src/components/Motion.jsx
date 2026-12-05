import { Fragment, useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { EASE, EASE_IO, useTitle } from '../hooks'
import Footer from './Footer'

/**
 * Page shell. A dark panel wipes in over the old page, then lifts away
 * from the new one, carrying the page name with it.
 */
export function Page({ title, label, children, footer = true }) {
  useTitle(title)
  return (
    <>
      <motion.div
        className="wipe"
        aria-hidden="true"
        initial={{ y: '0%' }}
        animate={{ y: '-100%', transition: { duration: 0.8, ease: EASE_IO, delay: 0.55 } }}
        exit={{ y: '0%', transition: { duration: 0.55, ease: EASE_IO } }}
      >
        {/* Names the page you are arriving at, then lifts away with the panel. */}
        <motion.span
          className="wipe-label"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: [0, 1, 1, 0], y: [24, 0, 0, -30], transition: { duration: 1.05, times: [0, 0.3, 0.6, 1], ease: EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          {label ?? title ?? 'Home'}
        </motion.span>
      </motion.div>
      <motion.div
        className="page"
        initial={{ y: 80 }}
        animate={{ y: 0, transition: { duration: 1.1, ease: EASE, delay: 0.6 } }}
        exit={{ y: -60, transition: { duration: 0.6, ease: EASE_IO } }}
      >
        {children}
        {footer && <Footer />}
      </motion.div>
    </>
  )
}

/** Each word slides up out of its own mask. */
export function Words({ text, as: Tag = 'h2', className, delay = 0, stagger = 0.045, inView = true }) {
  const words = text.split(' ')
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
              <motion.span
                className="mask-in"
                initial={{ y: '105%' }}
                {...trigger}
                transition={{ duration: 1, ease: EASE, delay: delay + i * stagger }}
              >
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

export function FadeUp({ children, delay = 0, y = 32, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/**
 * Image that unmasks upward when it enters the viewport, then drifts
 * gently against the scroll for depth.
 */
export function Picture({ src, alt, ratio = '4 / 5', className = '', parallax = 0.12, eager = false, delay = 0 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const shift = `${parallax * 100}%`
  const y = useTransform(scrollYProgress, [0, 1], [`-${shift}`, shift])
  return (
    <motion.figure
      ref={ref}
      className={`pic ${className}`}
      style={{ aspectRatio: ratio }}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
      transition={{ duration: 1.25, ease: EASE_IO, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={{ y, scale: 1 + parallax * 2 }}
      />
    </motion.figure>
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
