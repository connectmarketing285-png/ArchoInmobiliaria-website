import { ESTADOS, OPERACIONES, TIPOS, type Propiedad } from '../data/propiedades'
import { Colgante } from './Piezas'

/** Una propiedad = una llave colgada con su etiqueta. */
// Reposo natural de cada etiqueta: nadie cuelga llaves perfectamente rectas.
const INCLINACIONES = [-1.4, 0.9, -0.6, 1.5, -1.1, 0.5]

function LlaveDelTablero({ p, i, coincide }: { p: Propiedad; i: number; coincide: boolean | null }) {
  const atenuada = coincide === false
  return (
    <li
      className={`transition-[opacity,filter] duration-500 ease-out ${atenuada ? 'opacity-35 saturate-50' : ''}`}
      aria-hidden={atenuada || undefined}
    >
      <Colgante
        activo={coincide === true}
        riel="-inset-x-[0.8125rem] sm:-inset-x-[1.3125rem]"
        llave
        ojalX="1.5rem"
        inclinacion={INCLINACIONES[i % INCLINACIONES.length]}
      >
        <article className="etiqueta flex min-h-44 flex-col bg-verde-medio px-3.5 pt-10 pb-4 sm:px-4 text-crema">
          <h3 className="text-base leading-tight font-bold sm:text-lg">{TIPOS[p.tipo]}</h3>
          <p className="mt-1 text-sm">{OPERACIONES[p.operacion].etiqueta}</p>
          <p className="mt-1 text-sm">{p.zona ?? 'Zona por publicar'}</p>
          <p className="mt-auto pt-4">
            <span className="sello">{ESTADOS[p.estado]}</span>
          </p>
        </article>
      </Colgante>
    </li>
  )
}

/**
 * El tablero: la cuadrícula de llaves.
 * `coincidencias` en null = sin filtro; si es un Set, las que no están se atenúan.
 */
export function Tablero({
  propiedades,
  coincidencias = null,
  className = '',
}: {
  propiedades: Propiedad[]
  coincidencias?: Set<string> | null
  className?: string
}) {
  return (
    <ul className={`grid grid-cols-1 gap-x-6 gap-y-8 pl-5 min-[360px]:grid-cols-2 sm:grid-cols-3 sm:gap-x-10 sm:pl-6 ${className}`}>
      {propiedades.map((p, i) => (
        <LlaveDelTablero key={p.id} p={p} i={i} coincide={coincidencias ? coincidencias.has(p.id) : null} />
      ))}
    </ul>
  )
}
