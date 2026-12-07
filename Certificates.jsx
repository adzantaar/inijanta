import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, Expand, Pencil, Plus, Trash2, Award } from 'lucide-react'
import { site } from '../content/site'
import { useContent } from '../context/ContentContext'
import { Kicker, Lines, Reveal, SmartImage } from './ui'
import Lightbox from './Lightbox'
import CertForm from './CertForm'
import { cn } from '../lib/utils'

const INITIAL = 6
const EASE = [0.16, 1, 0.3, 1]

function CertCard({ c, i, onOpen, editMode, onEdit, onDelete }) {
  const [confirm, setConfirm] = useState(false)
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.09, ease: EASE }}
      className="mb-5 break-inside-avoid sm:mb-6"
    >
      <div className="group relative">
        <button type="button" onClick={() => onOpen(c.id)} data-cursor-label="View" aria-label={`Open certificate: ${c.title}`}
          className="glass glass-hover block w-full rounded-[1.6rem] p-2 text-left transition-transform duration-700 ease-out hover:-translate-y-1.5 focus-visible:-translate-y-1.5">
          <div className="relative overflow-hidden rounded-[1.15rem] bg-olive/20">
            <SmartImage src={c.thumb || c.image} alt={`${c.title} certificate`} width={c.width || 900} height={c.height || 636} className="w-full" imgClassName="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-smoky/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[1100ms] ease-out group-hover:translate-x-[300%]" />
            <span className="glass glass-burgundy absolute bottom-3 right-3 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full text-floral opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <Expand className="relative z-10 h-4 w-4" />
            </span>
          </div>
          <div className="px-3 pb-3 pt-4">
            <div className="mb-2.5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone/70">
              <span className="rounded-full bg-burgundy/60 px-2.5 py-1 text-floral">{c.category || 'Certificate'}</span>
              <span>{c.date}</span>
            </div>
            <h3 className="line-clamp-2 font-display text-[17px] font-semibold leading-snug tracking-tight text-floral">{c.title}</h3>
            <p className="mt-1 line-clamp-1 text-[13px] text-bone/70">{c.issuer}</p>
            {c.result && <p className="mt-3 flex items-center gap-1.5 text-xs text-bone"><Award className="h-3.5 w-3.5 text-bone/80" strokeWidth={1.5} />{c.result}</p>}
          </div>
        </button>

        {editMode && (
          <div className="absolute right-4 top-4 z-30 flex gap-1.5" data-cursor-hover>
            {confirm ? (
              <>
                <button type="button" onClick={() => onDelete(c.id)} className="glass glass-burgundy rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-floral">Delete?</button>
                <button type="button" onClick={() => setConfirm(false)} className="glass rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-floral">No</button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => onEdit(c)} aria-label={`Edit ${c.title}`} className="glass flex h-9 w-9 items-center justify-center rounded-full text-floral transition hover:brightness-150"><Pencil className="relative z-10 h-4 w-4" /></button>
                <button type="button" onClick={() => setConfirm(true)} aria-label={`Delete ${c.title}`} className="glass glass-burgundy flex h-9 w-9 items-center justify-center rounded-full text-floral transition hover:brightness-125"><Trash2 className="relative z-10 h-4 w-4" /></button>
              </>
            )}
          </div>
        )}
      </div>
    </motion.li>
  )
}

