import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { unsplash, type Operacion } from '../data/propiedades'
import { useModo } from '../modo'

/*
 * La puerta dividida: el hero. Tres hojas, Comprar, Rentar y Vender; la
 * activa es más grande. Al entrar, la puerta aparece cerrada (verde,
 * tiradores de latón, el símbolo sobre la rendija central) y se abre: el
 * momento fuerte del sitio, una vez por carga de página. Elegir una hoja la
 * abre y deja las otras como pestañas para volver.
 *
 * Comprar y Rentar cambian el modo del catálogo; Vender no es un modo, es
 * un destino: lleva al cuestionario de prospección en /vender.
 *
 * PENDIENTES de la hoja de Vender: la frase no viene del brandbook (las
 * otras dos sí) y la foto es la de una propiedad de muestra. Confirmar
 * ambas con el cliente.
 */

type Hoja = Operacion | 'vender'

const HOJAS: Record<Hoja, { nombre: string; frase: string; accion: string; destino: string; foto: string }> = {
  venta: {
    nombre: 'Comprar',
    frase: 'Aquí comienzan tus nuevas historias',
    accion: 'Ver casas y locales en venta',
    destino: '/propiedades#venta',
    foto: '1706931176451-ff99d4357d2e',
  },
  renta: {
    nombre: 'Rentar',
    frase: 'Tu siguiente paso está a la vuelta de la esquina',
    accion: 'Ver propiedades en renta',
    destino: '/propiedades#renta',
    foto: '1772797583328-f83bc3f94f80',
  },
  vender: {
    nombre: 'Vender',
    frase: 'Tu propiedad, en las manos correctas',
    accion: 'Solicitar valuación',
    destino: '/vender',
    foto: '1691819989685-ea30761390bf',
  },
}

/*
 * Vender va al centro y es la hoja destacada al entrar: captar propiedades
 * es la prioridad del cliente. Si la URL trae #venta o #renta (un enlace
 * compartido, o volver desde el catálogo) se respeta esa elección.
 */
const ORDEN: Hoja[] = ['venta', 'vender', 'renta']

const arrancaEnVender = () => {
  const h = window.location.hash
  return h !== '#venta' && h !== '#renta'
}

const reducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// La puerta se abre una vez por carga de página (también al recargar), no al
// volver a Inicio desde el menú dentro del mismo sitio.
let yaSeAbrio = false

