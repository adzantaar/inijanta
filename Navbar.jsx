import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { site } from '../content/site'
import { scrollToId } from '../lib/scroll'
import { useActiveSection } from '../hooks/useActiveSection'
import { cn } from '../lib/utils'

export default function Navbar({ ready }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(site.nav.map((n) => n.id))
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 })

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && setOpen(false)
    const r = () => window.innerWidth >= 768 && setOpen(false)
    window.addEventListener('keydown', k); window.addEventListener('resize', r)
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('resize', r) }
  }, [open])

  const go = (e, id) => { e.preventDefault(); setOpen(false); scrollToId(id) }
  const contact = site.contact.links

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed left-0 right-0 top-0 z-[61] h-[2px] origin-left bg-gradient-to-r from-burgundy via-wine to-bone" aria-hidden />
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-60 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <nav aria-label="Primary" className={cn('relative mx-auto flex w-full max-w-6xl items-center justify-between rounded-full px-2.5 transition-all duration-700 ease-out sm:px-3', scrolled ? 'py-2' : 'py-2.5 sm:py-3')}>
          {/* layer 1 — always-on soft blur, layer 2 — full liquid glass once scrolled */}
          <span aria-hidden className={cn('absolute inset-0 rounded-full backdrop-blur-md transition-all duration-700', scrolled ? 'bg-transparent' : 'bg-smoky/10')} />
          <span aria-hidden className={cn('glass glass-liquid glass-olive bg-smoky/50 absolute inset-0 rounded-full transition-opacity duration-700', scrolled || open ? 'opacity-100' : 'opacity-0')} />

          <a href="#home" onClick={(e) => go(e, 'home')} className="relative z-10 flex items-center gap-3 rounded-full py-0.5 pl-0.5 pr-3" aria-label={`${site.person.fullName} — back to top`}>
            <span className="glass glass-burgundy flex h-10 w-10 items-center justify-center rounded-full font-display text-[13px] font-extrabold tracking-tight text-floral">{site.person.monogram}</span>
            <span className="hidden font-display text-sm font-semibold tracking-tight text-floral sm:block">
              {site.person.nameLines[0]}<span className="text-bone/60"> {site.person.nameLines[2]}</span>
            </span>
          </a>

          <ul className="relative z-10 hidden items-center gap-0.5 md:flex">
            {site.nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} aria-current={active === n.id ? 'page' : undefined}
                  className={cn('relative block rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300', active === n.id ? 'text-floral' : 'text-bone/70 hover:text-floral')}>
                  {active === n.id && (
                    <motion.span layoutId="nav-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="glass glass-burgundy absolute inset-0 rounded-full" />
                  )}
                  <span className="relative z-10">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
            className="glass relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-floral md:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={open ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div id="mobile-menu" initial={{ opacity: 0, y: -14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.98 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="glass glass-olive mx-auto mt-3 max-w-6xl origin-top overflow-hidden rounded-[2rem] p-3 md:hidden">
              <ul className="relative z-10">
                {site.nav.map((n, i) => (
                  <motion.li key={n.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                    <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} aria-current={active === n.id ? 'page' : undefined}
                      className={cn('flex items-center justify-between rounded-2xl px-5 py-4 font-display text-2xl font-semibold tracking-tight transition-colors', active === n.id ? 'bg-burgundy/50 text-floral' : 'text-bone/80 active:bg-white/5')}>
                      <span><span className="mr-4 font-mono text-[11px] text-bone/50">0{i + 1}</span>{n.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-60" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="relative z-10 mt-2 flex gap-2 border-t border-bone/10 px-2 pt-3">
                {contact.slice(1).map((c) => (
                  <a key={c.id} href={c.href} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-white/5 py-2.5 text-center font-mono text-[11px] uppercase tracking-widest text-bone/80">{c.label}</a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
