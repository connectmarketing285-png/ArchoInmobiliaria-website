import { Link } from 'react-router'

export function NoEncontrada() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Página no encontrada</h1>
      <p className="mt-4">
        <Link to="/" className="inline-flex min-h-11 items-center font-bold text-blanco underline decoration-dorado-claro decoration-2 underline-offset-8 hover:decoration-crema">
          Volver al inicio
        </Link>
      </p>
    </section>
  )
}
