import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { ModoProvider, useModo } from '../modo'
import type { Operacion } from '../data/propiedades'

const enlaces = [
  { to: '/propiedades', label: 'Propiedades' },
  { to: '/vender', label: 'Vender' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

const anio = new Date().getFullYear()

/*
 * Sitio matriz de ARCHO. ARCHO Inmobiliaria vive en un subdominio de
 * archo.com.mx, así que siempre hay forma de volver. Confirmar la URL final.
 */
const SITIO_ARCHO = 'https://archo.com.mx'

function Flecha() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="shrink-0">
      <path d="M13 8H3M7 3.5 2.5 8 7 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function VolverArcho({ className = '', corto = false }: { className?: string; corto?: boolean }) {
  return (
    <a
      href={SITIO_ARCHO}
      aria-label="Volver al sitio de ARCHO"
      className={`min-h-11 items-center gap-2 whitespace-nowrap transition-colors ${className}`}
    >
      <Flecha />
      {corto ? (
        <>
          <span className="xl:hidden">ARCHO</span>
          <span className="hidden xl:inline">Volver a ARCHO</span>
        </>
      ) : (
        'Volver a ARCHO'
      )}
    </a>
  )
}

/*
 * Logo oficial (PNG del cliente recoloreado, fondo transparente, sin
 * vectorizar). Se cambia por el SVG cuando llegue.
 */
function Logo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/logo/archo-inmobiliaria-blanco.png"
      alt="ARCHO Inmobiliaria"
      width={912}
      height={272}
      className={`block w-auto ${className}`}
    />
  )
}

