import { useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy, Download, Pencil, RotateCcw, X } from 'lucide-react'
import { useContent } from '../context/ContentContext'
import { site } from '../content/site'
import { slug } from '../lib/utils'
import { lockScroll, unlockScroll } from '../lib/scroll'
import { useEffect } from 'react'

function buildExport(certs, images) {
  const files = []
  const out = certs.map((c) => {
    const o = { ...c }
    const fix = (key, suffix) => {
      if (o[key]?.startsWith('data:')) {
        const name = `${slug(c.title)}${suffix}.webp`
        files.push({ name, src: o[key] })
        o[key] = `assets/certificates/${name}`
      }
    }
    fix('image', ''); fix('thumb', '-thumb')
    return o
  })
  const imgs = Object.entries(images).map(([k, v]) => {
    const name = `${k}.webp`; files.push({ name, src: v.src }); return `${k}: assets/profile/${name}`
  })
  return { json: `certificates: ${JSON.stringify(out, null, 2)},`, files, imgs }
}

export default function ManagerDock() {
  const { allowed, editMode, setEditMode, toast, certs, images, resetAll, hasChanges } = useContent()
  const [exp, setExp] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!exp) return
    lockScroll(); const k = (e) => e.key === 'Escape' && setExp(null)
    window.addEventListener('keydown', k)
    return () => { unlockScroll(); window.removeEventListener('keydown', k) }
  }, [exp])

  if (!allowed) return null
  return (
    <>
      <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-2" data-cursor-hover>
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} role="status" className="glass glass-olive max-w-xs rounded-2xl px-4 py-3 text-xs text-floral">
              <span className="relative z-10">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div layout className="glass glass-olive flex items-center gap-1 rounded-full p-1.5" transition={{ type: 'spring', stiffness: 400, damping: 34 }}>
          <button type="button" onClick={() => setEditMode(!editMode)} aria-pressed={editMode}
            className={`relative z-10 flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition ${editMode ? 'bg-floral text-smoky' : 'text-floral hover:bg-white/10'}`}>
            {editMode ? <Check className="h-3.5 w-3.5" /> : <Pencil className="h-3.5 w-3.5" />}
            {editMode ? 'Done editing' : 'Edit content'}
          </button>
          {editMode && (
            <>
              <button type="button" onClick={() => setExp(buildExport(certs, images))} className="relative z-10 flex items-center gap-2 rounded-full px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-floral hover:bg-white/10"><Download className="h-3.5 w-3.5" />Export</button>
              {hasChanges && <button type="button" onClick={() => { if (confirm('Reset all edits and restore the defaults from site.js?')) resetAll() }} aria-label="Reset all edits" className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full text-floral hover:bg-white/10"><RotateCcw className="h-3.5 w-3.5" /></button>}
            </>
          )}
        </motion.div>
      </div>

      {createPortal(
        <AnimatePresence>
          {exp && (
            <motion.div className="fixed inset-0 z-[140] flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Export content">
              <div className="absolute inset-0 bg-smoky/75 backdrop-blur-xl" onClick={() => setExp(null)} />
              <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} className="glass glass-olive relative z-10 flex max-h-[88svh] w-full max-w-2xl flex-col rounded-[2rem] p-6 sm:p-8">
                <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                  <div className="mb-4 flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight">Make your edits permanent</h3>
                      <p className="mt-1 max-w-md text-sm text-bone/75">Edits are stored only in this browser. To publish them: save the images below into <code className="text-floral">public/assets/…</code>, then paste this block over <code className="text-floral">certificates</code> in <code className="text-floral">src/content/site.js</code>.</p>
                    </div>
                    <button type="button" onClick={() => setExp(null)} aria-label="Close" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5"><X className="h-5 w-5" /></button>
                  </div>
                  <textarea readOnly value={exp.json} className="min-h-[160px] flex-1 resize-none rounded-xl border border-bone/15 bg-smoky/60 p-4 font-mono text-[11px] leading-relaxed text-bone" />
                  {exp.files.length > 0 && (
                    <div className="mt-4 flex max-h-28 flex-wrap gap-2 overflow-y-auto">
                      {exp.files.map((f) => <a key={f.name} href={f.src} download={f.name} className="rounded-full bg-white/5 px-3 py-2 font-mono text-[10px] tracking-wider text-floral hover:bg-white/10">↓ {f.name}</a>)}
                    </div>
                  )}
                  {exp.imgs.length > 0 && <p className="mt-3 text-xs text-bone/60">Replaced images — use these filenames in site.js: {exp.imgs.join(' · ')}</p>}
                  <div className="mt-5 flex justify-end">
                    <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(exp.json); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {} }} className="glass glass-burgundy flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-floral">
                      <span className="relative z-10 flex items-center gap-2">{copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? 'Copied' : 'Copy code'}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
