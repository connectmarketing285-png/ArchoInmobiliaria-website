import { useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'

const enlaces = [
  { to: '/propiedades', label: 'Propiedades' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

const anio = new Date().getFullYear()

/*
 * Logotipo PROVISIONAL compuesto en Poppins (variante del brandbook sin símbolo).
 * Se reemplaza por el SVG oficial cuando la diseñadora lo entregue.
 */
function Logotipo() {
  return (
    <span className="flex flex-col leading-none text-blanco">
      <span className="text-[1.375rem] font-bold tracking-[0.02em]">ARCHO</span>
      <span className="mt-0.5 text-[0.625rem] tracking-[0.24em]">INMOBILIARIA</span>
    </span>
  )
}

/* CTA provisional: el cliente aún no define la acción principal. */
function AgendaCita({ className = '' }: { className?: string }) {
  return (
    <Link
      to="/contacto"
      className={`inline-flex min-h-11 items-center rounded-full bg-dorado-claro px-4 text-sm font-bold whitespace-nowrap text-verde-profundo transition-colors duration-200 hover:bg-crema ${className}`}
    >
      Agenda tu cita
    </Link>
  )
}

function IconoMenu({ abierto }: { abierto: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6">
      {abierto ? (
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  )
}

export function Layout() {
  // El menú se abre "en" una ruta; al navegar deja de coincidir y se cierra solo.
  const { pathname } = useLocation()
  const [menuEn, setMenuEn] = useState<string | null>(null)
  const menu = menuEn === pathname

  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-50 rounded-full bg-crema px-4 py-3 font-bold text-verde-profundo focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>

      <header className="relative z-40 bg-verde-profundo">
        <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3 lg:py-4">
          <Link to="/" aria-label="ARCHO Inmobiliaria, inicio" className="mr-auto flex min-h-11 items-center">
            <Logotipo />
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {enlaces.map((e) => (
              <li key={e.to}>
                <NavLink
                  to={e.to}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center px-3 text-[0.9375rem] transition-colors duration-200 hover:text-blanco ${
                      isActive ? 'font-bold text-blanco underline decoration-dorado-claro decoration-2 underline-offset-8' : ''
                    }`
                  }
                >
                  {e.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <AgendaCita className="md:ml-3" />

          <button
            type="button"
            className="-mr-2 flex size-11 items-center justify-center text-blanco md:hidden"
            aria-expanded={menu}
            aria-controls="menu-movil"
            aria-label={menu ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuEn(menu ? null : pathname)}
          >
            <IconoMenu abierto={menu} />
          </button>
        </nav>

        <div id="menu-movil" hidden={!menu} className="absolute inset-x-0 top-full bg-verde-profundo pb-6 md:hidden">
          <div className="riel" />
          <ul className="px-5 pt-4">
            {enlaces.map((e) => (
              <li key={e.to}>
                <NavLink
                  to={e.to}
                  className={({ isActive }) =>
                    `flex min-h-13 items-center border-b border-verde-medio text-xl ${isActive ? 'font-bold text-blanco' : ''}`
                  }
                >
                  {e.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main id="contenido">
        <Outlet />
      </main>

      <footer className="mt-24">
        <div className="riel" />
        <div className="mx-auto grid max-w-6xl gap-8 px-5 pt-12 pb-10 md:grid-cols-[1fr_auto]">
          <div>
            <Logotipo />
            <p className="mt-4 text-sm tracking-[0.08em]">Calidad · Compromiso · Confianza</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 md:justify-end">
            {enlaces.map((e) => (
              <li key={e.to}>
                <Link to={e.to} className="flex min-h-11 items-center hover:text-blanco hover:underline">
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-sm md:col-span-2">
            © {anio} ARCHO Inmobiliaria · Las fotografías son de muestra (Unsplash) mientras llegan las del catálogo.
          </p>
        </div>
      </footer>

      <ScrollRestoration />
    </>
  )
}
