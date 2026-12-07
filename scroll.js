import Lenis from 'lenis'

let lenis = null
let locks = 0
const HEADER_OFFSET = -72

export function initSmoothScroll() {
  if (lenis) return () => {}
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true })
  let raf
  const loop = (t) => { lenis && lenis.raf(t); raf = requestAnimationFrame(loop) }
  raf = requestAnimationFrame(loop)
  return () => { cancelAnimationFrame(raf); lenis && lenis.destroy(); lenis = null }
}

export function lockScroll() {
  locks += 1
  if (locks === 1) { lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden' }
}
export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  if (locks === 0) { lenis && lenis.start(); document.documentElement.style.overflow = '' }
}

export function scrollToId(id, { instant = false } = {}) {
  const el = id === 'home' ? document.body : document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis) {
    lenis.scrollTo(id === 'home' ? 0 : el, { offset: HEADER_OFFSET, duration: instant ? 0 : 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) })
  } else {
    const top = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET
    window.scrollTo({ top, behavior: reduce || instant ? 'auto' : 'smooth' })
  }
  history.replaceState(null, '', id === 'home' ? location.pathname + location.search : `#${id}`)
}
