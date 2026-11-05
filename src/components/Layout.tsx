import { useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'

const enlaces = [
  { to: '/propiedades', label: 'Propiedades' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

const anio = new Date().getFullYear()

/*
 * Logo oficial (PNG entregado por el cliente, recoloreado a blanco/verde con
 * fondo transparente, sin vectorizar). Se cambia por el SVG cuando llegue.
 */
function Logotipo({ alto = 'h-9 lg:h-10' }: { alto?: string }) {
  return (
    <img
      src="/logo/archo-inmobiliaria-blanco.png"
      alt="ARCHO Inmobiliaria"
      width={912}
      height={272}
      className={`block w-auto ${alto}`}
    />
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
          <Link to="/" aria-label="ARCHO Inmobiliaria, inicio" className="mr-auto flex min-h-11 shrink-0 items-center">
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
            <Logotipo alto="h-12" />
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
