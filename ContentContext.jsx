import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { site } from '../content/site'
import { fileToImage, slug } from '../lib/utils'

const Ctx = createContext(null)
export const useContent = () => useContext(Ctx)

const K_CERTS = 'aar.portfolio.certs.v1'
const K_IMGS = 'aar.portfolio.images.v1'
const K_EDIT = 'aar.portfolio.edit.v1'

const read = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb } catch { return fb } }

export function ContentProvider({ children }) {
  const allowed = site.features.contentManager
  const [certs, setCerts] = useState(() => read(K_CERTS, null) || site.certificates)
  const [images, setImages] = useState(() => read(K_IMGS, {}))
  const [editMode, setEditMode] = useState(() => allowed && read(K_EDIT, false))
  const [toast, setToast] = useState('')
  const timer = useRef()

  const say = useCallback((m) => { setToast(m); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(''), 3200) }, [])
  const persist = useCallback((k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); return true }
    catch { say('Browser storage is full — remove a few uploads or use smaller images.'); return false }
  }, [say])

  useEffect(() => { try { localStorage.setItem(K_EDIT, JSON.stringify(editMode)) } catch {} }, [editMode])

  const saveCerts = useCallback((next) => { if (persist(K_CERTS, next)) setCerts(next) }, [persist])

  const addCert = useCallback((c) => saveCerts([{ ...c, id: `${slug(c.title)}-${Date.now().toString(36)}` }, ...certs]), [certs, saveCerts])
  const updateCert = useCallback((id, patch) => saveCerts(certs.map((c) => (c.id === id ? { ...c, ...patch } : c))), [certs, saveCerts])
  const removeCert = useCallback((id) => saveCerts(certs.filter((c) => c.id !== id)), [certs, saveCerts])
  const resetAll = useCallback(() => {
    try { localStorage.removeItem(K_CERTS); localStorage.removeItem(K_IMGS) } catch {}
    setCerts(site.certificates); setImages({}); say('Everything is back to the defaults from site.js')
  }, [say])

  const setImageOverride = useCallback(async (key, file, maxW = 1800) => {
    try {
      const img = await fileToImage(file, maxW)
      const next = { ...images, [key]: img }
      if (persist(K_IMGS, next)) { setImages(next); say('Image replaced — saved in this browser') }
    } catch (e) { say(e.message) }
  }, [images, persist, say])
  const clearImageOverride = useCallback((key) => {
    const next = { ...images }; delete next[key]
    if (persist(K_IMGS, next)) setImages(next)
  }, [images, persist])

  const value = useMemo(() => ({
    allowed, editMode, setEditMode, toast, say,
    certs, addCert, updateCert, removeCert, resetAll,
    images, setImageOverride, clearImageOverride,
    hasChanges: certs !== site.certificates || Object.keys(images).length > 0,
  }), [allowed, editMode, toast, say, certs, addCert, updateCert, removeCert, resetAll, images, setImageOverride, clearImageOverride])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

/** Resolve an image slot: user override (from Edit mode) or the default in site.js */
export function useSlot(key, fallback) {
  const { images } = useContent()
  return images[key] ? { ...fallback, ...images[key], cutout: false, overridden: true } : { ...fallback, overridden: false }
}
