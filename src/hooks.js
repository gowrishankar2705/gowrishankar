import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'

export const EASE = [0.22, 1, 0.36, 1]
export const EASE_IO = [0.76, 0, 0.24, 1]

/* ---------- Smooth scroll ---------- */
let lenis = null
export const getLenis = () => lenis

export function useLenis() {
  useEffect(() => {
    // Smooth on every input (wheel, trackpad and touch) and on every page, including
    // when the system asks for reduced motion: the owner wants it on everywhere.
    lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.09,
      touchMultiplier: 1.15,
      wheelMultiplier: 1,
      autoRaf: true,
      respectReducedMotion: false,
      // Let elements that scroll on their own (filter strip, textarea) keep native scrolling.
      prevent: (node) => node.closest?.('[data-lenis-prevent], textarea') != null,
    })
    return () => { lenis.destroy(); lenis = null }
  }, [])
}

export function jumpToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  window.scrollTo(0, 0)
}

/** Smooth scroll through Lenis to a position or element, falling back to native. */
export function scrollToTarget(target, opts = {}) {
  if (lenis) return lenis.scrollTo(target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4), ...opts })
  const el = typeof target === 'number' ? null : typeof target === 'string' ? document.querySelector(target) : target
  window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY : target, behavior: 'smooth' })
}

export function useLockScroll(locked) {
  useEffect(() => {
    if (!locked) return
    const root = document.documentElement
    lenis?.stop()
    root.style.overflow = 'hidden'
    return () => { lenis?.start(); root.style.overflow = '' }
  }, [locked])
}

/* ---------- Data ---------- */
export function useLocalTime(timeZone = 'Asia/Kolkata') {
  const fmt = useRef(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }))
  const [now, setNow] = useState(() => fmt.current.format(new Date()))
  useEffect(() => {
    const i = setInterval(() => setNow(fmt.current.format(new Date())), 15000)
    return () => clearInterval(i)
  }, [])
  return now
}

export function useMedia(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setMatch(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [query])
  return match
}
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)')

export function useCopy(timeout = 2000) {
  const [copied, setCopied] = useState(false)
  const timer = useRef()
  const copy = useCallback(async (value) => {
    try { await navigator.clipboard.writeText(value) } catch {
      const ta = Object.assign(document.createElement('textarea'), { value })
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), timeout)
  }, [timeout])
  useEffect(() => () => clearTimeout(timer.current), [])
  return [copied, copy]
}

/** Sets the document title for each page. */
export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Gowrishankar S` : 'Gowrishankar S · AI & ML Engineer'
  }, [title])
}
