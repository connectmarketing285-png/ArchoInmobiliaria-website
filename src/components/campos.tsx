import { useId, type ReactNode } from 'react'

/*
 * Piezas compartidas de los formularios (Contacto y Vender): grupos de
 * botones que se contestan tocando, campos con etiqueta y error, y la
 * clase común de los inputs.
 */

export const campo =
  'w-full min-h-12 rounded-2xl border border-verde-profundo/15 bg-blanco px-4 text-base transition-colors placeholder:text-tinta-suave focus:border-verde-profundo focus:outline-none'

export function Grupo<T extends string>({
  titulo,
  opciones,
  valor,
  onCambio,
}: {
  titulo: string
  opciones: Record<T, string>
  valor: T
  onCambio: (v: T) => void
}) {
  const id = useId()
  return (
    <fieldset>
      <legend id={id} className="text-[15px] font-bold">
        {titulo}
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {(Object.keys(opciones) as T[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={valor === k}
            onClick={() => onCambio(k)}
            className={`min-h-11 rounded-full border px-4 text-[15px] font-bold transition-colors duration-200 ${
              valor === k
                ? 'border-verde-profundo bg-verde-profundo text-crema'
                : 'border-verde-profundo/15 bg-blanco hover:border-verde-profundo/40'
            }`}
          >
            {opciones[k]}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function Campo({
  etiqueta,
  error,
  children,
}: {
  etiqueta: string
  error?: string
  children: (id: string) => ReactNode
}) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="text-[15px] font-bold">
        {etiqueta}
      </label>
      <div className="mt-2">{children(id)}</div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm font-bold text-[#9b2c1f]">
          {error}
        </p>
      )}
    </div>
  )
}
