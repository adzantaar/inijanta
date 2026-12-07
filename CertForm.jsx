import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ImagePlus, Trash2, X } from 'lucide-react'
import { fileToImage, asset } from '../lib/utils'
import { lockScroll, unlockScroll } from '../lib/scroll'

const empty = { title: '', issuer: '', date: '', field: '', result: '', category: 'Olympiad', image: '', thumb: '', width: 0, height: 0 }

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-bone/70">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-bone/50">{hint}</span>}
    </label>
  )
}
const input = 'w-full rounded-xl border border-bone/15 bg-smoky/50 px-4 py-3 text-sm text-floral placeholder:text-bone/35 outline-none transition focus:border-bone/50 focus:bg-smoky/70'

export default function CertForm({ state, onClose, onSave, onDelete, categories }) {
  const open = !!state
  const edit = state?.mode === 'edit'
  const [v, setV] = useState(empty)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const first = useRef(null)

  useEffect(() => {
    if (!state) return
    setErr('')
    setV(state.mode === 'edit' ? { ...empty, ...state.cert } : { ...empty, category: categories[0] || 'Olympiad' })
  }, [state]) // eslint-disable-line

  useEffect(() => {
    if (!open) return
    lockScroll(); setTimeout(() => first.current?.focus(), 80)
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => { unlockScroll(); window.removeEventListener('keydown', k) }
  }, [open]) // eslint-disable-line

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))
  const pick = async (e) => {
    const f = e.target.files?.[0]; e.target.value = ''
    if (!f) return
    setBusy(true); setErr('')
    try {
      const full = await fileToImage(f, 1800, 0.86)
      const thumb = await fileToImage(f, 900, 0.78)
      setV((s) => ({ ...s, image: full.src, thumb: thumb.src, width: thumb.width, height: thumb.height }))
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  const submit = (e) => {
    e.preventDefault()
    if (!v.title.trim()) return setErr('Please add a certificate name.')
    if (!v.image) return setErr('Please upload the certificate image.')
    const { id, ...data } = v
    onSave({ ...data, title: v.title.trim(), issuer: v.issuer.trim(), date: v.date.trim() }, edit ? state.cert.id : null)
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[130] flex items-end justify-center sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label={edit ? 'Edit certificate' : 'Add certificate'}>
          <div className="absolute inset-0 bg-smoky/75 backdrop-blur-xl" onClick={onClose} />
          <motion.form onSubmit={submit} initial={{ y: 60, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass glass-olive relative z-10 max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] p-5 sm:rounded-[2rem] sm:p-8">
            <div className="relative z-10">
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone/60">{edit ? 'Edit' : 'New'}</p>
                  <h3 className="font-display text-2xl font-bold tracking-tight">{edit ? 'Edit certificate' : 'Add certificate'}</h3>
                </div>
                <button type="button" onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 hover:bg-white/10"><X className="h-5 w-5" /></button>
              </div>

              <div className="grid gap-5 sm:grid-cols-[200px_1fr]">
                <div>
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-bone/70">Image</span>
                  <label className="group relative flex aspect-[1.4] cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-bone/30 bg-smoky/50 transition hover:border-bone/60">
                    {v.image ? <img src={asset(v.thumb || v.image)} alt="Selected certificate preview" className="h-full w-full object-cover" />
                      : <span className="flex flex-col items-center gap-2 text-xs text-bone/60"><ImagePlus className="h-6 w-6" />{busy ? 'Processing…' : 'Upload image'}</span>}
                    {v.image && <span className="absolute inset-0 flex items-center justify-center bg-smoky/70 font-mono text-[10px] uppercase tracking-widest opacity-0 transition group-hover:opacity-100">{busy ? 'Processing…' : 'Replace image'}</span>}
                    <input type="file" accept="image/*" onChange={pick} className="sr-only" />
                  </label>
                </div>
                <div className="space-y-4">
                  <Field label="Certificate name *"><input ref={first} value={v.title} onChange={set('title')} className={input} placeholder="e.g. Olimpiade Sains Nasional 2026" /></Field>
                  <Field label="Organizer"><input value={v.issuer} onChange={set('issuer')} className={input} placeholder="Name of the organizer" /></Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Date"><input value={v.date} onChange={set('date')} className={input} placeholder="e.g. 10 May 2026" /></Field>
                    <Field label="Category"><input list="cert-cats" value={v.category} onChange={set('category')} className={input} placeholder="Olympiad" /><datalist id="cert-cats">{categories.map((c) => <option key={c} value={c} />)}</datalist></Field>
                  </div>
                </div>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Field / level (optional)"><input value={v.field} onChange={set('field')} className={input} placeholder="e.g. Informatika · SMP dan MTs" /></Field>
                <Field label="Result (optional)"><input value={v.result} onChange={set('result')} className={input} placeholder="e.g. Peserta Aktif" /></Field>
              </div>

              {err && <p role="alert" className="mt-4 rounded-xl bg-burgundy/40 px-4 py-2.5 text-sm text-floral">{err}</p>}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                {edit ? (
                  <button type="button" onClick={() => onDelete(state.cert.id)} className="flex items-center gap-2 rounded-full px-4 py-3 text-sm text-bone/80 transition hover:bg-burgundy/40 hover:text-floral"><Trash2 className="h-4 w-4" /> Delete</button>
                ) : <span />}
                <div className="flex gap-3">
                  <button type="button" onClick={onClose} className="rounded-full bg-white/5 px-6 py-3 text-sm text-bone hover:bg-white/10">Cancel</button>
                  <button type="submit" disabled={busy} className="glass glass-burgundy rounded-full px-7 py-3 text-sm font-semibold text-floral transition hover:brightness-125 disabled:opacity-50"><span className="relative z-10">{edit ? 'Save changes' : 'Add certificate'}</span></button>
                </div>
              </div>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
