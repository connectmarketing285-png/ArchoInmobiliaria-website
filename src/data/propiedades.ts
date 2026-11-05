/*
 * Catálogo de propiedades.
 *
 * La gestión del catálogo (archivo, CMS o portal) está SIN DECIDIR.
 * Este módulo es la única puerta de entrada a los datos: la UI solo
 * consume `Propiedad` y `obtenerPropiedades`, así que migrar a un CMS
 * o a un portal significa reescribir este archivo, no las páginas.
 *
 * TODO lo que hay aquí es de muestra: no existen propiedades reales todavía.
 * Sin precios, metros, ubicaciones ni disponibilidad inventados: la UI
 * muestra [MARCADORES] visibles donde falta el dato.
 */

export type Tipo = 'casa' | 'departamento' | 'local' | 'terreno'
export type Operacion = 'venta' | 'renta'

export interface Foto {
  src: string
  alt: string
}

export interface Propiedad {
  id: string
  tipo: Tipo
  operacion: Operacion
  /** Datos que el cliente aún no entrega: `null` se pinta como [MARCADOR]. */
  zona: string | null
  precio: string | null
  metros: string | null
  foto: Foto
}

export const TIPOS: Record<Tipo, string> = {
  casa: 'Casa',
  departamento: 'Departamento',
  local: 'Local comercial',
  terreno: 'Terreno',
}

export const OPERACIONES: Record<Operacion, { verbo: string; etiqueta: string }> = {
  venta: { verbo: 'Comprar', etiqueta: 'en venta' },
  renta: { verbo: 'Rentar', etiqueta: 'en renta' },
}

/*
 * Fotos de muestra (Unsplash, licencia Unsplash) solo para previsualizar.
 * Se reemplazan por las fotos del cliente; el crédito va en el pie.
 */
export function unsplash(id: string, ancho = 1200) {
  return `https://images.unsplash.com/photo-${id}?w=${ancho}&q=70&auto=format&fit=crop`
}

const p = (id: string, tipo: Tipo, operacion: Operacion, foto: string, alt: string): Propiedad => ({
  id,
  tipo,
  operacion,
  zona: null,
  precio: null,
  metros: null,
  foto: { src: unsplash(foto), alt },
})

const muestras: Propiedad[] = [
  p('v-01', 'casa', 'venta', '1706931176451-ff99d4357d2e', 'Fachada blanca de una casa con celosía de madera'),
  p('v-02', 'terreno', 'venta', '1777268209440-296c2bb6facf', 'Vista aérea de un terreno con árboles junto a una calle'),
  p('v-03', 'local', 'venta', '1778996369835-4371a9d503ca', 'Local comercial con fachada de vidrio y madera'),
  p('r-01', 'departamento', 'renta', '1759299595849-65b100d6375f', 'Edificio de departamentos con balcones de madera'),
  p('r-02', 'casa', 'renta', '1691819989685-ea30761390bf', 'Casa con cactus en el jardín frontal'),
  p('r-03', 'local', 'renta', '1780082723034-91b5dcdf4fca', 'Local comercial con aparador y cortina metálica'),
]

export function obtenerPropiedades(): Propiedad[] {
  return muestras
}

export interface Filtro {
  tipo: Tipo | 'todos'
  zona: string
}

export function coincide(p: Propiedad, operacion: Operacion, f: Filtro): boolean {
  if (p.operacion !== operacion) return false
  if (f.tipo !== 'todos' && p.tipo !== f.tipo) return false
  const zona = f.zona.trim().toLowerCase()
  if (zona && !(p.zona ?? '').toLowerCase().includes(zona)) return false
  return true
}