export function Puerta() {
  const { modo, cambiar } = useModo()
  const [vendiendo, setVendiendo] = useState(arrancaEnVender)
  const [modoPrevio, setModoPrevio] = useState<Operacion>(modo)
  const [elegido, setElegido] = useState(false)
  const [abierta, setAbierta] = useState(() => reducido() || yaSeAbrio)
  const [abriendo, setAbriendo] = useState(false)
  const raiz = useRef<HTMLElement>(null)
  const emblema = useRef<HTMLSpanElement>(null)

  // Cambiar Comprar/Rentar desde el menú o el buscador también mueve el hero:
  // se ajusta durante el render, sin efecto de por medio.
  if (modo !== modoPrevio) {
    setModoPrevio(modo)
    setVendiendo(false)
  }
  const foco: Hoja = vendiendo ? 'vender' : modo

  useEffect(() => {
    if (abierta) return
    const t = setTimeout(() => {
      setAbierta(true)
      setAbriendo(true)
      yaSeAbrio = true
    }, 450)
    return () => clearTimeout(t)
  }, [abierta])

  // El símbolo se centra en la puerta completa.
  useLayoutEffect(() => {
    const ubicar = () => {
      const e = emblema.current
      if (!e) return
      e.style.left = '50%'
      e.style.top = '50%'
    }
    ubicar()
    window.addEventListener('resize', ubicar)
    return () => window.removeEventListener('resize', ubicar)
  }, [abierta])

  const elegir = (h: Hoja) => {
    if (h === 'vender') setVendiendo(true)
    else cambiar(h)
    setElegido(true)
  }

  return (
    <section
      ref={raiz}
      aria-label="Qué quieres hacer: comprar, rentar o vender"
      className="relative flex h-svh min-h-[560px] flex-col p-2.5 pt-[84px] lg:flex-row lg:p-6 lg:pt-24"
    >
      {ORDEN.map((m, i) => {
        const h = HOJAS[m]
        const activa = foco === m
        const plegada = elegido && !activa
        return (
          <div key={m} className="contents">
            {i > 0 && (
              <span aria-hidden="true" className="relative shrink-0 basis-3 lg:basis-3.5">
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
                fetchPriority={m === 'vender' ? 'high' : 'auto'}
                className={`absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-salida ${activa ? 'scale-100' : 'scale-[1.08]'}`}
              />
              <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(5_56_30/0.05)_30%,rgb(5_56_30/0.9)_100%)]" />
              {/* Comprar y Rentar eligen el modo; Vender va directo al
                  cuestionario, porque su única acción es esa. */}
              {m === 'vender' ? (
                <Link to={h.destino} aria-label={h.accion} className="absolute inset-0 z-[1]" />
              ) : (
                <button
                  type="button"
                  aria-pressed={activa}
                  aria-label={h.nombre}
                  onClick={() => elegir(m)}
                  className="absolute inset-0 z-[1] cursor-pointer"
                />
              )}
              <div
                className={`pointer-events-none relative z-[2] flex flex-col items-start transition-opacity duration-500 ${abierta ? 'opacity-100 delay-[900ms]' : 'opacity-0'} ${
                  plegada
                    ? 'h-16 flex-row items-center gap-2 px-5 lg:h-auto lg:w-[76px] lg:self-center lg:px-0 lg:py-7 lg:[writing-mode:vertical-rl] lg:rotate-180'
                    : 'p-5 lg:p-11'
                }`}
              >
                {plegada && <span className="text-[15px]">¿Prefieres</span>}
                <span
                  className={`font-bold text-blanco transition-[font-size] duration-[850ms] ease-salida ${
                    plegada
                      ? 'text-lg'
                      : activa
                        ? 'text-[clamp(2rem,5.5vw,4.5rem)] leading-none'
                        : 'text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none'
                  }`}
                >
                  {h.nombre}
                  {plegada && '?'}
                </span>
                {!plegada && (
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-[850ms] ease-salida ${
                      activa ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="flex min-h-0 flex-col items-start overflow-hidden">
                      <span className="mt-2.5 max-w-[22ch] font-display text-[clamp(1.05rem,2.1vw,1.6rem)] leading-tight font-bold">
                        {h.frase}
                      </span>
                      <Link
                        to={h.destino}
                        tabIndex={activa ? 0 : -1}
                        aria-hidden={!activa}
                        className={`mt-5 mb-1 inline-flex min-h-12 items-center rounded-full bg-crema px-6 font-bold text-verde-profundo transition-colors hover:bg-blanco ${
                          activa ? 'pointer-events-auto' : 'pointer-events-none'
                        }`}
                      >
                        {h.accion}
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* La hoja de la puerta, que se abre al entrar. */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 z-[3] bg-verde-profundo transition-transform duration-[1400ms] ease-puerta ${
                  abierta
                    ? i === ORDEN.length - 1
                      ? 'translate-y-[101%] lg:translate-x-[101%] lg:translate-y-0'
                      : '-translate-y-[101%] lg:-translate-x-[101%] lg:translate-y-0'
                    : ''
                }`}
              >
                <span
                  className={`absolute rounded-full bg-dorado-claro shadow-[0_0_12px_rgb(191_156_90/0.5)] ${
                    i === ORDEN.length - 1
                      ? 'top-5 left-[calc(50%-36px)] h-1.5 w-[72px] lg:top-[calc(50%-36px)] lg:left-5 lg:h-[72px] lg:w-1.5'
                      : 'bottom-5 left-[calc(50%-36px)] h-1.5 w-[72px] lg:top-[calc(50%-36px)] lg:right-5 lg:bottom-auto lg:left-auto lg:h-[72px] lg:w-1.5'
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
