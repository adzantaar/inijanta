import { useEffect, useState } from 'react'

export function useMedia(query, initial = false) {
  const [m, setM] = useState(() => (typeof window === 'undefined' ? initial : window.matchMedia(query).matches))
  useEffect(() => {
    const mq = window.matchMedia(query)
    const h = () => setM(mq.matches)
    h(); mq.addEventListener('change', h)
    return () => mq.removeEventListener('change', h)
  }, [query])
  return m
}
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)')
export const usePrefersReduced = () => useMedia('(prefers-reduced-motion: reduce)')
