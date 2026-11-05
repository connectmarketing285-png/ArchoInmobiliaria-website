import { Link } from 'react-router'
import { FondoTopo } from '../components/FondoTopo'
import { unsplash } from '../data/propiedades'
import { useProgreso } from '../useProgreso'

/*
 * Nosotros: la historia se cuenta con el scroll.
 * 1. El relato se enciende palabra por palabra (sección anclada).
 * 2. Una línea de latón se dibuja y une la misión con la visión.
 * 3. El lema se desliza en direcciones opuestas.
 * Todo el texto es copy aprobado del brandbook.
 */

const RELATO =
  'En ARCHO Inmobiliaria entendemos el acceso a un espacio propio como una oportunidad para construir estabilidad, patrimonio y nuevas posibilidades.'

function RelatoQueSeEnciende() {
  const [ref, p] = useProgreso<HTMLElement>(true)
  const palabras = RELATO.split(' ')
  const n = palabras.length
  return (
    <section ref={ref} aria-label="Quiénes somos" className="relative h-[200svh] lg:h-[230svh]">
      <div className="sticky top-0 flex h-svh items-center">
        <div className="mx-auto max-w-6xl px-5 lg:px-10">
          <h1 className="sr-only">Nosotros</h1>
          <p className="text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.12] font-bold tracking-[-0.01em]">
            {palabras.map((w, i) => {
              const o = Math.min(1, Math.max(0.14, p * (n + 6) - i))
              return (
                <span key={i} style={{ opacity: o }} className="transition-opacity duration-150">
                  {w}{' '}
                </span>
              )
            })}
          </p>
        </div>
      </div>
    </section>
  )
}

function MisionVision() {
  const [ref, p] = useProgreso<HTMLElement>()
  const trazo = Math.min(1, Math.max(0, (p - 0.15) / 0.55))
  return (
    <section ref={ref} className="relative mx-auto max-w-6xl px-5 py-20 lg:px-10 lg:py-28">
      {/* El hilo de latón que une misión y visión */}
      <svg aria-hidden="true" viewBox="0 0 1000 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 -z-10 size-full">
        <path
          d="M80 0 C 80 220, 520 160, 520 420 S 920 640, 920 900"
          fill="none"
          stroke="var(--color-dorado-claro)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - trazo}
        />
      </svg>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <article
          className="sobre-verde rounded-[22px] bg-verde-profundo p-8 text-crema transition-[opacity,translate] duration-700 ease-salida lg:p-12"
          style={{ opacity: p > 0.1 ? 1 : 0, translate: p > 0.1 ? '0 0' : '0 24px' }}
        >
          <h2 className="text-3xl font-bold text-blanco lg:text-4xl">Misión</h2>
          <p className="mt-5 text-lg leading-relaxed">
            Facilitar el acceso a oportunidades inmobiliarias para un mayor número de personas, ofreciendo propiedades y
            soluciones que respondan a sus necesidades, posibilidades y objetivos, con un proceso transparente,
            profesional y cercano.
          </p>
        </article>
        <article
          className="rounded-[22px] bg-crema p-8 transition-[opacity,translate] duration-700 ease-salida lg:mt-40 lg:p-12"
          style={{ opacity: p > 0.25 ? 1 : 0, translate: p > 0.25 ? '0 0' : '0 24px' }}
        >
          <h2 className="text-3xl font-bold lg:text-4xl">Visión</h2>
          <p className="mt-5 text-lg leading-relaxed text-tinta-suave">
            Convertirnos en una firma inmobiliaria reconocida por acercar oportunidades de vivienda y patrimonio a
            distintos sectores de la sociedad, destacando por nuestra accesibilidad, confianza y capacidad para encontrar
            soluciones inmobiliarias con valor a largo plazo.
          </p>
        </article>
      </div>
    </section>
  )
}

function Lema() {
  const [ref, p] = useProgreso<HTMLElement>()
  const d = (p - 0.5) * 36
  const filas = [
    { t: 'Calidad', x: -d, cls: 'text-verde-profundo' },
    { t: 'Compromiso', x: d, cls: 'text-transparent [-webkit-text-stroke:2px_var(--color-dorado-oscuro)]' },
    { t: 'Confianza', x: -d * 0.8, cls: 'text-verde-profundo' },
  ]
  return (
    <section ref={ref} aria-label="Calidad, compromiso y confianza" className="overflow-hidden py-16 lg:py-24">
      {filas.map((f) => (
        <p
          key={f.t}
          aria-hidden="true"
          style={{ transform: `translate3d(${f.x}vw,0,0)` }}
          className={`text-center text-[clamp(4rem,15vw,13rem)] leading-[0.95] font-bold tracking-[-0.03em] whitespace-nowrap will-change-transform ${f.cls}`}
        >
          {f.t}
        </p>
      ))}
      <p className="sr-only">Calidad, compromiso y confianza.</p>
    </section>
  )
}

export function Nosotros() {
  return (
    <div className="relative isolate">
      <FondoTopo />
      <RelatoQueSeEnciende />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:px-10">
        <p className="text-lg leading-relaxed text-tinta-suave lg:text-xl">
          Representamos una visión más cercana y accesible del sector inmobiliario, donde la estrategia, el conocimiento
          del mercado y el acompañamiento se convierten en herramientas para acercar a más personas a una propiedad. Cada
          oportunidad se analiza buscando valor real, condiciones adecuadas y potencial a largo plazo.
        </p>
        <div className="overflow-hidden rounded-[22px]">
          <img
            src={unsplash('1758523671285-9ff3f4e0ff38', 1600)}
            alt="Pareja sonriente entre cajas de mudanza en su nueva casa"
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </section>

      <MisionVision />
      <Lema />

      <section className="mx-auto max-w-6xl px-5 pb-24 lg:px-10 lg:pb-32">
        <div className="grid gap-10 border-t border-verde-profundo/15 pt-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight font-bold">La línea inmobiliaria de ARCHO</h2>
            <p className="mt-4 text-lg text-tinta-suave">El mismo respaldo que diseña y construye, ahora para acompañarte a encontrar tu propiedad.</p>
            <Link
              to="/contacto"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-verde-profundo px-7 font-bold text-crema hover:bg-verde-medio"
            >
              Platiquemos
            </Link>
          </div>
          <ul className="grid self-end sm:grid-cols-3">
            {['Diseño', 'Construcción', 'Comercialización'].map((l) => (
              <li
                key={l}
                className="border-b border-verde-profundo/15 py-5 text-xl font-bold sm:border-b-0 sm:border-l sm:px-6 sm:py-2 first:sm:border-l-0 first:sm:pl-0"
              >
                {l}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
