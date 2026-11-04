import { NavLink, Outlet, ScrollRestoration } from 'react-router'

const enlaces = [
  { to: '/propiedades', label: 'Propiedades' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

const anio = new Date().getFullYear()

// Esqueleto de fase 1: estructura y navegación, sin diseño todavía.
export function Layout() {
  return (
    <>
      <header className="border-b border-verde-medio">
        <nav aria-label="Principal" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-5 text-blanco">
          <NavLink to="/" className="flex min-h-11 items-center font-bold">
            ARCHO Inmobiliaria
          </NavLink>
          <ul className="flex flex-wrap gap-x-5">
            {enlaces.map((e) => (
              <li key={e.to}>
                <NavLink
                  to={e.to}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center ${isActive ? 'text-dorado-claro' : ''}`
                  }
                >
                  {e.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12">
        <Outlet />
      </main>

      <footer className="border-t border-verde-medio">
        <p className="mx-auto max-w-6xl px-5 py-6 text-sm">
          © {anio} ARCHO Inmobiliaria
        </p>
      </footer>

      <ScrollRestoration />
    </>
  )
}
