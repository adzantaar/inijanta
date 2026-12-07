import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { site } from '../content/site'
import { useSlot } from '../context/ContentContext'
import { Kicker, Lines, Reveal, ReplaceButton, SmartImage, Magnetic } from './ui'
import { useTilt } from '../hooks/useTilt'

const host = (u) => { try { return new URL(u).host } catch { return u } }

function ProjectCard({ p, i }) {
  const thumb = useSlot(`thumb-${p.id}`, p.thumbnail)
  const t = useTilt({ max: 7 })
  return (
    <Reveal y={70} delay={i * 0.12} className={i === 1 ? 'lg:mt-28' : ''}>
      <motion.article {...t.handlers}
        style={t.enabled ? { rotateX: t.rotateX, rotateY: t.rotateY, transformPerspective: 1300 } : undefined}
        className="glass glass-hover group relative rounded-[2rem] p-3 sm:rounded-[2.4rem] sm:p-4" data-cursor-label="Visit">
        {/* whole-card link (the labelled button below is the keyboard/screen-reader target) */}
        <a href={p.url} target="_blank" rel="noopener noreferrer" aria-hidden="true" tabIndex={-1} className="absolute inset-0 z-10 rounded-[inherit]" />
        {/* screenshot */}
        <div className="relative overflow-hidden rounded-[1.4rem] bg-smoky/60 ring-1 ring-bone/10 sm:rounded-[1.8rem]">
          <div className="flex items-center gap-2 border-b border-bone/10 bg-smoky/70 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-burgundy" /><span className="h-2.5 w-2.5 rounded-full bg-olive" /><span className="h-2.5 w-2.5 rounded-full bg-bone/60" />
            <span className="ml-3 flex-1 truncate rounded-full bg-white/5 px-3 py-1 text-center font-mono text-[10px] tracking-wider text-bone/60">{host(p.url)}</span>
          </div>
          <div className="relative aspect-[16/8.8] overflow-hidden">
            <SmartImage src={thumb.src} alt={thumb.alt} width={thumb.width} height={thumb.height} className="h-full w-full"
              imgClassName="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-smoky/80 via-smoky/0 to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-90" />
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-[1300ms] ease-out group-hover:translate-x-[320%]" />
            <ReplaceButton slotKey={`thumb-${p.id}`} overridden={thumb.overridden} className="left-4 top-4 !z-30" label="Replace screenshot" maxW={1600} />
          </div>
        </div>

        {/* meta */}
        <div className="relative px-3 pb-3 pt-6 sm:px-5 sm:pb-4">
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full bg-burgundy/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-floral ring-1 ring-floral/15">{p.category}</span>
            <span className="font-mono text-xs text-bone/50">0{i + 1} / 0{site.projects.length}</span>
          </div>
          <h3 className="mt-5 font-display text-[clamp(2.4rem,6vw,3.6rem)] font-extrabold leading-none tracking-[-0.04em] text-floral">{p.name}</h3>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-bone/80">{p.description}</p>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <Magnetic strength={0.18} className="relative z-20">
              <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Explore project ${p.name} (opens in a new tab)`}
                className="glass glass-burgundy flex items-center gap-3 rounded-full py-3.5 pl-6 pr-4 font-display text-[15px] font-semibold text-floral">
                <span className="relative z-10">Explore Project</span>
                <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-floral text-burgundy transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
              </a>
            </Magnetic>
            <span className="font-mono text-[11px] tracking-wider text-bone/50">{host(p.url)} ↗</span>
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Projects() {
  const s = site.projectsIntro
  return (
    <section id="projects" className="relative isolate px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="projects-title">
      <div className="mx-auto max-w-[1280px]">
        <Reveal><Kicker index="04">{s.kicker}</Kicker></Reveal>
        <h2 id="projects-title" className="mt-10 font-display text-[clamp(3rem,11vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.045em] sm:text-[clamp(4rem,9vw,7rem)] lg:text-[clamp(4.4rem,7.6vw,8rem)]">
          <Lines lines={['Selected', 'Projects']} lineClassName={(i) => (i === 1 ? 'font-serif font-normal italic tracking-[-0.02em] text-bone' : 'text-floral')} />
        </h2>

        <div className="mt-16 grid gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-10">
          {site.projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>

        <Reveal className="mx-auto mt-24 max-w-3xl text-center lg:mt-32" blur>
          <p className="font-serif text-2xl italic leading-snug text-bone sm:text-3xl lg:text-4xl">{site.projectsClosing}</p>
        </Reveal>
      </div>
    </section>
  )
}
