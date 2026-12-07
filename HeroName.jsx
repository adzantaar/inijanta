import { useRef } from 'react'
import { motion } from 'motion/react'
import { Sparkle } from 'lucide-react'
import { useFinePointer, usePrefersReduced } from '../hooks/useEnv'

/* ─────────────────────────────────────────────────────────────────────────────
   HERO NAME — three editorial treatments for the three name lines
   01  Solid display  · letters rise one by one, a specular wave sweeps across,
                        each letter lifts & warms to burgundy on hover
   02  Liquid glass   · translucent glass letters with a bright refracted rim;
                        a soft spotlight "fills" the letters where the cursor is
   03  Serif italic   · shimmering bone→wine gradient + a rotating glass seal
   Content comes from site.person.nameLines (any length works).
   ───────────────────────────────────────────────────────────────────────────── */

const EASE = [0.16, 1, 0.3, 1]

const letterIn = {
  hidden: { y: '105%', rotateX: -80, opacity: 0, filter: 'blur(12px)' },
  show: (d) => ({ y: '0%', rotateX: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 1.25, delay: d, ease: EASE } }),
}
const lineIn = {
  hidden: { y: '110%', opacity: 0 },
  show: (d) => ({ y: '0%', opacity: 1, transition: { duration: 1.3, delay: d, ease: EASE } }),
}

function Letters({ text, state, delay, className, interactive }) {
  return [...text].map((ch, i) => (
    <motion.span
      key={i}
      variants={letterIn}
      initial="hidden"
      animate={state}
      custom={delay + i * 0.045}
      whileHover={interactive ? { y: '-0.07em', transition: { type: 'spring', stiffness: 400, damping: 14 } } : undefined}
      className={className}
      style={{ '--i': i, transformOrigin: '50% 100%' }}
    >
      {ch === ' ' ? '\u00A0' : ch}
    </motion.span>
  ))
}

/* rotating glass seal shown beside the last name */
function GlassSeal({ ready }) {
  const label = 'Still learning · Always curious · '
  const chars = [...label]
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
      animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
      transition={{ duration: 1.4, delay: 1.05, ease: EASE }}
      className="glass glass-liquid name-seal relative ml-[0.18em] hidden lg:inline-flex shrink-0 items-center justify-center rounded-full align-middle"
    >
      <span className="anim-spin-20 absolute inset-0 z-10">
        {chars.map((c, i) => (
          <span key={i} className="absolute left-1/2 top-0 h-1/2 origin-bottom font-mono text-[0.092em] font-medium uppercase not-italic tracking-normal text-bone/85"
            style={{ transform: `translateX(-50%) rotate(${(360 / chars.length) * i}deg)`, paddingTop: '0.7em' }}>
            {c}
          </span>
        ))}
      </span>
      <span className="name-seal-core relative z-10 flex items-center justify-center rounded-full">
        <Sparkle className="h-[45%] w-[45%] text-floral" strokeWidth={1.4} fill="currentColor" />
      </span>
    </motion.span>
  )
}

export default function HeroName({ lines, fullName, ready }) {
  const state = ready ? 'show' : 'hidden'
  const glassRef = useRef(null)
  const fine = useFinePointer()
  const reduce = usePrefersReduced()
  const [first = '', middle = '', ...rest] = lines
  const last = rest.join(' ')

  const onGlassMove = (e) => {
    if (!fine || reduce || !glassRef.current) return
    const r = glassRef.current.getBoundingClientRect()
    glassRef.current.style.setProperty('--tx', `${e.clientX - r.left}px`)
    glassRef.current.style.setProperty('--ty', `${e.clientY - r.top}px`)
    glassRef.current.style.setProperty('--ts', '1')
  }
  const onGlassLeave = () => glassRef.current?.style.setProperty('--ts', '0')

  return (
    <h1 className="hero-name text-[clamp(2.9rem,16.5vw,5.2rem)] sm:text-[clamp(4.2rem,12vw,7.6rem)] lg:text-[clamp(5rem,8.8vw,9.2rem)] font-display font-extrabold uppercase leading-[0.84] tracking-[-0.05em]">
      <span className="sr-only">{fullName}</span>

      <span aria-hidden className="block">
        {/* 01 — solid display */}
        {first && (
          <span className="relative block pb-[0.06em] [perspective:900px]">
            <span className="name-solid-wrap block overflow-hidden pb-[0.04em] pr-[0.08em]">
              <Letters text={first} state={state} delay={0.25} interactive className="name-solid inline-block cursor-default will-change-transform" />
            </span>
          </span>
        )}

        {/* 02 — liquid glass letters with cursor spotlight */}
        {middle && (
          <span ref={glassRef} onPointerMove={onGlassMove} onPointerLeave={onGlassLeave} className="name-glass-wrap relative block w-fit pb-[0.06em] [perspective:900px]">
            <span className="block overflow-hidden pb-[0.04em] pr-[0.08em]">
              <motion.span variants={lineIn} initial="hidden" animate={state} custom={0.5} className="relative block">
                <span className="name-glass relative block">{middle}</span>
                {/* glass bevel (SVG filter) */}
                <span className="name-glass-bevel pointer-events-none absolute inset-0 block">{middle}</span>
                {/* reflected rim highlight */}
                <span className="name-glass-rim pointer-events-none absolute inset-0 block">{middle}</span>
                {/* cursor-follow fill */}
                <span className="name-glass-fill pointer-events-none absolute inset-0 block">{middle}</span>
              </motion.span>
            </span>
          </span>
        )}

        {/* 03 — serif italic + glass seal */}
        {last && (
          <span className="block overflow-hidden pb-[0.14em] pr-[0.1em] -mt-[0.02em]">
            <motion.span variants={lineIn} initial="hidden" animate={state} custom={0.72} className="flex items-center normal-case">
              <span className="name-serif font-serif font-normal italic tracking-[-0.035em]">{last}</span>
              <span className="ml-[0.12em] mt-[0.32em] inline-block h-[0.12em] w-[0.12em] shrink-0 self-center rounded-full bg-wine shadow-[0_0_28px_6px_rgba(142,19,48,.75)]" />
              <motion.span
                initial={{ scaleX: 0 }} animate={ready ? { scaleX: 1 } : {}} transition={{ duration: 1.2, delay: 1.0, ease: EASE }}
                className="mx-[0.14em] hidden h-px w-[0.9em] origin-left self-center bg-gradient-to-r from-bone/60 to-transparent sm:block"
              />
              <GlassSeal ready={ready} />
            </motion.span>
          </span>
        )}
      </span>
    </h1>
  )
}
