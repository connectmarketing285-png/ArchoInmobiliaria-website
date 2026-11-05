import { useSearchParams } from 'react-router'
import { FondoTopo } from '../components/FondoTopo'
import { Tarjeta } from '../components/Tarjeta'
import { TIPOS, coincide, obtenerPropiedades, type Operacion, type Tipo } from '../data/propiedades'
import { useModo } from '../modo'

const propiedades = obtenerPropiedades()
const TIPOS_LISTA = Object.keys(TIPOS) as Tipo[]

function Chip({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className={`min-h-11 rounded-full border px-4 text-[15px] font-bold transition-colors duration-200 ${
        activo
          ? 'border-verde-profundo bg-verde-profundo text-crema'
          : 'border-verde-profundo/15 bg-blanco text-verde-profundo hover:border-verde-profundo/40'
      }`}
    >
      {children}
    </button>
  )
}

export function Propiedades() {
  const { modo, cambiar } = useModo()
  const [params, setParams] = useSearchParams()
  const tipoParam = params.get('tipo')
  const tipo: Tipo | 'todos' = tipoParam && tipoParam in TIPOS ? (tipoParam as Tipo) : 'todos'
  const zona = params.get('zona') ?? ''

  const actualizar = (cambios: { tipo?: Tipo | 'todos'; zona?: string }) => {
    const q = new URLSearchParams(params)
    const t = cambios.tipo ?? tipo
    const z = cambios.zona ?? zona
    if (t === 'todos') q.delete('tipo')
    else q.set('tipo', t)
    if (z.trim()) q.set('zona', z)
    else q.delete('zona')
    setParams(q, { replace: true, preventScrollReset: true })
  }

  const lista = propiedades.filter((p) => coincide(p, modo, { tipo, zona }))

  return (
    <div className="relative isolate">
      <FondoTopo />
      <section className="mx-auto max-w-6xl px-5 pt-32 pb-12 lg:px-10 lg:pt-40">
        <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-bold">
          Propiedades {modo === 'venta' ? 'en venta' : 'en renta'}
        </h1>
        <p className="mt-3 max-w-[50ch] text-lg text-tinta-suave">
          Mientras publicamos el catálogo, estas fotos son de muestra y los datos aparecen como [marcadores].
        </p>

        <div className="mt-10 flex flex-col gap-5 rounded-[22px] bg-crema/60 p-4 lg:flex-row lg:flex-wrap lg:items-center lg:p-5">
          <div role="group" aria-label="Operación" className="flex gap-2">
            {(['venta', 'renta'] as Operacion[]).map((m) => (
              <Chip key={m} activo={modo === m} onClick={() => cambiar(m)}>
                {m === 'venta' ? 'Comprar' : 'Rentar'}
              </Chip>
            ))}
          </div>
          <span aria-hidden="true" className="hidden h-8 w-px bg-verde-profundo/15 lg:block" />
          <div role="group" aria-label="Tipo de inmueble" className="flex flex-wrap gap-2">
            <Chip activo={tipo === 'todos'} onClick={() => actualizar({ tipo: 'todos' })}>
              Todos
            </Chip>
            {TIPOS_LISTA.map((t) => (
              <Chip key={t} activo={tipo === t} onClick={() => actualizar({ tipo: t })}>
                {TIPOS[t]}
              </Chip>
            ))}
          </div>
          <label className="flex min-h-11 flex-1 items-center gap-2 rounded-full bg-blanco px-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-dorado-oscuro lg:min-w-60">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="shrink-0 text-tinta-suave">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="sr-only">Zona</span>
            <input
              type="search"
              value={zona}
              onChange={(e) => actualizar({ zona: e.target.value })}
              placeholder="Colonia o ciudad"
              autoComplete="address-level2"
              className="min-h-11 w-full bg-transparent text-base placeholder:text-tinta-suave focus:outline-none"
            />
          </label>
        </div>

        <p className="mt-8 text-[15px] text-tinta-suave" aria-live="polite">
          {lista.length === 1 ? '1 propiedad' : `${lista.length} propiedades`}
        </p>

        {lista.length > 0 ? (
          <div key={`${modo}-${tipo}`} className="aparece mt-5 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((p, i) => (
              <Tarjeta key={p.id} p={p} className={i === 0 ? 'sm:col-span-2 lg:row-span-1' : ''} />
            ))}
          </div>
        ) : (
          <div className="mt-8 max-w-prose rounded-[22px] border border-dashed border-verde-profundo/25 p-8">
            <h2 className="text-2xl font-bold">No hay propiedades con esos filtros</h2>
            <p className="mt-3 text-tinta-suave">
              Prueba con otro tipo de inmueble o quita la zona. Si no encuentras lo que buscas, escríbenos y lo buscamos
              contigo.
            </p>
            <button
              type="button"
              onClick={() => actualizar({ tipo: 'todos', zona: '' })}
              className="enlace-trazo mt-6 font-bold"
            >
              Ver todas
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
