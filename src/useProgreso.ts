import { useEffect, useRef, useState } from 'react'

/*
 * Progreso de un elemento a través de la ventana, de 0 (su borde superior
 * entra por abajo) a 1 (su borde inferior sale por arriba). Con
 * `fijo = true` mide el recorrido de una sección con hijo `sticky`
 * (0 cuando su borde superior toca arriba, 1 cuando su final toca abajo).
 * Con reduced-motion devuelve 1: todo aparece completo, sin animar.
 */
export function useProgreso<T extends HTMLElement>(fijo = false) {
  const ref = useRef<T>(null)
  const [p, setP] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0))

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cuadro = { id: 0 }
    const medir = () => {
      cuadro.id = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const v = fijo ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (r.height + vh)
      setP(Math.min(1, Math.max(0, v)))
    }
    const alScroll = () => {
      if (!cuadro.id) cuadro.id = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      cancelAnimationFrame(cuadro.id)
    }
  }, [fijo])

  return [ref, p] as const
}
