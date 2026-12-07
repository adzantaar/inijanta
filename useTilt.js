import { useMotionValue, useSpring, useTransform } from 'motion/react'
import { useFinePointer, usePrefersReduced } from './useEnv'

/** 3D tilt following the pointer. Returns motion values + handlers. */
export function useTilt({ max = 8, scale = 1.0, stiffness = 180, damping = 18 } = {}) {
  const fine = useFinePointer()
  const reduce = usePrefersReduced()
  const enabled = fine && !reduce
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness, damping, mass: 0.6 })
  const sy = useSpring(py, { stiffness, damping, mass: 0.6 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const glareX = useTransform(sx, [0, 1], ['0%', '100%'])
  const glareY = useTransform(sy, [0, 1], ['0%', '100%'])
  const shiftX = useTransform(sx, [0, 1], [10, -10])
  const shiftY = useTransform(sy, [0, 1], [8, -8])
  const onPointerMove = (e) => {
    if (!enabled || e.pointerType === 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onPointerLeave = () => { px.set(0.5); py.set(0.5) }
  return { enabled, rotateX, rotateY, glareX, glareY, shiftX, shiftY, scale, handlers: { onPointerMove, onPointerLeave } }
}
