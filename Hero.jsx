import { useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, Code2, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { site } from '../content/site'
import { useSlot } from '../context/ContentContext'
import { Magnetic, GlassOrb, GlassRing, ReplaceButton, SmartImage, ImagePlaceholder } from './ui'
import { scrollToId } from '../lib/scroll'
import { useFinePointer, usePrefersReduced } from '../hooks/useEnv'
import { cn, asset } from '../lib/utils'
import HeroName from './HeroName'

const EASE = [0.16, 1, 0.3, 1]
const ICONS = { school: GraduationCap, pin: MapPin, code: Code2 }

const rise = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  show: (d = 0) => ({ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1.2, delay: d, ease: EASE } }),
}

export default function Hero({ ready }) {
  const p = site.person
  const photo = useSlot('heroPhoto', p.heroPhoto)
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduce = usePrefersReduced()
  const state = ready ? 'show' : 'hidden'

  // mouse + scroll parallax
  const mx = useMotionValue(0), my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 60, damping: 20 }), smy = useSpring(my, { stiffness: 60, damping: 20 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2])
  const px = (k) => useTransform(smx, [-0.5, 0.5], [-k, k]) // eslint-disable-line react-hooks/rules-of-hooks
  const py = (k) => useTransform(smy, [-0.5, 0.5], [-k, k]) // eslint-disable-line react-hooks/rules-of-hooks
  const photoX1 = px(14), photoY1 = py(10)
  const orbX = px(-34), orbY = py(-26)
  const cardX = px(-20), cardY = py(-14)
  const ringX = px(10), ringY = py(8)

  const onMove = (e) => {
    if (!fine || reduce) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section id="home" ref={ref} onPointerMove={onMove} className="relative isolate min-h-[100svh] overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:pb-28 lg:pt-36" aria-label="Introduction">
      {/* decorative glass layer */}
      <motion.div style={{ x: ringX, y: ringY }} className="pointer-events-none absolute right-[-12vw] top-[2vh] -z-10 hidden lg:block" aria-hidden>
        <GlassRing size={760} className="opacity-60" />
      </motion.div>
      <motion.div style={{ x: orbX, y: orbY }} className="pointer-events-none absolute left-[46%] top-[16%] -z-10 hidden lg:block" aria-hidden>
        <GlassOrb size={78} />
      </motion.div>
      <div className="pointer-events-none absolute -left-10 bottom-[10%] -z-10 hidden lg:block" aria-hidden>
        <div className="anim-float-2 glass glass-burgundy h-28 w-64 -rotate-[14deg] rounded-full opacity-70" />
      </div>

      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 lg:grid-cols-12 lg:gap-0">
        {/* ───────── copy ───────── */}
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-20 lg:col-span-7">
          <motion.div variants={rise} initial="hidden" animate={state} custom={0.15} className="mb-6 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.4em] text-bone sm:text-sm">
            <span className="h-px w-12 bg-bone/50" />
            <span>{p.greeting.toUpperCase()}</span>
          </motion.div>

          <HeroName lines={p.nameLines} fullName={p.fullName} ready={ready} />

          <motion.p variants={rise} initial="hidden" animate={state} custom={0.75} className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-display text-sm font-medium tracking-wide text-floral sm:text-base">
            {p.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span className="h-4 w-px bg-bone/40" aria-hidden />}
                <span className={i === 0 ? '' : 'text-bone'}>{r}</span>
              </span>
            ))}
          </motion.p>

          <motion.p variants={rise} initial="hidden" animate={state} custom={0.88} className="mt-5 max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg">
            {p.intro}
          </motion.p>

          <motion.div variants={rise} initial="hidden" animate={state} custom={1.0} className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToId('projects') }}
                className="glass glass-liquid glass-burgundy glass-hover group relative flex items-center gap-3 overflow-hidden rounded-full py-4 pl-7 pr-5 font-display text-[15px] font-semibold text-floral transition-transform active:scale-95">
                <span className="relative z-10">Explore My Work</span>
                <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-floral text-burgundy transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <span aria-hidden className="anim-sheen pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#about" onClick={(e) => { e.preventDefault(); scrollToId('about') }}
                className="glass glass-liquid glass-hover group flex items-center gap-3 rounded-full px-7 py-4 font-display text-[15px] font-semibold text-floral transition-transform active:scale-95">
                About Me <ArrowDownRight className="h-4 w-4 text-bone transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.ul variants={rise} initial="hidden" animate={state} custom={1.15} className="mt-10 flex flex-wrap gap-2.5">
            {p.facts.map((f) => {
              const Icon = ICONS[f.icon] || Sparkles
              return (
                <li key={f.text} className="glass glass-liquid flex items-center gap-2.5 rounded-full py-2 pl-3 pr-4 text-[13px] text-bone">
                  <Icon className="relative z-10 h-4 w-4 text-floral" strokeWidth={1.6} />
                  <span className="relative z-10">{f.text}</span>
                </li>
              )
            })}
          </motion.ul>
        </motion.div>

        {/* ───────── portrait ───────── */}
        <motion.div style={{ y: photoY }} className="relative z-10 lg:col-span-5 lg:-ml-10">
          <motion.div initial={{ opacity: 0, y: 70, scale: 0.94 }} animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}} transition={{ duration: 1.6, delay: 0.35, ease: EASE }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[430px] sm:max-w-[470px] lg:ml-auto lg:mr-0 lg:max-w-[500px]">
            {/* burgundy halo */}
            <div className="absolute -inset-[12%] -z-10 rounded-full opacity-90 blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(142,19,48,.8), rgba(109,0,26,.35) 55%, transparent 100%)' }} aria-hidden />
            {/* arch glass frame */}
            <div className="glass glass-liquid glass-burgundy absolute inset-x-0 bottom-0 top-[13%] overflow-hidden rounded-t-[999px] rounded-b-[2.2rem]" aria-hidden>
              <div className="anim-sheen absolute inset-y-0 left-0 z-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-smoky/70 to-transparent" />
              <div className="absolute left-1/2 top-[8%] h-[46%] w-[70%] -translate-x-1/2 rounded-full border border-bone/10" />
            </div>

            {/* the portrait */}
            <motion.div style={{ x: photoX1, y: photoY1 }} className="absolute inset-0">
              {photo.src ? (
                photo.cutout ? (
                  <div className="absolute inset-0" style={{ clipPath: 'inset(-20% 0 0 0 round 0 0 2.2rem 2.2rem)' }}>
                    <img src={asset(photo.src)} alt={photo.alt} width={photo.width} height={photo.height} fetchPriority="high" decoding="async"
                      className="h-full w-full object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,.55)]" />
                  </div>
                ) : (
                  <div className="absolute inset-x-0 bottom-0 top-[13%] overflow-hidden rounded-t-[999px] rounded-b-[2.2rem]">
                    <SmartImage src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} priority className="h-full w-full" imgClassName="h-full w-full object-cover object-top" />
                  </div>
                )
              ) : (
                <div className="absolute inset-x-0 bottom-0 top-[13%] overflow-hidden rounded-t-[999px] rounded-b-[2.2rem]">
                  <ImagePlaceholder className="h-full w-full" label="Your photo here" hint="Set heroPhoto.src in content/site.js" />
                </div>
              )}
            </motion.div>
            <ReplaceButton slotKey="heroPhoto" overridden={photo.overridden} className="bottom-4 left-1/2 -translate-x-1/2" label="Replace photo" maxW={1400} />

            {/* floating glass chips */}
            <motion.div style={{ x: cardX, y: cardY }} className="absolute -left-3 bottom-[8%] z-20 sm:-left-12 sm:bottom-auto sm:top-[24%]" >
              <motion.div initial={{ opacity: 0, x: -30 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1.1, delay: 1.2, ease: EASE }}>
                <div className="anim-float glass glass-olive flex items-center gap-3 rounded-2xl py-3 pl-3 pr-5">
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy/70 text-floral"><GraduationCap className="h-5 w-5" strokeWidth={1.5} /></span>
                  <span className="relative z-10 leading-tight">
                    <span className="block font-display text-sm font-semibold text-floral">{p.floatingCard.title}</span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-bone/70">{p.floatingCard.subtitle}</span>
                  </span>
                </div>
              </motion.div>
            </motion.div>
            <motion.div style={{ x: orbX, y: orbY }} className="absolute -right-2 top-[6%] z-20 hidden sm:block lg:hidden xl:block xl:-right-8" aria-hidden>
              <GlassOrb size={64} variant="alt" />
            </motion.div>
            <motion.div style={{ x: cardX, y: cardY }} className="absolute -right-2 top-[12%] z-20 sm:-right-8 sm:bottom-[10%] sm:top-auto">
              <motion.div initial={{ opacity: 0, x: 30 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1.1, delay: 1.4, ease: EASE }}>
                <div className="anim-float-2 glass glass-burgundy flex items-center gap-3 rounded-full py-2.5 pl-4 pr-5">
                  <span className="anim-pulse-dot relative z-10 h-2.5 w-2.5 rounded-full bg-bone" />
                  <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-floral">Always learning</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue + editorial marks */}
      <motion.div initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.8, duration: 1 }} className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto hidden max-w-[1280px] items-end justify-between px-8 font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50 lg:flex">
        <span>Portfolio — {new Date().getFullYear()}</span>
        <span className="flex items-center gap-3">Scroll <span className="relative block h-10 w-px overflow-hidden bg-bone/20"><span className="absolute inset-0 bg-floral" style={{ animation: 'scroll-line 2.4s ease-in-out infinite' }} /></span></span>
        <span>Indonesia · {site.person.floatingCard.subtitle.split(',')[1]?.trim() || ''}</span>
      </motion.div>
    </section>
  )
}
