import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { asset } from '../lib/utils'

const EASE = [0.16, 1, 0.3, 1]
const slide = {
  enter: (d) => ({ x: d > 0 ? 90 : -90, opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (d) => ({ x: d > 0 ? -90 : 90, opacity: 0, scale: 0.96 }),
}

export default function Lightbox({ items, openId, setOpenId }) {
  const idx = items.findIndex((c) => c.id === openId)
  const open = idx >= 0
  const cert = open ? items[idx] : null
  const [dir, setDir] = useState(1)
  const closeRef = useRef(null)
  const lastFocus = useRef(null)
  const [loaded, setLoaded] = useState(false)

  const go = useCallback((d) => {
    if (!items.length) return
    setDir(d)
    setOpenId(items[(idx + d + items.length) % items.length].id)
  }, [idx, items, setOpenId])
  const close = useCallback(() => setOpenId(null), [setOpenId])

  useEffect(() => { setLoaded(false) }, [openId])

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    lockScroll()
    closeRef.current?.focus()
    return () => { unlockScroll(); lastFocus.current?.focus?.() }
  }, [open])

  useEffect(() => {
    if (!open) return
    const k = (e) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') {
        const f = document.querySelectorAll('[data-lightbox] button, [data-lightbox] a')
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, go, close])

  // preload neighbours
  useEffect(() => {
    if (!open) return
    ;[-1, 1].forEach((d) => { const n = items[(idx + d + items.length) % items.length]; if (n) { const i = new Image(); i.src = asset(n.image) } })
  }, [open, idx, items])

  return createPortal(
    <AnimatePresence>
      {open && cert && (
        <motion.div key="lb" data-lightbox role="dialog" aria-modal="true" aria-label={`Certificate: ${cert.title}`}
          className="fixed inset-0 z-[120] flex flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
          <motion.div aria-hidden onClick={close} className="absolute inset-0 bg-smoky/70 backdrop-blur-2xl" style={{ backgroundImage: 'radial-gradient(70% 60% at 50% 40%, rgba(109,0,26,.35), transparent 70%)' }} />

          <div className="relative z-10 flex items-center justify-between px-4 pt-4 sm:px-8 sm:pt-6">
            <span className="glass rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-bone">
              <span className="relative z-10"><span className="text-floral">{String(idx + 1).padStart(2, '0')}</span> / {String(items.length).padStart(2, '0')}</span>
            </span>
            <button ref={closeRef} type="button" onClick={close} aria-label="Close certificate viewer" className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full text-floral">
              <X className="relative z-10 h-5 w-5" />
            </button>
          </div>

          <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-3 py-3 sm:px-20">
            <button type="button" onClick={() => go(-1)} aria-label="Previous certificate" className="glass glass-hover absolute left-3 z-20 hidden h-12 w-12 items-center justify-center rounded-full text-floral md:flex lg:left-8">
              <ChevronLeft className="relative z-10 h-6 w-6" />
            </button>
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure key={cert.id} custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.5, ease: EASE }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25} onDragEnd={(_, i) => { if (i.offset.x < -70) go(1); else if (i.offset.x > 70) go(-1) }}
                className="glass m-0 flex max-h-full max-w-full touch-pan-y items-center justify-center rounded-[1.4rem] p-1.5 sm:rounded-[1.8rem] sm:p-2.5"
                style={{ backgroundImage: 'none' }}>
                <div className="relative overflow-hidden rounded-[1rem] sm:rounded-[1.3rem]">
                  <img src={asset(cert.thumb || cert.image)} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-105 object-contain blur-md" draggable={false} />
                  <img src={asset(cert.image)} alt={`${cert.title} — ${cert.issuer}`} onLoad={() => setLoaded(true)} draggable={false}
                    className={`relative block max-h-[62svh] w-auto max-w-full select-none object-contain transition-opacity duration-500 sm:max-h-[68svh] ${loaded ? 'opacity-100' : 'opacity-0'}`} />
                </div>
              </motion.figure>
            </AnimatePresence>
            <button type="button" onClick={() => go(1)} aria-label="Next certificate" className="glass glass-hover absolute right-3 z-20 hidden h-12 w-12 items-center justify-center rounded-full text-floral md:flex lg:right-8">
              <ChevronRight className="relative z-10 h-6 w-6" />
            </button>
          </div>

          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="relative z-10 mx-auto mb-4 w-[calc(100%-1.5rem)] max-w-4xl sm:mb-6">
            <div className="glass glass-olive flex flex-col gap-4 rounded-[1.6rem] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="relative z-10 min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-bone/70">{cert.issuer} · {cert.date}</div>
                <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-floral sm:text-xl">{cert.title}</h3>
                {(cert.field || cert.result) && <p className="mt-0.5 text-sm text-bone/75">{[cert.field, cert.result].filter(Boolean).join(' — ')}</p>}
              </div>
              <div className="relative z-10 flex shrink-0 items-center gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous certificate" className="glass flex h-11 w-11 items-center justify-center rounded-full text-floral md:hidden"><ChevronLeft className="relative z-10 h-5 w-5" /></button>
                <a href={asset(cert.image)} target="_blank" rel="noopener noreferrer" className="glass glass-hover flex items-center gap-2 rounded-full px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-floral">
                  <span className="relative z-10 flex items-center gap-2">Original <ExternalLink className="h-3.5 w-3.5" /></span>
                </a>
                <button type="button" onClick={() => go(1)} aria-label="Next certificate" className="glass flex h-11 w-11 items-center justify-center rounded-full text-floral md:hidden"><ChevronRight className="relative z-10 h-5 w-5" /></button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
