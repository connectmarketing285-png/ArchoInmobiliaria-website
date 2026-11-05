import { Link } from 'react-router'
import { FondoTopo } from '../components/FondoTopo'

export function NoEncontrada() {
  return (
    <section className="relative isolate">
      <FondoTopo />
      <div className="mx-auto max-w-6xl px-5 pt-40 pb-24 lg:px-10">
        <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-bold">Esta puerta no lleva a ningún lado</h1>
        <p className="mt-4 text-lg text-tinta-suave">La página que buscas no existe o cambió de lugar.</p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-12 items-center rounded-full bg-verde-profundo px-7 font-bold text-crema hover:bg-verde-medio"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}
