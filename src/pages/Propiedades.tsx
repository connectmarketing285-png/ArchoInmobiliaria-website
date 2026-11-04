import { useSearchParams } from 'react-router'
import { Buscador } from '../components/Buscador'
import { Tablero } from '../components/Tablero'
import { coincide, filtroAParams, filtroDesdeParams, obtenerPropiedades, type Filtro } from '../data/propiedades'

const propiedades = obtenerPropiedades()

export function Propiedades() {
  const [params, setParams] = useSearchParams()
  const filtro = filtroDesdeParams(params)

  const lista = propiedades.filter((p) => coincide(p, filtro))

  const cambiar = (f: Filtro) => setParams(filtroAParams(f), { replace: true })

  return (
    <section aria-label="Catálogo de propiedades" className="luz [--luz-w:70%] [--luz-x:25%] [--luz-y:0%]">
      <div className="riel" />
      <div className="mx-auto -mt-3.5 grid max-w-6xl gap-x-12 gap-y-14 px-5 pb-16 lg:grid-cols-[minmax(0,24rem)_1fr]">
        <div className="lg:sticky lg:top-0 lg:self-start">
          <Buscador titulo="Propiedades" filtro={filtro} onCambio={cambiar} />
        </div>

        <div className="lg:pt-24">
          <p className="mb-8 text-sm" aria-live="polite">
            <strong className="font-bold text-blanco">
              {lista.length === 1 ? '1 llave' : `${lista.length} llaves`}
            </strong>{' '}
            · Etiquetas de muestra mientras publicamos el catálogo real.
          </p>

          {lista.length > 0 ? (
            <Tablero propiedades={lista} />
          ) : (
            <div className="max-w-prose">
              <h2 className="text-2xl font-bold">Ninguna llave coincide</h2>
              <p className="mt-3">
                Prueba con otro tipo de inmueble o quita la zona. Si no encuentras lo que buscas, escríbenos y lo buscamos
                contigo.
              </p>
              <button
                type="button"
                onClick={() => cambiar({ tipo: 'todos', operacion: 'todas', zona: '' })}
                className="mt-6 inline-flex min-h-11 items-center font-bold text-blanco underline decoration-dorado-claro decoration-2 underline-offset-8"
              >
                Ver todas las llaves
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="riel" />
    </section>
  )
}
