export const cn = (...c) => c.filter(Boolean).join(' ')

/** Resolve a path from the content config (works for local assets, data URLs and http URLs). */
export function asset(p) {
  if (!p) return ''
  if (/^(data:|blob:|https?:)/.test(p)) return p
  return import.meta.env.BASE_URL + p.replace(/^\/+/, '')
}

export const slug = (s = '') =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 48) || 'item'

/** Compress an uploaded image file → { src (data URL), width, height } — keeps alpha via WebP. */
export function fileToImage(file, maxW = 1800, quality = 0.86) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) return reject(new Error('Please choose an image file.'))
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const r = Math.min(1, maxW / img.naturalWidth)
      const w = Math.round(img.naturalWidth * r)
      const h = Math.round(img.naturalHeight * r)
      const c = document.createElement('canvas')
      c.width = w; c.height = h
      c.getContext('2d').drawImage(img, 0, 0, w, h)
      let out = c.toDataURL('image/webp', quality)
      if (!out.startsWith('data:image/webp')) out = c.toDataURL('image/jpeg', quality)
      URL.revokeObjectURL(url)
      resolve({ src: out, width: w, height: h })
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not read that image.')) }
    img.src = url
  })
}
