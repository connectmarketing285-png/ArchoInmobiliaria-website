import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { FondoTopo } from '../components/FondoTopo'
import { TIPOS, type Operacion, type Tipo } from '../data/propiedades'
import { useModo } from '../modo'

/*
 * Contacto: "Agenda tu cita". Un formulario que se contesta tocando, no
 * escribiendo de más: qué buscas, qué tipo, cuándo y por dónde te
 * contactamos. Al lado, el mapa de curvas de nivel con un punto que late
 * donde estará la oficina [Dirección].
 *
 * El envío AÚN NO está conectado (correo / WhatsApp / CRM sin definir):
 * la confirmación lo dice con un marcador visible.
 */

type Momento = 'manana' | 'tarde' | 'noche'
type Canal = 'whatsapp' | 'llamada' | 'correo'

const MOMENTOS: Record<Momento, string> = { manana: 'Mañana', tarde: 'Tarde', noche: 'Noche' }
const CANALES: Record<Canal, string> = { whatsapp: 'WhatsApp', llamada: 'Llamada', correo: 'Correo' }

function Grupo<T extends string>({
  titulo,
  opciones,
  valor,
  onCambio,
}: {
  titulo: string
  opciones: Record<T, string>
  valor: T
  onCambio: (v: T) => void
}) {
  const id = useId()
  return (
    <fieldset>
      <legend id={id} className="text-[15px] font-bold">
        {titulo}
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {(Object.keys(opciones) as T[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={valor === k}
            onClick={() => onCambio(k)}
            className={`min-h-11 rounded-full border px-4 text-[15px] font-bold transition-colors duration-200 ${
              valor === k
                ? 'border-verde-profundo bg-verde-profundo text-crema'
                : 'border-verde-profundo/15 bg-blanco hover:border-verde-profundo/40'
            }`}
          >
            {opciones[k]}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function Campo({ etiqueta, error, children }: { etiqueta: string; error?: string; children: (id: string) => ReactNode }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="text-[15px] font-bold">
        {etiqueta}
      </label>
      <div className="mt-2">{children(id)}</div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm font-bold text-[#9b2c1f]">
          {error}
        </p>
      )}
    </div>
  )
}

const campo =
  'w-full min-h-12 rounded-2xl border border-verde-profundo/15 bg-blanco px-4 text-base transition-colors placeholder:text-tinta-suave focus:border-verde-profundo focus:outline-none'

function Formulario() {
  const { modo, cambiar } = useModo()
  const [tipo, setTipo] = useState<Tipo | 'todos'>('todos')
  const [momento, setMomento] = useState<Momento>('tarde')
  const [canal, setCanal] = useState<Canal>('whatsapp')
  const [nombre, setNombre] = useState('')
  const [contacto, setContacto] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [errores, setErrores] = useState<{ nombre?: string; contacto?: string }>({})
  const [enviado, setEnviado] = useState(false)

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    const err: typeof errores = {}
    if (!nombre.trim()) err.nombre = 'Escribe tu nombre para saber cómo dirigirnos a ti.'
    if (canal === 'correo' ? !/^\S+@\S+\.\S+$/.test(contacto) : contacto.replace(/\D/g, '').length < 10)
      err.contacto = canal === 'correo' ? 'Revisa tu correo: parece incompleto.' : 'Escribe tu número a 10 dígitos.'
    setErrores(err)
    if (Object.keys(err).length === 0) setEnviado(true)
  }

  if (enviado) {
    return (
      <div className="aparece rounded-[22px] bg-crema p-8 lg:p-12" role="status">
        <svg aria-hidden="true" viewBox="0 0 52 52" className="size-14 text-verde-profundo">
          <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2" className="trazo-check" />
          <path d="M15 27l7 7 15-16" fill="none" stroke="var(--color-dorado-oscuro)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="trazo-check trazo-check-2" />
        </svg>
        <h2 className="mt-6 text-3xl font-bold">Gracias, {nombre.trim().split(' ')[0]}.</h2>
        <p className="mt-3 text-lg text-tinta-suave">
          Te contactaremos por {CANALES[canal].toLowerCase()} en la {MOMENTOS[momento].toLowerCase()} para platicar sobre
          {tipo === 'todos' ? ' la propiedad' : ` ${TIPOS[tipo].toLowerCase()}`} que buscas{' '}
          {modo === 'venta' ? 'comprar' : 'rentar'}.
        </p>
        <p className="marca mt-6">[Marcador: el envío del formulario aún no está conectado]</p>
        <button type="button" onClick={() => setEnviado(false)} className="enlace-trazo mt-6 font-bold">
          Enviar otra solicitud
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} noValidate className="grid gap-7">
      <Grupo<Operacion> titulo="Busco" opciones={{ venta: 'Comprar', renta: 'Rentar' }} valor={modo} onCambio={cambiar} />
      <Grupo<Tipo | 'todos'>
        titulo="Tipo de inmueble"
        opciones={{ todos: 'Aún no sé', ...TIPOS }}
        valor={tipo}
        onCambio={setTipo}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <Campo etiqueta="Tu nombre" error={errores.nombre}>
          {(id) => (
            <input id={id} value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" className={campo} />
          )}
        </Campo>
        <Campo etiqueta={canal === 'correo' ? 'Tu correo' : 'Tu teléfono'} error={errores.contacto}>
          {(id) => (
            <input
              id={id}
              value={contacto}
              onChange={(e) => setContacto(e.target.value)}
              type={canal === 'correo' ? 'email' : 'tel'}
              inputMode={canal === 'correo' ? 'email' : 'tel'}
              autoComplete={canal === 'correo' ? 'email' : 'tel'}
              className={campo}
            />
          )}
        </Campo>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Grupo<Canal> titulo="¿Por dónde te contactamos?" opciones={CANALES} valor={canal} onCambio={setCanal} />
        <Grupo<Momento> titulo="¿A qué hora te queda mejor?" opciones={MOMENTOS} valor={momento} onCambio={setMomento} />
      </div>
      <Campo etiqueta="¿Algo más que debamos saber? (opcional)">
        {(id) => (
          <textarea
            id={id}
            rows={4}
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="Zona que te interesa, presupuesto aproximado, fechas…"
            className={`${campo} resize-y py-3`}
          />
        )}
      </Campo>
      <button
        type="submit"
        className="min-h-13 justify-self-start rounded-full bg-verde-profundo px-8 text-lg font-bold text-crema transition-colors hover:bg-verde-medio"
      >
        Agendar mi cita
      </button>
    </form>
  )
}

function Mapa() {
  return (
    <div className="sobre-verde relative isolate overflow-hidden rounded-[22px] bg-verde-profundo p-8 text-crema lg:p-10">
      {/* Curvas de nivel claras sobre verde: el "mapa" */}
      <svg aria-hidden="true" viewBox="0 0 400 300" className="absolute inset-0 -z-10 size-full opacity-60" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 12 }, (_, k) => {
          const r = 18 + k * 16
          let d = ''
          for (let i = 0; i <= 90; i++) {
            const t = (i / 90) * Math.PI * 2
            const rr = r * (1 + 0.12 * Math.sin(3 * t + k * 0.4) + 0.06 * Math.sin(5 * t - k * 0.3))
            d += `${i ? 'L' : 'M'}${(250 + rr * Math.cos(t)).toFixed(1)} ${(130 + rr * Math.sin(t) * 0.8).toFixed(1)}`
          }
          return <path key={k} d={`${d}Z`} fill="none" stroke={k % 4 === 3 ? 'rgb(191 156 90 / 0.5)' : 'rgb(243 236 221 / 0.14)'} />
        })}
      </svg>
      <div className="relative ml-auto flex size-28 items-center justify-center lg:size-36">
        <span className="absolute size-5 rounded-full bg-dorado-claro" />
        <span className="absolute size-5 animate-latido rounded-full border-2 border-dorado-claro" />
      </div>
      <h2 className="mt-4 text-2xl font-bold text-blanco">Visítanos</h2>
      <ul className="mt-5 grid gap-3 text-[15px]">
        <li>[Dirección de la oficina]</li>
        <li>[Horario de atención]</li>
        <li>[Teléfono]</li>
        <li>[WhatsApp]</li>
        <li>[Correo]</li>
      </ul>
    </div>
  )
}

export function Contacto() {
  return (
    <div className="relative isolate">
      <FondoTopo variante={1} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-32 pb-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:px-10 lg:pt-40">
        <div>
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-bold">Agenda tu cita</h1>
          <p className="mt-3 max-w-[44ch] text-lg text-tinta-suave">
            Cuéntanos qué buscas y te contactamos cuando te quede mejor. Te acompañamos desde la primera visita.
          </p>
          <div className="mt-10">
            <Formulario />
          </div>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Mapa />
        </div>
      </section>
    </div>
  )
}
