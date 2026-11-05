import { Link } from 'react-router'
import { Busqueda } from '../components/Busqueda'
import { FondoTopo } from '../components/FondoTopo'
import { Puerta } from '../components/Puerta'
import { Tarjeta } from '../components/Tarjeta'
import { obtenerPropiedades, unsplash } from '../data/propiedades'
import { useModo } from '../modo'

const propiedades = obtenerPropiedades()

export function Inicio() {
  const { modo } = useModo()
  const lista = propiedades.filter((p) => p.operacion === modo)

  return (
    <>
      <Puerta />

      <div className="relative isolate">
        <FondoTopo />

        {/* Destacadas: cambian con Comprar / Rentar. */}
        <section aria-labelledby="destacadas" className="mx-auto max-w-6xl px-5 pt-20 pb-10 lg:px-10 lg:pt-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="destacadas" className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight font-bold">
                {modo === 'venta' ? 'Propiedades en venta' : 'Propiedades en renta'}
              </h2>
              <p className="mt-2 max-w-[46ch] text-lg text-tinta-suave">
                {modo === 'venta'
                  ? 'Casas, terrenos y locales para empezar tu patrimonio.'
                  : 'Departamentos, casas y locales para tu siguiente paso.'}
              </p>
            </div>
            <Link to={`/propiedades#${modo}`} className="enlace-trazo self-start font-bold lg:self-auto">
              Ver todas
            </Link>
          </div>

          <Busqueda className="mt-8" />

          <div key={modo} className="aparece mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:grid-rows-2">
            {lista.map((p, i) => (
              <Tarjeta key={p.id} p={p} grande={i === 0} className={i === 0 ? 'lg:row-span-2' : ''} />
            ))}
          </div>
        </section>

        {/* Relato: misión del brandbook. */}
        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-28">
          <h2 className="max-w-[16ch] text-[clamp(1.85rem,3.4vw,2.75rem)] leading-tight font-bold">
            Un proceso transparente, profesional y cercano
          </h2>
          <div>
            <p className="text-lg leading-relaxed text-tinta-suave">
              Facilitamos el acceso a oportunidades inmobiliarias para un mayor número de personas, con propiedades y
              soluciones que responden a tus necesidades, posibilidades y objetivos.
            </p>
            <Link to="/nosotros" className="enlace-trazo mt-6 inline-block font-bold">
              Conoce ARCHO Inmobiliaria
            </Link>
          </div>
        </section>
      </div>

      {/* Locales: la foto manda. */}
      <section className="px-2.5 lg:px-6">
        <Link
          to="/propiedades?tipo=local#renta"
          className="group relative block overflow-hidden rounded-[22px] bg-verde-profundo text-crema"
        >
          <img
            src={unsplash('1768789624860-cca29e59a762', 2000)}
            alt="Local comercial con toldo a rayas y sillas al frente"
            loading="lazy"
            className="h-[min(78svh,640px)] w-full object-cover transition-transform duration-[1400ms] ease-salida group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(0deg,rgb(5_56_30/0.92)_0%,rgb(5_56_30/0.5)_45%,transparent_75%)] lg:bg-[linear-gradient(90deg,rgb(5_56_30/0.9)_0%,rgb(5_56_30/0.55)_40%,transparent_75%)]"
          />
          <span className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 lg:top-0 lg:justify-center lg:p-14">
            <span className="max-w-[14ch] text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] font-bold text-blanco">
              Construimos espacios que impulsan tu negocio
            </span>
            <span className="mt-4 max-w-[38ch] text-lg">Locales comerciales en venta y en renta.</span>
            <span className="mt-7 inline-flex min-h-12 items-center rounded-full bg-crema px-6 font-bold text-verde-profundo transition-colors group-hover:bg-blanco">
              Ver locales
            </span>
          </span>
        </Link>
      </section>

      {/* Cierre */}
      <section className="relative isolate">
        <FondoTopo variante={1} />
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-24 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-32">
          <h2 className="max-w-[15ch] text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] font-bold">
            Tu siguiente paso está a la vuelta de la esquina
          </h2>
          <Link
            to="/contacto"
            className="inline-flex min-h-13 items-center rounded-full bg-verde-profundo px-8 text-lg font-bold text-crema transition-colors hover:bg-verde-medio"
          >
            Agenda tu cita
          </Link>
        </div>
      </section>
    </>
  )
}
