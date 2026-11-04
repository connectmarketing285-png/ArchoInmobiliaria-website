import { forwardRef, type CSSProperties, type ReactNode } from 'react'

/*
 * Piezas del tablero. El latón está en dorado oscuro en reposo y en dorado
 * claro cuando es la señal activa (filtro que coincide, o hover sobre un
 * enlace: `group-hover`).
 */

const laton = (activo: boolean) =>
  activo ? 'text-dorado-claro' : 'text-dorado-oscuro group-hover:text-dorado-claro'

/** Gancho de latón atornillado al riel. */
export function Gancho({ activo = false, grande = false }: { activo?: boolean; grande?: boolean }) {
  const s = grande ? 1.5 : 1
  return (
    <svg
      aria-hidden="true"
      width={20 * s}
      height={28 * s}
      viewBox="0 0 20 28"
      className={`relative z-20 block shrink-0 transition-colors duration-300 ${laton(activo)}`}
    >
      <circle cx="10" cy="6" r="5.5" fill="currentColor" />
      <circle cx="10" cy="6" r="1.6" fill="var(--color-verde-profundo)" />
      <path d="M10 11v9a3.5 3.5 0 0 0 7 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Aro del llavero: pasa por detrás de la etiqueta y asoma por su ojal. */
function Aro({ activo, grande }: { activo: boolean; grande: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative z-0 -mt-2.5 block rounded-full border-[3px] border-current transition-colors duration-300 ${laton(
        activo,
      )} ${grande ? 'size-14' : 'size-12'}`}
    />
  )
}

/**
 * Llave ensartada en el aro. Cuelga del lado izquierdo del aro, por fuera
 * de la etiqueta (el ojal va en el hombro izquierdo), así se ve completa.
 */
function Llave({ activo }: { activo: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 96"
      style={{ left: 'calc(var(--ojal-x) - 2.25rem)' }}
      className={`absolute top-[0.1875rem] z-[5] h-16 w-[1.6875rem] origin-[50%_16%] rotate-[14deg] transition-colors duration-300 ${laton(
        activo,
      )}`}
    >
      <path
        fill="currentColor"
        stroke="var(--color-verde-profundo)"
        strokeWidth="2.5"
        paintOrder="stroke"
        fillRule="evenodd"
        d="M20 3a13 13 0 1 1 0 26a13 13 0 1 1 0-26zm0 8a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM16.5 29h7v61h-7zM23.5 66h8v5h-4v4h4v5h-8zM23.5 84h6v6h-6z"
      />
    </svg>
  )
}

/**
 * Algo que cuelga del tablero: (riel) → gancho → aro → etiqueta.
 * - `riel`: clases del tramo de riel donde se atornilla el gancho; tramos
 *   vecinos en una fila se unen en un solo riel.
 * - `llave`: cuelga una llave del aro. Requiere `ojalX`: el ojal se corre al
 *   hombro izquierdo y la llave cae por fuera de la etiqueta.
 * - `inclinacion`: reposo natural, en grados, girando desde el gancho.
 */
export const Colgante = forwardRef<
  HTMLDivElement,
  {
    activo?: boolean
    grande?: boolean
    riel?: string
    llave?: boolean
    ojalX?: string
    inclinacion?: number
    balanceoHover?: boolean
    className?: string
    children: ReactNode
  }
>(function Colgante(
  { activo = false, grande = false, riel, llave = false, ojalX, inclinacion = 0, balanceoHover = false, className = '', children },
  ref,
) {
  const lateral = Boolean(ojalX)
  const vars = (lateral ? { '--ojal-x': ojalX } : undefined) as CSSProperties | undefined
  const reposo: CSSProperties = {
    ...(inclinacion ? { rotate: `${inclinacion}deg` } : {}),
    ...(lateral ? { transformOrigin: `${ojalX} 0` } : {}),
  }
  // Con ojal lateral, gancho y aro se alinean al ojal en vez de al centro.
  const alGancho = lateral ? { marginLeft: `calc(${ojalX} - ${grande ? 15 : 10}px)` } : undefined
  const alAro = lateral ? { marginLeft: `calc(${ojalX} - ${grande ? 28 : 24}px)` } : undefined
  return (
    <div style={vars} className={`relative flex flex-col ${lateral ? 'items-start' : 'items-center'} ${className}`}>
      {riel && <span aria-hidden="true" className={`riel absolute top-0 ${riel}`} />}
      <span style={alGancho} className="relative z-20 block">
        <Gancho activo={activo} grande={grande} />
      </span>
      {/* El balanceo gira desde el gancho: el contenedor incluye aro, llave y etiqueta. */}
      <div
        ref={ref}
        style={reposo}
        className={`relative flex w-full flex-col ${lateral ? 'items-start' : 'origin-top items-center'} ${
          balanceoHover ? 'group-hover:animate-balanceo' : ''
        }`}
      >
        <span style={alAro} className="relative z-0 block">
          <Aro activo={activo} grande={grande} />
        </span>
        {llave && lateral && <Llave activo={activo} />}
        <div className={`colgante relative z-10 w-full ${grande ? '-mt-[1.625rem]' : '-mt-[1.125rem]'}`}>{children}</div>
      </div>
    </div>
  )
})

/** Flecha dibujada para las acciones. */
export function Flecha() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Tachuela de latón: clava una impresión al tablero. */
function Tachuela() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="absolute -top-2.5 left-1/2 z-10 size-5 -translate-x-1/2 drop-shadow-[0_3px_2px_rgb(1_22_11/0.6)]">
      <circle cx="10" cy="10" r="8" fill="var(--color-dorado-oscuro)" />
      <circle cx="8" cy="7.5" r="3" fill="rgb(255 255 255 / 0.28)" />
    </svg>
  )
}

/**
 * Impresión fotográfica clavada al tablero con una tachuela.
 * Si la foto es de muestra, lo dice sobre la propia impresión.
 */
export function Impresion({
  src,
  alt,
  muestra = true,
  giro = 0,
  proporcion = 'aspect-[4/3]',
  className = '',
  sizes = '(min-width: 1024px) 40vw, 90vw',
}: {
  src: string
  alt: string
  muestra?: boolean
  giro?: number
  proporcion?: string
  className?: string
  sizes?: string
}) {
  return (
    <figure style={giro ? { rotate: `${giro}deg` } : undefined} className={`colgante relative ${className}`}>
      <Tachuela />
      <div className="rounded-sm bg-crema p-2 pb-2 sm:p-2.5">
        <div className={`relative overflow-hidden rounded-[2px] bg-verde-medio ${proporcion}`}>
          <img src={src} alt={alt} sizes={sizes} loading="lazy" decoding="async" className="size-full object-cover" />
          {muestra && <FotoMuestra />}
        </div>
      </div>
    </figure>
  )
}

/** Rótulo sobre cualquier foto de stock provisional. */
export function FotoMuestra({ corto = false }: { corto?: boolean }) {
  return (
    <span
      title={corto ? 'Foto de muestra' : undefined}
      className="sello absolute bottom-2 left-2 border-0 bg-verde-profundo/85 text-[0.625rem] text-crema"
    >
      {corto ? 'Muestra' : 'Foto de muestra'}
    </span>
  )
}
