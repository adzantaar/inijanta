import { motion } from 'motion/react'
import { Sparkles } from 'lucide-react'
import { siHtml5, siCss, siJavascript, siReact, siSupabase, siVercel, siFigma } from 'simple-icons'
import { site } from '../content/site'
import { Kicker, Lines, Reveal } from './ui'
import { useTilt } from '../hooks/useTilt'

const ICONS = { html: siHtml5, css: siCss, javascript: siJavascript, react: siReact, supabase: siSupabase, vercel: siVercel, figma: siFigma }
const EASE = [0.16, 1, 0.3, 1]

function Logo({ name, icon, className }) {
  const i = ICONS[icon]
  return i ? (
    <svg viewBox="0 0 24 24" role="img" aria-label={`${name} logo`} className={className} fill="currentColor"><path d={i.path} /></svg>
  ) : (
    <Sparkles className={className} strokeWidth={1.25} aria-hidden />
  )
}

function ToolCard({ item, i }) {
  const t = useTilt({ max: 14 })
  return (
    <Reveal as="li" delay={(i % 4) * 0.08} y={50} className={`${i % 2 ? 'lg:translate-y-10' : ''}`}>
      {/* outer: floating loop · inner: pointer tilt */}
      <div className={i % 2 ? 'anim-float-2' : 'anim-float'} style={{ animationDelay: `${i * -1.1}s` }}>
        <motion.div {...t.handlers} style={t.enabled ? { rotateX: t.rotateX, rotateY: t.rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' } : undefined}
          className="glass glass-hover group relative flex aspect-[1/1.12] flex-col justify-between overflow-hidden rounded-[1.8rem] p-5 sm:p-6">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-burgundy/50 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
          <div className="relative z-10 flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-bone/60">
            <span>0{i + 1}</span><span className="h-1.5 w-1.5 rounded-full bg-bone/50 transition-colors group-hover:bg-floral" />
          </div>
          <motion.div style={t.enabled ? { x: t.shiftX, y: t.shiftY, translateZ: 50 } : undefined} className="relative z-10 flex items-center justify-center">
            <div className="glass glass-olive flex h-20 w-20 items-center justify-center rounded-[1.4rem] transition-transform duration-700 ease-out group-hover:scale-110 sm:h-24 sm:w-24">
              <Logo name={item.name} icon={item.icon} className="relative z-10 h-9 w-9 text-bone transition-colors duration-500 group-hover:text-floral sm:h-11 sm:w-11" />
            </div>
          </motion.div>
          <div className="relative z-10" style={{ transform: 'translateZ(24px)' }}>
            <h3 className="font-display text-xl font-bold tracking-tight text-floral sm:text-2xl">{item.name}</h3>
            <p className="mt-0.5 text-[13px] text-bone/70">{item.caption}</p>
          </div>
        </motion.div>
      </div>
    </Reveal>
  )
}

export default function Explored() {
  const e = site.explored
  return (
    <section id="explored" className="relative isolate overflow-hidden px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="explored-title">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70vw] max-h-[900px] w-[70vw] max-w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-bone/5" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[48vw] max-h-[620px] w-[48vw] max-w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-bone/5" aria-hidden />
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal><Kicker index="03">{e.kicker}</Kicker></Reveal>
            <h2 id="explored-title" className="mt-10 font-display text-[clamp(3rem,11vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.045em] sm:text-[clamp(4rem,9vw,7rem)] lg:text-[clamp(4.4rem,7.6vw,8rem)]">
              <Lines lines={[e.titleTop]} lineClassName="text-floral" />
              <Lines lines={[e.titleBottom]} delay={0.12} lineClassName="font-serif font-normal italic tracking-[-0.02em] text-bone" />
            </h2>
          </div>
          <Reveal delay={0.2} className="lg:col-span-4"><p className="max-w-sm text-base leading-relaxed text-bone/75">{e.text}</p></Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:mt-20 lg:grid-cols-4 lg:pb-10" style={{ perspective: 1200 }}>
          {e.items.map((it, i) => <ToolCard key={it.name} item={it} i={i} />)}
        </ul>

        <Reveal className="mx-auto mt-20 max-w-3xl text-center lg:mt-24" blur>
          <p className="font-serif text-3xl italic leading-tight text-bone sm:text-4xl lg:text-5xl">“{e.closing}”</p>
          <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-bone/60 to-transparent" />
        </Reveal>
      </div>
    </section>
  )
}
