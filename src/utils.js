import { useRef, useState, useEffect } from 'react'

export function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el) } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

export const GOLD = '#c9a84c'
export const CREAM = '#f0ebe0'
export const BG = '#060906'
export const BG2 = '#0a0f0a'
