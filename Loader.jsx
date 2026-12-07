import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { site } from '../content/site'
import { usePrefersReduced } from '../hooks/useEnv'

const EASE = [0.76, 0, 0.24, 1]

export default function Loader({ onDone }) {
  const reduce = usePrefersReduced()
  const [pct, setPct] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const dur = reduce ? 300 : 1700
    const t0 = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur)
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const fonts = document.fonts?.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2200))]) : Promise.resolve()
    const min = new Promise((r) => setTimeout(r, dur + 150))
    Promise.all([fonts, min]).then(() => setLeaving(true))
    return () => cancelAnimationFrame(raf)
  }, [reduce])

  const m = site.person.monogram.split('')
  const curtain = (pos) => ({
    initial: { y: 0 },
    animate: leaving ? { y: pos === 'top' ? '-101%' : '101%' } : { y: 0 },
    transition: { duration: reduce ? 0.2 : 1.0, ease: EASE, delay: leaving && !reduce ? 0.12 : 0 },
  })

  return (
    <motion.div
      className="fixed inset-0 z-[300] overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      onAnimationComplete={() => {}}
      role="status" aria-label="Loading portfolio"
    >
      <motion.div {...curtain('top')} onAnimationComplete={() => leaving && onDone()} className="absolute inset-x-0 top-0 h-1/2 bg-smoky">
        <div className="absolute inset-0 opacity-90" style={{ background: 'radial-gradient(80% 140% at 50% 100%, rgba(109,0,26,.55), transparent 70%)' }} />
        <div className="grain absolute inset-0" />
      </motion.div>
      <motion.div {...curtain('bottom')} className="absolute inset-x-0 bottom-0 h-1/2 bg-smoky">
        <div className="absolute inset-0 opacity-90" style={{ background: 'radial-gradient(80% 140% at 50% 0%, rgba(109,0,26,.55), transparent 70%)' }} />
        <div className="grain absolute inset-0" />
      </motion.div>

      <motion.div className="absolute inset-0 flex flex-col items-center justify-center" animate={{ opacity: leaving ? 0 : 1, scale: leaving ? 1.06 : 1 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
        <div className="glass glass-burgundy relative flex h-28 w-28 items-center justify-center rounded-[2rem] sm:h-32 sm:w-32">
          <div className="flex font-display text-4xl font-extrabold tracking-tight text-floral sm:text-5xl">
            {m.map((c, i) => (
              <motion.span key={i} initial={{ y: 30, opacity: 0, filter: 'blur(8px)' }} animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }} transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>{c}</motion.span>
            ))}
          </div>
        </div>
        <div className="mt-8 w-52 sm:w-64">
          <div className="h-px w-full overflow-hidden bg-bone/20">
            <div className="h-full origin-left bg-gradient-to-r from-burgundy via-wine to-floral" style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
          <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-bone/70">
            <span>Portfolio {new Date().getFullYear()}</span>
            <span className="tabular-nums text-floral">{String(pct).padStart(3, '0')}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
