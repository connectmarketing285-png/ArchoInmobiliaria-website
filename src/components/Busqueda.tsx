import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { TIPOS, type Tipo } from '../data/propiedades'
import { useModo } from '../modo'

/*
 * Buscador sencillo: tipo + zona, respeta Comprar/Rentar del momento y
 * lleva al catálogo con esos filtros.
 */
export function Busqueda({ className = '' }: { className?: string }) {
  const { modo } = useModo()
  const navigate = useNavigate()
  const [tipo, setTipo] = useState<Tipo | 'todos'>('todos')
  const [zona, setZona] = useState('')

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    const q = new URLSearchParams()
    if (tipo !== 'todos') q.set('tipo', tipo)
    if (zona.trim()) q.set('zona', zona.trim())
    const s = q.toString()
    navigate(`/propiedades${s ? `?${s}` : ''}#${modo}`)
  }

  return (
    <form
      role="search"
      onSubmit={enviar}
      className={`flex flex-col gap-2 rounded-[22px] border border-verde-profundo/10 bg-blanco p-2 shadow-[0_10px_30px_rgb(5_56_30/0.08)] sm:flex-row sm:items-center sm:rounded-full ${className}`}
    >
      <label className="sr-only" htmlFor="busca-tipo">
        Tipo de inmueble
      </label>
      <select
        id="busca-tipo"
        value={tipo}
        onChange={(e) => setTipo(e.target.value as Tipo | 'todos')}
        className="min-h-12 rounded-full bg-crema/60 pr-9 pl-4 text-base font-bold sm:w-60"
      >
        <option value="todos">Cualquier inmueble</option>
        {(Object.keys(TIPOS) as Tipo[]).map((t) => (
          <option key={t} value={t}>
            {TIPOS[t]}
          </option>
        ))}
      </select>
      <label className="sr-only" htmlFor="busca-zona">
        Zona
      </label>
      <input
        id="busca-zona"
        type="search"
        autoComplete="address-level2"
        value={zona}
        onChange={(e) => setZona(e.target.value)}
        placeholder={modo === 'venta' ? 'Colonia o ciudad para comprar' : 'Colonia o ciudad para rentar'}
        className="min-h-12 flex-1 rounded-full px-4 text-base placeholder:text-tinta-suave focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dorado-oscuro"
      />
      <button
        type="submit"
        className="min-h-12 rounded-full bg-verde-profundo px-7 font-bold text-crema transition-colors hover:bg-verde-medio"
      >
        Buscar
      </button>
    </form>
  )
}
