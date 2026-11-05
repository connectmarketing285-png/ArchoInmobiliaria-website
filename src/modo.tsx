import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Operacion } from './data/propiedades'

/*
 * Venta / Renta: la elección del visitante. Vive en la URL (#venta / #renta)
 * para poder compartir el enlace directo, y se cambia desde el hero, el menú
 * o el buscador sin volver al inicio. Por defecto: venta.
 */
interface ModoCtx {
  modo: Operacion
  cambiar: (m: Operacion) => void
}

const Ctx = createContext<ModoCtx>({ modo: 'venta', cambiar: () => {} })

const leer = (): Operacion => (window.location.hash === '#renta' ? 'renta' : 'venta')

export function ModoProvider({ children }: { children: ReactNode }) {
  const [modo, setModo] = useState<Operacion>(leer)

  const cambiar = useCallback((m: Operacion) => {
    setModo(m)
    const url = new URL(window.location.href)
    url.hash = m
    window.history.replaceState(window.history.state, '', url)
  }, [])

  useEffect(() => {
    const alCambiar = () => setModo(leer())
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  return <Ctx.Provider value={{ modo, cambiar }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useModo = () => useContext(Ctx)
