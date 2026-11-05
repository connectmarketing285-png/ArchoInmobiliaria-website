import { useEffect, useMemo, useRef } from 'react'

/*
 * Curvas de nivel: el patrón del fondo blanco. Terreno y ubicación, en
 * líneas verdes casi transparentes; una de cada cinco en latón.
 * Se desplaza un poco más lento que el contenido (respeta reduced-motion).
 */
function anillos(cx: number, cy: number, n: number, base: number, fase: number, achatado = 0.82) {
  const lineas: { d: string; maestra: boolean }[] = []
  for (let k = 1; k <= n; k++) {
    let d = ''
    for (let i = 0; i <= 140; i++) {
      const t = (i / 140) * Math.PI * 2
      const r =
        base * k * (1 + 0.13 * Math.sin(3 * t + k * 0.35 + fase) + 0.07 * Math.sin(5 * t - k * 0.22) + 0.04 * Math.sin(9 * t + k))
      d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t) * achatado).toFixed(1)}`
    }
    lineas.push({ d: `${d}Z`, maestra: k % 5 === 0 })
  }
  return lineas
}

export function FondoTopo({ variante = 0, className = '' }: { variante?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const lineas = useMemo(
    () =>
      variante === 0
        ? [...anillos(1250, 260, 22, 34, 0), ...anillos(160, 1450, 18, 38, 1.7)]
        : [...anillos(200, 300, 20, 36, 2.4), ...anillos(1300, 1300, 22, 34, 0.9)],
    [variante],
  )

  useEffect(() => {
    const svg = ref.current
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cuadro = { id: 0 }
    const mover = () => {
      cuadro.id = 0
      const top = svg.parentElement?.getBoundingClientRect().top ?? 0
      svg.style.transform = `translate3d(0, ${(top * 0.06).toFixed(1)}px, 0)`
    }
    const alScroll = () => {
      if (!cuadro.id) cuadro.id = requestAnimationFrame(mover)
    }
    window.addEventListener('scroll', alScroll, { passive: true })
    mover()
    return () => {
      window.removeEventListener('scroll', alScroll)
      cancelAnimationFrame(cuadro.id)
    }
  }, [])

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(transparent,#000_8%,#000_92%,transparent)] ${className}`}>
      <svg ref={ref} viewBox="0 0 1440 1700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        {lineas.map((l, i) => (
          <path
            key={i}
            d={l.d}
            fill="none"
            stroke={l.maestra ? 'rgb(146 110 48 / 0.3)' : 'rgb(5 56 30 / 0.1)'}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  )
}
