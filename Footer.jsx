import { ArrowUp } from 'lucide-react'
import { site } from '../content/site'
import { scrollToId } from '../lib/scroll'
import { CONTACT_ICONS } from './Contact'
import { Magnetic } from './ui'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative px-5 pb-8 sm:px-8">
      <div className="glass glass-olive mx-auto max-w-[1280px] rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
        <div className="relative z-10 grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="glass glass-burgundy flex h-11 w-11 items-center justify-center rounded-full font-display text-sm font-extrabold">{site.person.monogram}</span>
              <span className="font-display text-xl font-bold tracking-tight">{site.person.fullName}</span>
            </div>
            <p className="mt-5 font-serif text-2xl italic text-bone">{site.footer.tagline}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {site.nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id) }} className="group inline-flex items-center gap-2 text-bone/75 transition-colors hover:text-floral">
                    <span className="h-px w-3 bg-bone/40 transition-all duration-300 group-hover:w-6 group-hover:bg-floral" />{n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5 md:col-span-3 md:justify-end">
            {site.contact.links.map((l) => {
              const Icon = CONTACT_ICONS[l.icon]
              if (!Icon) return null
              const ext = !l.href.startsWith('mailto:')
              return (
                <Magnetic key={l.id} strength={0.35}>
                  <a href={l.href} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} aria-label={l.label} title={l.label}
                    className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full text-bone transition-colors hover:text-floral">
                    <Icon className="relative z-10 h-[18px] w-[18px]" strokeWidth={1.5} />
                  </a>
                </Magnetic>
              )
            })}
          </div>
        </div>

        <div className="relative z-10 mt-10 flex flex-col-reverse items-start justify-between gap-5 border-t border-bone/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] tracking-wider text-bone/60">© {year} {site.person.fullName}. All rights reserved.</p>
          <button type="button" onClick={() => scrollToId('home')} className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70 transition-colors hover:text-floral">
            Back to top <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition-transform duration-500 group-hover:-translate-y-1"><ArrowUp className="h-4 w-4" /></span>
          </button>
        </div>
      </div>
    </footer>
  )
}
