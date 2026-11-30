import { useState, type FormEvent } from 'react'
import { Campo, Grupo, campo } from '../components/campos'
import { FondoTopo } from '../components/FondoTopo'
import { TIPOS, type Tipo } from '../data/propiedades'

/*
 * Vender: la prospección. Aquí no se busca propiedad, se ofrece la propia.
 * El visitante contesta un cuestionario y ARCHO Inmobiliaria lo contacta
 * para valuarla.
 *
 * LAS PREGUNTAS SON PROVISIONALES. El cliente quedó de pasar la lista
 * exacta de información que necesitan pedir; mientras tanto están las
 * estándar de una captación. Cambiar aquí cuando lleguen.
 *
 * El envío AÚN NO está conectado (correo / WhatsApp / CRM sin definir):
 * la confirmación lo dice con un marcador visible.
 */

type Intencion = 'vender' | 'rentar'
type Situacion = 'habitada' | 'desocupada' | 'arrendada'
type Plazo = 'pronto' | 'medio' | 'explorando'
type Canal = 'whatsapp' | 'llamada' | 'correo'

const INTENCIONES: Record<Intencion, string> = { vender: 'Venderla', rentar: 'Rentarla' }
const SITUACIONES: Record<Situacion, string> = {
  habitada: 'La habito',
  desocupada: 'Está desocupada',
  arrendada: 'Está arrendada',
}
const PLAZOS: Record<Plazo, string> = {
  pronto: 'Lo antes posible',
  medio: 'En unos meses',
  explorando: 'Solo estoy explorando',
}
const CANALES: Record<Canal, string> = { whatsapp: 'WhatsApp', llamada: 'Llamada', correo: 'Correo' }

const PASOS = [
  { titulo: 'Nos cuentas de tu propiedad', texto: 'Contestas el cuestionario. Toma unos minutos y no pedimos documentos todavía.' },
  { titulo: 'La valuamos', texto: 'Revisamos la zona, el estado del inmueble y operaciones comparables para proponerte un precio realista.' },
  { titulo: 'La publicamos y la mostramos', texto: 'Nos encargamos de las fotos, la difusión y las visitas, y te reportamos el avance.' },
  { titulo: 'Cerramos', texto: 'Te acompañamos en la negociación y en el papeleo hasta la firma.' },
]

