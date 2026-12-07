import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useFinePointer } from '../hooks/useEnv'

/* Elegant desktop cursor: precise dot + trailing glass ring with contextual label */
export default function Cursor() {
  const fine = useFinePointer()
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 })
  const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 })
  const [state, setState] = useState({ hover: false, label: '', down: false, hidden: true })
  const last = useRef('')

  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY)
      const t = e.target instanceof Element ? e.target : null
      const lab = t?.closest('[data-cursor-label]')?.getAttribute('data-cursor-label') || ''
      const hov = !!t?.closest('a,button,label,input,textarea,select,[role="button"],[data-cursor-hover]')
      const key = `${hov}|${lab}`
      if (key !== last.current) { last.current = key; setState((s) => ({ ...s, hover: hov, label: lab })) }
      setState((s) => (s.hidden ? { ...s, hidden: false } : s))
    }
    const down = () => setState((s) => ({ ...s, down: true }))
    const up = () => setState((s) => ({ ...s, down: false }))
    const leave = () => setState((s) => ({ ...s, hidden: true }))
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [fine]) // eslint-disable-line

  if (!fine) return null
  const big = !!state.label
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[200]" style={{ x: rx, y: ry }}>
        <motion.div
          className="-ml-1/2 flex items-center justify-center rounded-full border border-bone/50"
          style={{ translateX: '-50%', translateY: '-50%', backdropFilter: 'blur(3px)' }}
          animate={{
            width: big ? 84 : state.hover ? 54 : 34, height: big ? 84 : state.hover ? 54 : 34,
            opacity: state.hidden ? 0 : 1, scale: state.down ? 0.85 : 1,
            backgroundColor: big ? 'rgba(109,0,26,0.55)' : state.hover ? 'rgba(216,207,188,0.10)' : 'rgba(216,207,188,0)',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          {big && <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-floral">{state.label}</span>}
        </motion.div>
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[201]" style={{ x, y }}>
        <motion.div className="rounded-full bg-floral" style={{ translateX: '-50%', translateY: '-50%' }}
          animate={{ width: big ? 0 : 6, height: big ? 0 : 6, opacity: state.hidden ? 0 : 1 }} transition={{ duration: 0.2 }} />
      </motion.div>
    </>
  )
}
