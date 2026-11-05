import { OPERACIONES, TIPOS, type Propiedad } from '../data/propiedades'

/*
 * Una propiedad: la foto manda. Los datos que el cliente aún no entrega se
 * muestran como [MARCADOR] visible, nunca inventados.
 */
export function Tarjeta({ p, grande = false, className = '' }: { p: Propiedad; grande?: boolean; className?: string }) {
  return (
    <article className={`group ${className}`}>
      <div
        className={`overflow-hidden rounded-[20px] bg-crema ${grande ? 'aspect-[4/3] lg:aspect-auto lg:h-[calc(100%-4.5rem)]' : 'aspect-[4/3]'}`}
      >
        <img
          src={p.foto.src}
          alt={p.foto.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-[900ms] ease-salida group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-3.5 text-xl font-bold">
        {TIPOS[p.tipo]} {OPERACIONES[p.operacion].etiqueta}
      </h3>
      <p className="marca mt-0.5">
        {p.zona ?? '[Zona]'} · {p.precio ?? '[Precio]'} · {p.metros ?? '[m²]'}
      </p>
    </article>
  )
}
