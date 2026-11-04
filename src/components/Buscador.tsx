import { useEffect, useId, useRef, type FormEvent, type ReactNode } from 'react'
import { OPERACIONES, TIPOS, type Filtro, type Operacion, type Tipo } from '../data/propiedades'
import { Colgante } from './Piezas'

function Chevron() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 8" className="pointer-events-none absolute right-1 bottom-4 h-2 w-3">
      <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const campo =
  'w-full min-h-12 appearance-none rounded-none border-0 border-b-2 border-verde-profundo bg-transparent py-2 pr-6 text-[1.0625rem] font-bold text-verde-profundo outline-offset-2 placeholder:font-normal placeholder:text-verde-medio'

function Renglon({ etiqueta, children }: { etiqueta: string; children: (id: string) => ReactNode }) {
  const id = useId()
  return (
    <div className="mt-3 flex items-end gap-3">
      <label htmlFor={id} className="w-12 shrink-0 pb-3 text-[1.0625rem]">
        {etiqueta}
      </label>
      <div className="relative flex-1">{children(id)}</div>
    </div>
  )
}

/**
 * «¿Dime qué buscas?»: la etiqueta grande que el visitante llena.
 * Cada cambio balancea la etiqueta en su aro y avisa al tablero.
 */
export function Buscador({
  filtro,
  onCambio,
  onEnviar,
  boton,
  titulo = '¿Dime qué buscas?',
  nivel = 1,
}: {
  filtro: Filtro
  onCambio: (f: Filtro) => void
  onEnviar?: (f: Filtro) => void
  boton?: string
  titulo?: string
  nivel?: 1 | 2
}) {
  const colgante = useRef<HTMLDivElement>(null)
  const anterior = useRef(`${filtro.tipo}|${filtro.operacion}`)

  // Balanceo corto, como una etiqueta que se toca. Solo si se permite movimiento.
  useEffect(() => {
    const actual = `${filtro.tipo}|${filtro.operacion}`
    if (actual === anterior.current) return
    anterior.current = actual
    const el = colgante.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.animate(
      [{ rotate: '0deg' }, { rotate: '1.6deg' }, { rotate: '-1deg' }, { rotate: '0.4deg' }, { rotate: '0deg' }],
      { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    )
  }, [filtro.tipo, filtro.operacion])

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    onEnviar?.(filtro)
  }

  const Titulo = nivel === 1 ? 'h1' : 'h2'

  return (
    <Colgante ref={colgante} grande activo>
      <form
        role="search"
        onSubmit={enviar}
        className="etiqueta etiqueta-grande lamina sobre-crema bg-crema px-6 pt-12 pb-6 text-verde-profundo sm:px-8"
      >
        <Titulo className="font-display text-[2.5rem] leading-[1.05] font-bold text-balance text-verde-profundo sm:text-5xl lg:text-[3.5rem]">
          {titulo}
        </Titulo>

        <div className="mt-5">
          <Renglon etiqueta="Busco">
            {(id: string) => (
              <>
                <select
                  id={id}
                  className={campo}
                  value={filtro.tipo}
                  onChange={(e) => onCambio({ ...filtro, tipo: e.target.value as Tipo | 'todos' })}
                >
                  <option value="todos">cualquier inmueble</option>
                  {(Object.keys(TIPOS) as Tipo[]).map((t) => (
                    <option key={t} value={t}>
                      {TIPOS[t].toLowerCase()}
                    </option>
                  ))}
                </select>
                <Chevron />
              </>
            )}
          </Renglon>
          <Renglon etiqueta="para">
            {(id: string) => (
              <>
                <select
                  id={id}
                  className={campo}
                  value={filtro.operacion}
                  onChange={(e) => onCambio({ ...filtro, operacion: e.target.value as Operacion | 'todas' })}
                >
                  <option value="todas">comprar o rentar</option>
                  {(Object.keys(OPERACIONES) as Operacion[]).map((o) => (
                    <option key={o} value={o}>
                      {OPERACIONES[o].verbo}
                    </option>
                  ))}
                </select>
                <Chevron />
              </>
            )}
          </Renglon>
          <Renglon etiqueta="en">
            {(id: string) => (
              <input
                id={id}
                type="text"
                autoComplete="address-level2"
                placeholder="colonia o ciudad"
                className={campo}
                value={filtro.zona}
                onChange={(e) => onCambio({ ...filtro, zona: e.target.value })}
              />
            )}
          </Renglon>
        </div>

        {boton && (
        <button
          type="submit"
          className="mt-7 flex min-h-13 w-full items-center justify-center rounded-full bg-verde-profundo px-6 text-[1.0625rem] font-bold text-blanco transition-colors duration-200 hover:bg-verde-medio active:scale-[0.99]"
        >
          {boton}
        </button>
        )}
      </form>
    </Colgante>
  )
}
