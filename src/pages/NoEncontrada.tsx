import { Link } from 'react-router'

export function NoEncontrada() {
  return (
    <section>
      <h1 className="text-3xl font-bold">Página no encontrada</h1>
      <p className="mt-4 text-crema">
        <Link to="/" className="text-dorado-claro underline underline-offset-4">
          Volver al inicio
        </Link>
      </p>
    </section>
  )
}