export default function Certificates() {
  const intro = site.certificatesIntro
  const { certs, editMode, addCert, updateCert, removeCert } = useContent()
  const [filter, setFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [openId, setOpenId] = useState(null)
  const [form, setForm] = useState(null) // null | {mode:'add'} | {mode:'edit', cert}

  const cats = useMemo(() => ['All', ...Array.from(new Set(certs.map((c) => c.category).filter(Boolean)))], [certs])
  const list = useMemo(() => certs.filter((c) => filter === 'All' || c.category === filter), [certs, filter])
  const visible = showAll || editMode ? list : list.slice(0, INITIAL)
  const hidden = list.length - visible.length

  return (
    <section id="certificates" className="relative isolate px-5 py-28 sm:px-8 sm:py-36" aria-labelledby="cert-title">
      <div className="mx-auto max-w-[1280px]">
        <Reveal><Kicker index="02">{intro.kicker}</Kicker></Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="cert-title" className="font-display text-[clamp(2.7rem,9.4vw,4.4rem)] font-extrabold leading-[0.92] tracking-[-0.04em] sm:text-[clamp(3.6rem,8vw,6rem)] lg:col-span-8 lg:text-[clamp(4rem,7vw,7rem)]">
            <Lines lines={['Certificates', '& Achievements']} lineClassName={(i) => (i === 1 ? 'font-serif font-normal italic tracking-[-0.02em] text-bone' : 'text-floral')} />
          </h2>
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="max-w-sm text-base leading-relaxed text-bone/75">{intro.text}</p>
          </Reveal>
        </div>

        {/* filter chips */}
        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-2" >
          <div role="tablist" aria-label="Filter certificates" className="flex flex-wrap gap-2">
            {cats.map((c) => {
              const n = c === 'All' ? certs.length : certs.filter((x) => x.category === c).length
              const on = filter === c
              return (
                <button key={c} role="tab" aria-selected={on} type="button" onClick={() => { setFilter(c); setShowAll(false) }}
                  className={cn('relative rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors', on ? 'text-floral' : 'text-bone/70 hover:text-floral')}>
                  {on ? <motion.span layoutId="cert-chip" transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="glass glass-burgundy absolute inset-0 rounded-full" /> : <span className="glass absolute inset-0 rounded-full opacity-60" />}
                  <span className="relative z-10">{c} <span className="ml-1 text-bone/60">{String(n).padStart(2, '0')}</span></span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* masonry gallery */}
        <ul key={filter} className="mt-10 columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3" aria-live="polite">
          {editMode && (
            <motion.li initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mb-5 break-inside-avoid sm:mb-6">
              <button type="button" onClick={() => setForm({ mode: 'add' })} className="glass glass-burgundy flex aspect-[1.6] w-full flex-col items-center justify-center gap-3 rounded-[1.6rem] border border-dashed border-bone/30 text-floral transition hover:brightness-125">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-floral/10"><Plus className="h-6 w-6" /></span>
                <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.2em]">Add certificate</span>
              </button>
            </motion.li>
          )}
          {visible.map((c, i) => (
            <CertCard key={c.id} c={c} i={i} onOpen={setOpenId} editMode={editMode} onEdit={(cert) => setForm({ mode: 'edit', cert })} onDelete={removeCert} />
          ))}
        </ul>

        {list.length === 0 && (
          <div className="glass mt-8 rounded-3xl p-10 text-center text-bone/70">No certificates here yet{editMode ? ' — add your first one above.' : '.'}</div>
        )}

        {hidden > 0 && (
          <Reveal className="mt-10 flex justify-center">
            <button type="button" onClick={() => setShowAll(true)} className="glass glass-hover group flex items-center gap-3 rounded-full py-3.5 pl-7 pr-5 font-display text-[15px] font-semibold text-floral">
              <span className="relative z-10">Show all {list.length} certificates</span>
              <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-floral/10 transition-transform duration-500 group-hover:translate-y-0.5"><ArrowDown className="h-4 w-4" /></span>
            </button>
          </Reveal>
        )}
      </div>

      <Lightbox items={list} openId={openId} setOpenId={setOpenId} />
      <CertForm state={form} onClose={() => setForm(null)} categories={cats.filter((c) => c !== 'All')}
        onSave={(data, id) => { id ? updateCert(id, data) : addCert(data); setForm(null) }}
        onDelete={(id) => { removeCert(id); setForm(null) }} />
    </section>
  )
}
