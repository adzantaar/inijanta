import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { site } from '../content/site'
import { useContent, useSlot } from '../context/ContentContext'
import { Kicker, Lines, Reveal, ReplaceButton, SmartImage, ImagePlaceholder } from './ui'
import { useTilt } from '../hooks/useTilt'
import { usePrefersReduced } from '../hooks/useEnv'
import { asset } from '../lib/utils'

function Counter({ to, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = usePrefersReduced()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduce) return setN(to)
    const t0 = performance.now(), d = 1400
    let raf
    const f = (t) => { const p = Math.min(1, (t - t0) / d); setN(Math.round((1 - Math.pow(1 - p, 3)) * to)); if (p < 1) raf = requestAnimationFrame(f) }
    raf = requestAnimationFrame(f)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, reduce])
  return (
    <div ref={ref} className="relative z-10 flex-1 px-5 py-4 first:pl-6 last:pr-6">
      <div className="font-display text-4xl font-bold tracking-tight text-floral sm:text-5xl">{String(n).padStart(2, '0')}</div>
      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/70">{label}</div>
    </div>
  )
}

export default function About() {
  const a = site.about
  const { certs } = useContent()
  const photo = useSlot('aboutPhoto', site.person.aboutPhoto)
  const ref = useRef(null)
  const tilt = useTilt({ max: 5 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const labelY = useTransform(scrollYProgress, [0, 1], [-40, 80])

  return (
    <section id="about" ref={ref} className="relative isolate px-5 py-28 sm:px-8 sm:py-36 lg:py-44" aria-labelledby="about-title">
      <div className="mx-auto max-w-[1280px]">
        <Reveal><Kicker index="01">{a.kicker}</Kicker></Reveal>

        <div className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* editorial copy */}
          <div className="lg:col-span-7">
            <h2 id="about-title" className="font-display text-[clamp(3.4rem,12.5vw,6rem)] font-extrabold leading-[0.88] tracking-[-0.045em] text-floral sm:text-[clamp(4.5rem,11vw,8rem)] lg:text-[clamp(5.4rem,9.4vw,9.4rem)]">
              <Lines lines={[a.titleTop]} />
              <Lines lines={[a.titleBottom]} delay={0.12} lineClassName="font-serif font-normal italic tracking-[-0.03em] text-bone" />
            </h2>

            <div className="mt-12 max-w-2xl space-y-6">
              <Reveal delay={0.05}>
                <p className="border-l border-burgundy pl-6 font-display text-xl font-medium leading-snug tracking-tight text-floral sm:text-2xl">{a.paragraphs[0]}</p>
              </Reveal>
              {a.paragraphs.slice(1).map((t, i) => (
                <Reveal key={i} delay={0.1 + i * 0.08}><p className="text-base leading-[1.85] text-bone/80 sm:text-[17px]">{t}</p></Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="glass glass-olive mt-12 flex max-w-xl divide-x divide-bone/10 rounded-3xl">
              <Counter to={certs.length} label="Certificates" />
              <Counter to={site.projects.length} label="Projects" />
              <Counter to={site.explored.items.length} label="Tools explored" />
            </Reveal>
          </div>

          {/* asymmetric portrait */}
          <div className="relative lg:col-span-5">
            <motion.div style={{ y: labelY }} className="absolute -right-2 top-0 z-0 hidden origin-top-right font-mono text-[10px] uppercase tracking-[0.5em] text-bone/40 [writing-mode:vertical-rl] lg:block" aria-hidden>
              Curious · Learning · Building
            </motion.div>
            <motion.div style={{ y: photoY }} className="relative mx-auto max-w-[440px] lg:ml-auto lg:mr-8 lg:mt-24" >
              <Reveal y={60}>
                <motion.div {...tilt.handlers} style={tilt.enabled ? { rotateX: tilt.rotateX, rotateY: tilt.rotateY, transformPerspective: 1100 } : undefined} className="relative">
                  <div className="glass glass-olive relative aspect-[4/5] overflow-hidden rounded-[2rem] p-2.5">
                    <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                      <div className="absolute inset-0" style={{ background: 'radial-gradient(90% 70% at 50% 100%, rgba(142,19,48,.85), rgba(109,0,26,.5) 50%, rgba(17,18,13,.9) 100%)' }} />
                      {photo.src ? (
                        photo.cutout ? (
                          <img src={asset(photo.src)} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[50%_8%] drop-shadow-[0_20px_30px_rgba(0,0,0,.5)]" />
                        ) : (
                          <SmartImage src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} className="absolute inset-0 h-full w-full" imgClassName="h-full w-full object-cover" />
                        )
                      ) : (
                        <ImagePlaceholder className="absolute inset-0" label="Second photo" hint="Set aboutPhoto.src in content/site.js" />
                      )}
                      <div className="anim-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-smoky/80 to-transparent" />
                    </div>
                    <ReplaceButton slotKey="aboutPhoto" overridden={photo.overridden} className="right-5 top-5" label="Replace photo" maxW={1400} />
                  </div>
                  {/* overlapping glass caption */}
                  <div className="glass absolute -bottom-8 -left-4 flex items-center gap-3 rounded-2xl py-3.5 pl-3.5 pr-6 sm:-left-14">
                    <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy/70"><GraduationCap className="h-5 w-5 text-floral" strokeWidth={1.5} /></span>
                    <span className="relative z-10 leading-tight">
                      <span className="block font-display text-sm font-semibold">Student</span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-bone/70">IDN Boarding School</span>
                    </span>
                  </div>
                  <div className="anim-float pointer-events-none absolute -right-5 -top-5 hidden sm:block" aria-hidden><div className="orb h-14 w-14" /></div>
                </motion.div>
              </Reveal>
            </motion.div>
          </div>
        </div>

        {/* character traits — thin editorial rules */}
        <div className="mt-28 sm:mt-36">
          <Reveal className="mb-8 flex items-end justify-between gap-6">
            <h3 className="font-serif text-3xl italic text-bone sm:text-4xl">What drives me</h3>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-bone/50 sm:block">{String(a.traits.length).padStart(2, '0')} principles</span>
          </Reveal>
          <ul className="border-t border-bone/15">
            {a.traits.map((t, i) => (
              <Reveal as="li" key={t} delay={i * 0.06} y={20} className="group relative border-b border-bone/15">
                <span aria-hidden className="absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-burgundy/40 to-transparent transition-all duration-700 ease-out group-hover:w-full" />
                <div className="relative flex items-center gap-5 py-6 transition-transform duration-500 ease-out group-hover:translate-x-3 sm:gap-10 sm:py-8">
                  <span className="w-8 font-mono text-xs text-bone/50 sm:w-12">0{i + 1}</span>
                  <span className="flex-1 font-display text-xl font-medium tracking-tight text-floral/90 transition-colors group-hover:text-floral sm:text-3xl lg:text-4xl">{t}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 -translate-x-3 text-bone opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 sm:h-7 sm:w-7" strokeWidth={1.25} />
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
