import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { ImagePlus, RotateCcw } from 'lucide-react'
import { cn, asset } from '../lib/utils'
import { useFinePointer, usePrefersReduced } from '../hooks/useEnv'
import { useContent } from '../context/ContentContext'

const EASE = [0.16, 1, 0.3, 1]

/* Scroll-triggered reveal (fade + rise, optional blur for headings) */
export function Reveal({ children, delay = 0, y = 32, blur = false, className, as = 'div', once = true, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, ...(blur ? { filter: 'blur(10px)' } : {}) }}
      whileInView={{ opacity: 1, y: 0, ...(blur ? { filter: 'blur(0px)' } : {}) }}
      viewport={{ once, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.0, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Masked line-by-line headline reveal */
export function Lines({ lines, className, lineClassName, delay = 0, stagger = 0.1, as = 'span' }) {
  const Tag = as
  return (
    <Tag className={cn('block', className)}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={cn('block will-change-transform', typeof lineClassName === 'function' ? lineClassName(i) : lineClassName)}
            initial={{ y: '112%', rotate: 2 }}
            whileInView={{ y: '0%', rotate: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1.1, delay: delay + i * stagger, ease: EASE }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/* Magnetic hover wrapper */
export function Magnetic({ children, strength = 0.28, className }) {
  const fine = useFinePointer()
  const reduce = usePrefersReduced()
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })
  const on = fine && !reduce
  return (
    <motion.div
      ref={ref}
      className={cn('inline-block', className)}
      style={on ? { x: sx, y: sy } : undefined}
      onPointerMove={(e) => {
        if (!on) return
        const r = ref.current.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}

/* Kicker label: "02 — About Me" */
export function Kicker({ index, children, className }) {
  return (
    <div className={cn('flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.28em] text-bone/70', className)}>
      <span className="text-floral">{index}</span>
      <span className="h-px w-10 bg-bone/40 sm:w-16" />
      <span>{children}</span>
    </div>
  )
}

/* Lazy image with blur-up fade, never shows a broken icon */
export function SmartImage({ src, alt, width, height, className, imgClassName, priority = false, fallback = null, style, imgStyle }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => { setLoaded(false); setFailed(false) }, [src])
  if (!src || failed) return fallback || <ImagePlaceholder className={className} label={alt} />
  return (
    <div className={cn('relative', className)} style={style}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-olive/20" aria-hidden />}
      <img
        src={asset(src)} alt={alt || ''} width={width} height={height}
        loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)} onError={() => setFailed(true)}
        className={cn('transition-[opacity,filter,transform] duration-[900ms] ease-out', loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md', imgClassName)}
        style={imgStyle}
      />
    </div>
  )
}

export function ImagePlaceholder({ className, label = 'Add photo', hint = 'Replace in content/site.js' }) {
  return (
    <div className={cn('glass glass-olive flex flex-col items-center justify-center gap-3 rounded-[inherit] text-center', className)}>
      <ImagePlus className="h-8 w-8 text-bone/70" strokeWidth={1.25} />
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70">{label || 'Add photo'}</span>
      <span className="px-6 text-xs text-bone/50">{hint}</span>
    </div>
  )
}

/* Floating "replace image" control — only visible in Edit mode */
export function ReplaceButton({ slotKey, overridden, className, maxW = 1600, label = 'Replace' }) {
  const { editMode, setImageOverride, clearImageOverride } = useContent()
  if (!editMode) return null
  return (
    <div className={cn('absolute z-30 flex items-center gap-1.5', className)} data-cursor-hover>
      <label className="glass glass-burgundy flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-floral transition hover:brightness-125">
        <ImagePlus className="h-3.5 w-3.5" /> {label}
        <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setImageOverride(slotKey, f, maxW); e.target.value = '' }} />
      </label>
      {overridden && (
        <button type="button" onClick={() => clearImageOverride(slotKey)} aria-label="Restore original image" className="glass flex h-8 w-8 items-center justify-center rounded-full text-floral">
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  )
}

/* Decorative glass shapes */
export function GlassOrb({ size = 120, className, style, variant = 'float' }) {
  return (
    <div className={cn(variant === 'float' ? 'anim-float' : 'anim-float-2', className)} style={style} aria-hidden>
      <div className="orb" style={{ width: size, height: size }} />
    </div>
  )
}
export function GlassRing({ size = 220, className, style }) {
  return (
    <div className={cn('anim-spin', className)} style={style} aria-hidden>
      <div className="ring" style={{ width: size, height: size }} />
    </div>
  )
}