function Formulario() {
  const [intencion, setIntencion] = useState<Intencion>('vender')
  const [tipo, setTipo] = useState<Tipo>('casa')
  const [situacion, setSituacion] = useState<Situacion>('habitada')
  const [plazo, setPlazo] = useState<Plazo>('medio')
  const [canal, setCanal] = useState<Canal>('whatsapp')
  const [zona, setZona] = useState('')
  const [metros, setMetros] = useState('')
  const [recamaras, setRecamaras] = useState('')
  const [precio, setPrecio] = useState('')
  const [nombre, setNombre] = useState('')
  const [contacto, setContacto] = useState('')
  const [notas, setNotas] = useState('')
  const [errores, setErrores] = useState<{ nombre?: string; contacto?: string; zona?: string }>({})
  const [enviado, setEnviado] = useState(false)

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    const err: typeof errores = {}
    if (!nombre.trim()) err.nombre = 'Escribe tu nombre para saber cómo dirigirnos a ti.'
    if (!zona.trim()) err.zona = 'Dinos al menos la colonia o la ciudad.'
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
          <path
            d="M15 27l7 7 15-16"
            fill="none"
            stroke="var(--color-dorado-oscuro)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="trazo-check trazo-check-2"
          />
        </svg>
        <h2 className="mt-6 text-3xl font-bold">Gracias, {nombre.trim().split(' ')[0]}.</h2>
        <p className="mt-3 text-lg text-tinta-suave">
          Recibimos los datos de tu {TIPOS[tipo].toLowerCase()} en {zona.trim()}. Te contactamos por{' '}
          {CANALES[canal].toLowerCase()} para agendar la visita de valuación.
        </p>
        <p className="marca mt-6">[Marcador: el envío del formulario aún no está conectado]</p>
        <button type="button" onClick={() => setEnviado(false)} className="enlace-trazo mt-6 font-bold">
          Registrar otra propiedad
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} noValidate className="grid gap-7">
      <Grupo<Intencion> titulo="Quiero" opciones={INTENCIONES} valor={intencion} onCambio={setIntencion} />
      <Grupo<Tipo> titulo="Tipo de inmueble" opciones={TIPOS} valor={tipo} onCambio={setTipo} />
      <Campo etiqueta="¿Dónde está?" error={errores.zona}>
        {(id) => (
          <input
            id={id}
            value={zona}
            onChange={(e) => setZona(e.target.value)}
            placeholder="Colonia y ciudad"
            autoComplete="address-level2"
            className={campo}
          />
        )}
      </Campo>
      <div className="grid gap-6 sm:grid-cols-2">
        <Campo etiqueta="Superficie aproximada (opcional)">
          {(id) => (
            <input
              id={id}
              value={metros}
              onChange={(e) => setMetros(e.target.value)}
              placeholder="m² de terreno o construcción"
              inputMode="numeric"
              className={campo}
            />
          )}
        </Campo>
        <Campo etiqueta="Recámaras y baños (opcional)">
          {(id) => (
            <input
              id={id}
              value={recamaras}
              onChange={(e) => setRecamaras(e.target.value)}
              placeholder="Ej. 3 recámaras, 2 baños"
              className={campo}
            />
          )}
        </Campo>
      </div>
      <Grupo<Situacion> titulo="¿Cómo está hoy?" opciones={SITUACIONES} valor={situacion} onCambio={setSituacion} />
      <Grupo<Plazo> titulo="¿Para cuándo?" opciones={PLAZOS} valor={plazo} onCambio={setPlazo} />
      <Campo etiqueta="¿Tienes un precio en mente? (opcional)">
        {(id) => (
          <input
            id={id}
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="Si no lo tienes, lo valuamos contigo"
            className={campo}
          />
        )}
      </Campo>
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
      <Grupo<Canal> titulo="¿Por dónde te contactamos?" opciones={CANALES} valor={canal} onCambio={setCanal} />
      <Campo etiqueta="¿Algo más que debamos saber? (opcional)">
        {(id) => (
          <textarea
            id={id}
            rows={4}
            value={notas}
            onChange={(e) => setNotas(e.target.value)}
            placeholder="Remodelaciones, amenidades, situación del inmueble…"
            className={`${campo} resize-y py-3`}
          />
        )}
      </Campo>
      <p className="text-sm text-tinta-suave">
        No pedimos escrituras ni documentos en este paso. [Marcador: enlazar aviso de privacidad]
      </p>
      <button
        type="submit"
        className="min-h-13 justify-self-start rounded-full bg-verde-profundo px-8 text-lg font-bold text-crema transition-colors hover:bg-verde-medio"
      >
        Solicitar valuación
      </button>
    </form>
  )
}

function Proceso() {
  return (
    <div className="sobre-verde rounded-[22px] bg-verde-profundo p-8 text-crema lg:p-10">
      <h2 className="text-2xl font-bold text-blanco">Cómo funciona</h2>
      <ol className="mt-7 grid gap-7">
        {PASOS.map((p, i) => (
          <li key={p.titulo} className="grid grid-cols-[auto_1fr] gap-4">
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full border border-dorado-claro/50 font-display text-lg font-bold text-dorado-claro"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-bold text-blanco">{p.titulo}</h3>
              <p className="mt-1.5 text-[15px] text-crema/80">{p.texto}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-[15px] text-crema/80">
        ¿Dudas antes de empezar? [Teléfono] · [WhatsApp]
      </p>
    </div>
  )
}

export function Vender() {
  return (
    <div className="relative isolate">
      <FondoTopo variante={2} />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-32 pb-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:px-10 lg:pt-40">
        <div>
          <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-bold">Vende con nosotros</h1>
          <p className="mt-3 max-w-[46ch] text-lg text-tinta-suave">
            Cuéntanos de tu propiedad y te decimos en cuánto se puede vender. La valuación no tiene costo ni te
            compromete a nada.
          </p>
          <div className="mt-10">
            <Formulario />
          </div>
        </div>
        <Proceso />
      </section>
    </div>
  )
}
