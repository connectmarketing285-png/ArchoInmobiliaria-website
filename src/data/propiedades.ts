/*
 * Catálogo de propiedades.
 *
 * La gestión del catálogo (archivo, CMS o portal) está SIN DECIDIR.
 * Este módulo es la única puerta de entrada a los datos: la UI solo
 * consume `Propiedad` y `obtenerPropiedades`, así que migrar a un CMS
 * o a un portal significa reescribir este archivo, no las páginas.
 *
 * TODO lo que hay aquí es MUESTRA: no existen propiedades reales todavía.
 * Sin precios, metros, ubicaciones ni disponibilidad inventados.
 */

export type Tipo = 'casa' | 'departamento' | 'local' | 'terreno'
export type Operacion = 'venta' | 'renta'
export type Estado = 'disponible' | 'apartada' | 'vendida' | 'provisional'

export interface Propiedad {
  id: string
  tipo: Tipo
  operacion: Operacion
  estado: Estado
  /** Zona tal como la dé el cliente. `null` mientras no exista. */
  zona: string | null
}

export const TIPOS: Record<Tipo, string> = {
  casa: 'Casa',
  departamento: 'Departamento',
  local: 'Local comercial',
  terreno: 'Terreno',
}

export const OPERACIONES: Record<Operacion, { verbo: string; etiqueta: string }> = {
  venta: { verbo: 'comprar', etiqueta: 'En venta' },
  renta: { verbo: 'rentar', etiqueta: 'En renta' },
}

export const ESTADOS: Record<Estado, string> = {
  disponible: 'Disponible',
  apartada: 'Apartada',
  vendida: 'Vendida',
  provisional: 'Provisional',
}

const muestras: Propiedad[] = [
  { id: 'muestra-01', tipo: 'casa', operacion: 'venta', estado: 'provisional', zona: null },
  { id: 'muestra-02', tipo: 'local', operacion: 'renta', estado: 'provisional', zona: null },
  { id: 'muestra-03', tipo: 'departamento', operacion: 'renta', estado: 'provisional', zona: null },
  { id: 'muestra-04', tipo: 'casa', operacion: 'renta', estado: 'provisional', zona: null },
  { id: 'muestra-05', tipo: 'terreno', operacion: 'venta', estado: 'provisional', zona: null },
  { id: 'muestra-06', tipo: 'local', operacion: 'venta', estado: 'provisional', zona: null },
]

export function obtenerPropiedades(): Propiedad[] {
  return muestras
}

export interface Filtro {
  tipo: Tipo | 'todos'
  operacion: Operacion | 'todas'
  zona: string
}

export const FILTRO_VACIO: Filtro = { tipo: 'todos', operacion: 'todas', zona: '' }

export function coincide(p: Propiedad, f: Filtro): boolean {
  if (f.tipo !== 'todos' && p.tipo !== f.tipo) return false
  if (f.operacion !== 'todas' && p.operacion !== f.operacion) return false
  const zona = f.zona.trim().toLowerCase()
  if (zona && !(p.zona ?? '').toLowerCase().includes(zona)) return false
  return true
}

export function filtroDesdeParams(params: URLSearchParams): Filtro {
  const tipo = params.get('tipo')
  const operacion = params.get('operacion')
  return {
    tipo: tipo && tipo in TIPOS ? (tipo as Tipo) : 'todos',
    operacion: operacion && operacion in OPERACIONES ? (operacion as Operacion) : 'todas',
    zona: params.get('zona') ?? '',
  }
}

export function filtroAParams(f: Filtro): string {
  const p = new URLSearchParams()
  if (f.tipo !== 'todos') p.set('tipo', f.tipo)
  if (f.operacion !== 'todas') p.set('operacion', f.operacion)
  if (f.zona.trim()) p.set('zona', f.zona.trim())
  const s = p.toString()
  return s ? `?${s}` : ''
}