/* Comprar | Rentar con el indicador dorado que se desliza. */
function Conmutador() {
  const { modo, cambiar } = useModo()
  const opcion = (m: Operacion, texto: string) => (
    <button
      type="button"
      aria-pressed={modo === m}
      onClick={() => cambiar(m)}
      className={`relative z-10 min-h-10 px-3 text-[13px] font-bold whitespace-nowrap transition-colors duration-300 lg:px-4 lg:text-sm ${
        modo === m ? 'text-verde-profundo' : 'text-crema hover:text-blanco'
      }`}
    >
      {texto}
    </button>
  )
  return (
    <div role="group" aria-label="Qué buscas" className="relative grid shrink-0 grid-cols-2 rounded-full bg-crema/10 p-1">
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-dorado-claro transition-transform duration-500 ease-salida ${
          modo === 'renta' ? 'translate-x-full' : ''
        }`}
      />
      {opcion('venta', 'Comprar')}
      {opcion('renta', 'Rentar')}
    </div>
  )
}

function Menu() {
  const { pathname } = useLocation()
  const [compacto, setCompacto] = useState(false)
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null)
  const abierto = abiertoEn === pathname

  useEffect(() => {
    const alScroll = () => setCompacto(window.scrollY > 40)
    alScroll()
    window.addEventListener('scroll', alScroll, { passive: true })
    return () => window.removeEventListener('scroll', alScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
  }, [abierto])

  return (
    <>
      <header
        className={`sobre-verde fixed left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-verde-profundo text-crema shadow-[0_10px_30px_rgb(1_22_11/0.28)] transition-all duration-500 ease-salida ${
          compacto ? 'top-2 w-[min(980px,calc(100%-20px))] py-1 pr-1 pl-4' : 'top-3 w-[min(1180px,calc(100%-24px))] py-2 pr-2 pl-4 lg:pl-6'
        }`}
      >
        <Link to="/" aria-label="ARCHO Inmobiliaria, inicio" className="flex min-h-11 shrink-0 items-center">
          <Logo className={`transition-[height] duration-500 ${compacto ? 'h-6 lg:h-7' : 'h-7 lg:h-9'}`} />
        </Link>
        <nav aria-label="Principal" className="ml-3 hidden min-w-0 lg:block">
          <ul className="flex">
            {enlaces.map((e) => (
              <li key={e.to}>
                <NavLink
                  to={e.to}
                  className={({ isActive }) =>
                    `group relative flex min-h-11 items-center px-3 text-[15px] transition-colors hover:text-blanco ${isActive ? 'text-blanco' : ''}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {e.label}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-3 bottom-2 h-0.5 origin-left bg-dorado-claro transition-transform duration-300 ease-salida ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {!compacto && (
          <VolverArcho corto className="ml-auto hidden shrink-0 rounded-full px-3 text-sm text-crema/80 hover:bg-crema/10 hover:text-blanco xl:inline-flex" />
        )}
        <div className="ml-auto shrink-0 lg:ml-0">
          <Conmutador />
        </div>
        <Link
          to="/contacto"
          className="hidden min-h-11 shrink-0 items-center rounded-full bg-crema px-5 text-sm font-bold whitespace-nowrap text-verde-profundo transition-colors hover:bg-blanco lg:inline-flex"
        >
          Agenda tu cita
        </Link>
        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={abierto}
          aria-controls="menu-completo"
          onClick={() => setAbiertoEn(pathname)}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-crema/10 lg:hidden"
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
            <path d="M4 9h16M4 15h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      {/* Menú de celular: pantalla completa que nace del botón. */}
      <div
        id="menu-completo"
        role="dialog"
        aria-label="Menú"
        aria-modal="true"
        hidden={!abierto}
        className="sobre-verde fixed inset-0 z-[60] flex flex-col bg-verde-profundo px-6 pt-5 pb-8 text-crema lg:hidden"
      >
        <div className="flex items-center justify-between">
          <Logo className="h-7" />
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setAbiertoEn(null)}
            className="grid size-11 place-items-center rounded-full bg-crema/10"
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <VolverArcho className="mt-6 inline-flex self-start rounded-full bg-crema/10 px-4 text-[15px]" />
        <nav aria-label="Principal" className="mt-[7vh]">
          <ul>
            <li>
              <Link to="/" className="block py-2 text-[clamp(2rem,10vw,2.75rem)] font-bold">
                Inicio
              </Link>
            </li>
            {enlaces.map((e) => (
              <li key={e.to}>
                <NavLink to={e.to} className="block py-2 text-[clamp(2rem,10vw,2.75rem)] font-bold">
                  {e.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          to="/contacto"
          className="mt-auto inline-flex min-h-13 items-center self-start rounded-full bg-crema px-6 font-bold text-verde-profundo"
        >
          Agenda tu cita
        </Link>
      </div>
    </>
  )
}

function Pie() {
  return (
    <footer className="sobre-verde m-2.5 mt-10 rounded-[22px] bg-verde-profundo px-5 pt-16 pb-9 text-crema lg:m-6 lg:mt-16 lg:px-11 lg:pt-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <Logo className="h-14 lg:h-20" />
          <p className="mt-5 text-[15px] tracking-[0.04em]">Calidad · Compromiso · Confianza</p>
          <VolverArcho className="mt-6 inline-flex rounded-full border border-crema/25 px-4 text-[15px] hover:border-crema/60 hover:text-blanco" />
        </div>
        <ul className="flex flex-col gap-1 lg:items-end">
          {enlaces.map((e) => (
            <li key={e.to}>
              <Link to={e.to} className="inline-flex min-h-11 items-center text-lg hover:text-blanco">
                {e.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 text-sm text-crema/80 lg:col-span-2 lg:flex-row lg:justify-between">
          <p>[Teléfono] · [WhatsApp] · [Correo] · [Dirección]</p>
          <p>© {anio} ARCHO Inmobiliaria · Fotografías de muestra: Unsplash</p>
        </div>
      </div>
    </footer>
  )
}

export function Layout() {
  return (
    <ModoProvider>
      <a
        href="#contenido"
        className="sr-only z-[70] rounded-full bg-verde-profundo px-4 py-3 font-bold text-crema focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <Menu />
      <main id="contenido">
        <Outlet />
      </main>
      <Pie />
      <ScrollRestoration />
    </ModoProvider>
  )
}
