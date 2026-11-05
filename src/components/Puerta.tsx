import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { unsplash, type Operacion } from '../data/propiedades'
import { useModo } from '../modo'

/*
 * La puerta dividida: el hero. Dos hojas, Comprar y Rentar; la activa es
 * más grande. Al entrar, la puerta aparece cerrada (verde, tiradores de
 * latón, el símbolo sobre la rendija) y se abre: el momento fuerte del
 * sitio, una vez por carga de página. Elegir una hoja la abre a pantalla completa y
 * deja la otra como pestaña para volver.
 */

const HOJAS: Record<Operacion, { nombre: string; frase: string; accion: string; foto: string }> = {
  venta: {
    nombre: 'Comprar',
    frase: 'Aquí comienzan tus nuevas historias',
    accion: 'Ver casas y locales en venta',
    foto: '1706931176451-ff99d4357d2e',
  },
  renta: {
    nombre: 'Rentar',
    frase: 'Tu siguiente paso está a la vuelta de la esquina',
    accion: 'Ver propiedades en renta',
    foto: '1772797583328-f83bc3f94f80',
  },
}

const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// La puerta se abre una vez por carga de página (también al recargar), no al
// volver a Inicio desde el menú dentro del mismo sitio.
let yaSeAbrio = false

export function Puerta() {
  const { modo, cambiar } = useModo()
  const [elegido, setElegido] = useState(false)
  const [abierta, setAbierta] = useState(() => reducido() || yaSeAbrio)
  const [abriendo, setAbriendo] = useState(false)
  const raiz = useRef<HTMLElement>(null)
  const rendija = useRef<HTMLSpanElement>(null)
  const emblema = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (abierta) return
    const t = setTimeout(() => {
      setAbierta(true)
      setAbriendo(true)
      yaSeAbrio = true
    }, 450)
    return () => clearTimeout(t)
  }, [abierta])

  // El símbolo se centra sobre la rendija (las hojas no miden lo mismo).
  useLayoutEffect(() => {
    const ubicar = () => {
      const r = rendija.current
      const e = emblema.current
      if (!r || !e) return
      if (window.innerWidth >= 1024) {
        e.style.left = `${r.offsetLeft + r.offsetWidth / 2}px`
        e.style.top = '50%'
      } else {
        e.style.left = '50%'
        e.style.top = `${r.offsetTop + r.offsetHeight / 2}px`
      }
    }
    ubicar()
    window.addEventListener('resize', ubicar)
    return () => window.removeEventListener('resize', ubicar)
  }, [abierta])

  const elegir = (m: Operacion) => {
    cambiar(m)
    setElegido(true)
  }

  return (
    <section
      ref={raiz}
      aria-label="Qué buscas: comprar o rentar"
      className="relative flex h-svh min-h-[560px] flex-col p-2.5 pt-[84px] lg:flex-row lg:p-6 lg:pt-24"
    >
      {(['venta', 'renta'] as Operacion[]).map((m, i) => {
        const h = HOJAS[m]
        const activa = modo === m
        const plegada = elegido && !activa
        return (
          <div key={m} className="contents">
            {i === 1 && (
              <span ref={rendija} aria-hidden="true" className="relative shrink-0 basis-3 lg:basis-3.5">
                <span
                  className={`absolute top-1/2 right-[10%] left-[10%] h-0.5 -translate-y-1/2 bg-[linear-gradient(90deg,transparent,var(--color-dorado-claro),transparent)] shadow-[0_0_16px_3px_rgb(191_156_90/0.55)] lg:inset-y-[10%] lg:right-auto lg:left-1/2 lg:h-auto lg:w-0.5 lg:-translate-x-1/2 lg:translate-y-0 lg:bg-[linear-gradient(180deg,transparent,var(--color-dorado-claro),transparent)] ${
                    abriendo ? 'animate-destello' : 'animate-respira'
                  }`}
                />
              </span>
            )}
            <div
              className={`group relative flex min-h-16 basis-0 flex-col justify-end overflow-hidden rounded-[22px] text-crema transition-[flex-grow] duration-[850ms] ease-salida lg:min-h-0 lg:min-w-[76px] ${
                plegada ? 'grow-[0.0001]' : activa ? 'grow-[1.75]' : 'grow hover:grow-[1.25]'
              }`}
            >
              <img
                src={unsplash(h.foto, 1800)}
                alt=""
                fetchPriority={m === 'venta' ? 'high' : 'auto'}
                className={`absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-salida ${activa ? 'scale-100' : 'scale-[1.08]'}`}
              />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(5_56_30/0.05)_30%,rgb(5_56_30/0.9)_100%)]" />
              {/* Toda la hoja elige; el botón de acción va encima. */}
              <button
                type="button"
                aria-pressed={activa}
                aria-label={h.nombre}
                onClick={() => elegir(m)}
                className="absolute inset-0 z-[1] cursor-pointer"
              />
              <div
                className={`pointer-events-none relative z-[2] flex flex-col items-start transition-opacity duration-500 ${abierta ? 'opacity-100 delay-[900ms]' : 'opacity-0'} ${
                  plegada
                    ? 'h-16 flex-row items-center gap-2 px-5 lg:h-auto lg:w-[76px] lg:self-center lg:px-0 lg:py-7 lg:[writing-mode:vertical-rl] lg:rotate-180'
                    : 'p-5 lg:p-11'
                }`}
              >
                {plegada && <span className="text-[15px]">¿Prefieres</span>}
                <span className={`font-bold text-blanco ${plegada ? 'text-lg' : 'text-[clamp(2.25rem,7vw,5rem)] leading-none'}`}>
                  {h.nombre}
                  {plegada && '?'}
                </span>
                {!plegada && (
                  <>
                    <span
                      className={`mt-2.5 max-w-[22ch] font-display text-[clamp(1.15rem,2.4vw,1.75rem)] leading-tight font-bold transition-all duration-500 ease-salida ${
                        activa ? 'translate-y-0 opacity-100 delay-150' : 'translate-y-2 opacity-0'
                      }`}
                    >
                      {h.frase}
                    </span>
                    <Link
                      to={`/propiedades#${m}`}
                      tabIndex={activa ? 0 : -1}
                      className={`pointer-events-auto mt-5 inline-flex min-h-12 items-center rounded-full bg-crema px-6 font-bold text-verde-profundo transition-[opacity,background-color] duration-500 hover:bg-blanco ${
                        activa ? 'opacity-100 delay-200' : 'pointer-events-none opacity-0'
                      }`}
                    >
                      {h.accion}
                    </Link>
                  </>
                )}
              </div>

              {/* La hoja de la puerta, que se abre al entrar. */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 z-[3] bg-verde-profundo transition-transform duration-[1400ms] ease-puerta ${
                  abierta ? (m === 'venta' ? '-translate-y-[101%] lg:-translate-x-[101%] lg:translate-y-0' : 'translate-y-[101%] lg:translate-x-[101%] lg:translate-y-0') : ''
                }`}
              >
                <span
                  className={`absolute rounded-full bg-dorado-claro shadow-[0_0_12px_rgb(191_156_90/0.5)] ${
                    m === 'venta'
                      ? 'bottom-5 left-[calc(50%-36px)] h-1.5 w-[72px] lg:top-[calc(50%-36px)] lg:right-5 lg:bottom-auto lg:left-auto lg:h-[72px] lg:w-1.5'
                      : 'top-5 left-[calc(50%-36px)] h-1.5 w-[72px] lg:top-[calc(50%-36px)] lg:left-5 lg:h-[72px] lg:w-1.5'
                  }`}
                />
              </span>
            </div>
          </div>
        )
      })}
      <span
        ref={emblema}
        aria-hidden="true"
        className={`pointer-events-none absolute z-[4] aspect-[912/1088] w-16 -translate-x-1/2 -translate-y-1/2 bg-crema [mask:url(/logo/simbolo-mascara.png)_center/contain_no-repeat] transition-[opacity,scale] duration-700 ease-salida lg:w-[88px] ${
          abierta ? 'scale-75 opacity-0' : ''
        }`}
      />
    </section>
  )
}
