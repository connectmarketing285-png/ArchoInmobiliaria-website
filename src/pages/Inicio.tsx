import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Buscador } from '../components/Buscador'
import { Colgante, Flecha, Gancho, Impresion } from '../components/Piezas'
import { Tablero } from '../components/Tablero'
import { FILTRO_VACIO, coincide, filtroAParams, obtenerPropiedades, unsplash, type Filtro } from '../data/propiedades'

const propiedades = obtenerPropiedades()

function contarLlaves(n: number) {
  return n === 1 ? '1 llave coincide' : `${n} llaves coinciden`
}

export function Inicio() {
  const navigate = useNavigate()
  const [filtro, setFiltro] = useState<Filtro>(FILTRO_VACIO)

  const coincidencias = useMemo(() => {
    const activo = filtro.tipo !== 'todos' || filtro.operacion !== 'todas' || filtro.zona.trim() !== ''
    return activo ? new Set(propiedades.filter((p) => coincide(p, filtro)).map((p) => p.id)) : null
  }, [filtro])

  return (
    <>
      {/* El tablero: buscador y llaves cuelgan de la misma superficie. */}
      <section aria-label="Buscar propiedad" className="luz [--luz-w:70%] [--luz-x:30%] [--luz-y:0%]">
        <div className="riel" />
        <div className="mx-auto -mt-3.5 grid max-w-6xl gap-x-12 gap-y-14 px-5 pb-16 lg:grid-cols-[minmax(0,26rem)_1fr] lg:pb-20">
          <Buscador
            filtro={filtro}
            onCambio={setFiltro}
            onEnviar={(f) => navigate(`/propiedades${filtroAParams(f)}`)}
            boton="Ver propiedades"
          />

          <div className="lg:pt-24">
            <h2 className="sr-only">Llaves en el tablero</h2>
            <Tablero propiedades={propiedades} coincidencias={coincidencias} />
            <p className="mt-8 max-w-prose text-sm" aria-live="polite">
              {coincidencias && <strong className="font-bold text-blanco">{contarLlaves(coincidencias.size)}. </strong>}
              Estamos colgando las primeras propiedades: estas etiquetas son de muestra y todavía no tienen precio,
              medidas ni ubicación.
            </p>
          </div>
        </div>
        <div className="riel" />
      </section>

      {/* Relato: la frase en Playfair, el párrafo en Poppins, y una foto clavada al tablero. */}
      <section className="luz pt-24 [--luz-x:72%] lg:pt-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-16">
          <div>
            <h2 className="max-w-[14ch] font-display text-[2.25rem] leading-[1.04] text-balance sm:text-5xl">
              Aquí comienzan tus nuevas historias
            </h2>
            <p className="mt-8 max-w-[34rem] text-lg leading-relaxed">
              Entendemos el acceso a un espacio propio como una oportunidad para construir estabilidad, patrimonio y nuevas
              posibilidades. Buscamos propiedades que respondan a lo que de verdad necesitas: ubicación, funcionalidad,
              presupuesto y potencial.
            </p>
            <Link
              to="/nosotros"
              className="mt-8 inline-flex min-h-11 items-center gap-2 font-bold text-blanco underline decoration-dorado-claro decoration-2 underline-offset-8 hover:decoration-crema"
            >
              Conoce ARCHO Inmobiliaria
            </Link>
          </div>
          <Impresion
            src={unsplash('1758523671285-9ff3f4e0ff38', 1000)}
            alt="Pareja sonriente entre cajas de mudanza en su nueva casa"
            giro={2}
            proporcion="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]"
            className="mx-2 sm:mx-10 lg:mx-0"
          />
        </div>
      </section>

      {/* Las tres líneas: un letrero colgado del riel, como en la señalética de obra. */}
      <section aria-labelledby="linea-archo" className="mt-24 lg:mt-32">
        <div className="riel" />
        <div className="mx-auto -mt-3.5 max-w-6xl px-5">
          <div className="mx-auto max-w-3xl">
            <div className="flex justify-between px-10" aria-hidden="true">
              <Gancho />
              <Gancho />
            </div>
            <div className="colgante -mt-4">
              <p className="letrero flex flex-col items-center gap-1 rounded-xl bg-verde-medio px-6 pt-8 pb-6 text-center text-base font-bold tracking-[0.14em] text-blanco uppercase sm:flex-row sm:justify-center sm:gap-3 sm:pt-9 sm:pb-8 sm:text-xl">
                <span>Diseño</span>
                <span className="hidden text-crema sm:inline" aria-hidden="true">·</span>
                <span>Construcción</span>
                <span className="hidden text-crema sm:inline" aria-hidden="true">·</span>
                <span>Comercialización</span>
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-4 lg:ml-[33%] lg:grid-cols-[minmax(0,34rem)]">
            <h2 id="linea-archo" className="text-2xl font-bold">
              La línea inmobiliaria de ARCHO
            </h2>
            <p className="text-lg leading-relaxed">
              El mismo respaldo que diseña y construye, ahora para ayudarte a encontrar tu casa o el local para tu negocio.
            </p>
          </div>
        </div>
      </section>

      {/* Locales comerciales: la foto del local clavada al tablero y la etiqueta colgando encima. */}
      <section className="luz pt-24 [--luz-x:68%] lg:pt-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-16">
          <div>
            <h2 className="max-w-[16ch] font-display text-[2rem] leading-[1.06] text-balance sm:text-[2.75rem]">
              Construimos espacios que impulsan tu negocio
            </h2>
            <p className="mt-6 max-w-prose text-lg leading-relaxed">
              También vendemos y rentamos locales comerciales. Cuéntanos qué giro tienes y qué necesitas, y buscamos contigo.
            </p>
          </div>
          <div className="flex flex-col">
            <Impresion
              src={unsplash('1768789624860-cca29e59a762', 1200)}
              alt="Local comercial con toldo a rayas y sillas al frente"
              giro={-1.5}
              proporcion="aspect-[5/4] sm:aspect-[16/10]"
              sizes="(min-width: 1024px) 50vw, 90vw"
            />
            <Link
              to="/propiedades?tipo=local"
              className="group z-20 -mt-1 mr-2 block w-[15.5rem] self-end sm:mr-8"
            >
              <Colgante balanceoHover>
                <span className="etiqueta lamina flex flex-col bg-verde-medio px-5 pt-10 pb-5">
                  <span className="text-xl font-bold text-blanco">Locales comerciales</span>
                  <span className="mt-1 text-sm">En venta y en renta</span>
                  <span className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-crema px-4 font-bold text-verde-profundo transition-colors duration-200 group-hover:bg-dorado-claro">
                    Ver locales
                    <Flecha />
                  </span>
                </span>
              </Colgante>
            </Link>
          </div>
        </div>
      </section>

      {/* Cierre: el siguiente paso. */}
      <section className="luz pt-28 [--luz-x:78%] lg:pt-36">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_22rem]">
          <h2 className="max-w-[15ch] font-display text-[2.25rem] leading-[1.04] text-balance sm:text-5xl">
            Tu siguiente paso está a la vuelta de la esquina
          </h2>
          <Link to="/contacto" className="group block w-full max-w-80 justify-self-start lg:justify-self-end">
            <Colgante grande balanceoHover>
              <span className="etiqueta etiqueta-grande lamina flex flex-col bg-crema px-6 pt-12 pb-6 text-verde-profundo">
                <span className="text-2xl font-bold">Agenda tu cita</span>
                <span className="mt-2">Te acompañamos desde la primera visita.</span>
                <span className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-verde-profundo px-5 font-bold text-blanco transition-colors duration-200 group-hover:bg-verde-medio">
                  Ir a contacto
                  <Flecha />
                </span>
              </span>
            </Colgante>
          </Link>
        </div>
      </section>
    </>
  )
}
