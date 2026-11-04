# BRIEF — ARCHO Inmobiliaria

## Qué es esto

Sitio nuevo desde cero para ARCHO Inmobiliaria, línea inmobiliaria de ARCHO con branding propio.

Proyecto **separado** del sitio de ARCHO: repo aparte, deploy aparte, propiedad de Analytics aparte. La razón es que tiene identidad visual distinta, y meter dos marcas en un mismo sistema de diseño vuelve ambiguas todas las decisiones futuras.

Desde el sitio de ARCHO se enlaza en el menú, abriendo en ventana nueva.

Contenido de inmuebles: **todavía no existe**. Se construye con stock e información provisional, marcada como tal.

## El cliente

**ARCHO Inmobiliaria** — nombre confirmado por el cliente. Se usa así en todo el sitio: título, metadatos, pie, textos. No "ARCHO Inmobiliario" ni solo "INMOBILIARIA", aunque el brandbook alterne entre las tres formas.

Giro: comercialización inmobiliaria. En la señalética del brandbook aparecen tres líneas: **Diseño · Construcción · Comercialización**, y un lema de **Calidad · Compromiso · Confianza**.

**Posicionamiento (del brandbook):** una visión más cercana y accesible del sector inmobiliario. No es lujo ni exclusividad: es acceso. "Facilitar el acceso a oportunidades inmobiliarias para un mayor número de personas."

Eso marca el registro: cercano y profesional, no aspiracional distante. Distinto del sitio de ARCHO, que es sobrio y corporativo.

**Audiencia:** compradores de vivienda y de local comercial. Por las piezas del brandbook ("Se renta local comercial", "Construimos espacios que impulsan tu negocio") atienden residencial y comercial.

## Identidad

### Paleta oficial

```
#05381E   verde profundo    — fondo principal
#195C3A   verde medio       — fondo alterno
#926E30   dorado oscuro     — acento
#BF9C5A   dorado claro      — acento claro / texto sobre verde
```

Verificar contrastes al construir. Dos pares son sospechosos:
- `#195C3A` sobre `#05381E` — los dos verdes están cerca en luminosidad; como par de planos puede funcionar, como texto no
- `#926E30` sobre `#05381E` — medir antes de usarlo para texto

El brandbook no da color de texto claro. En todas las aplicaciones el texto sobre verde es blanco puro, así que eso es lo que hay. Si hace falta un crema, se deriva y se documenta como derivado.

### Tipografías — roles definidos

```
Poppins            — títulos Y párrafos de cuerpo
Playfair Display   — textos destacados: entradillas, citas,
                     frases de marca, cifras grandes
```

Las dos en Google Fonts, licencia OFL, sin problema de uso web.

**Por qué esto se desvía del brandbook.** El brandbook asigna Playfair a "textos". Playfair Display es una serif de contraste alto diseñada para tamaños grandes: a 16–18px sus trazos finos se adelgazan mucho, y sobre el verde oscuro el efecto empeora porque el texto claro sobre fondo oscuro ya se percibe más delgado. Un sitio inmobiliario tiene descripciones largas de propiedades, así que el cuerpo tiene que ser cómodo de leer en móvil.

La marca conserva las dos tipografías; cambia dónde se usa cada una. Playfair se reserva para los momentos donde luce: la frase del hero, las entradillas de sección, las cifras.

**Regla práctica:** si el texto pasa de dos o tres líneas, va en Poppins.

### Logo

Tres variantes en el brandbook:
1. Símbolo + ARCHO / INMOBILIARIA
2. ARCHO / INMOBILIARIA sin símbolo
3. Símbolo solo

Algunas aplicaciones añaden "S.A de C.V." bajo el lockup.

**El símbolo es el mismo de ARCHO**, lo que da continuidad de familia. Lo que cambia es el color y la bajada.

Reglas del brandbook: no alterar colores, no deformar, no rotar, no cambiar orden de elementos.

Pedir los SVG. Vectorizar un PNG da contraformas rellenas y vectores sobrantes; ya pasó en el sitio de ARCHO.

## Contenido aprobado

Del brandbook, listo para usar:

**Relato de marca** (dos párrafos sobre acceso, patrimonio y acompañamiento)

**Misión:** Facilitar el acceso a oportunidades inmobiliarias para un mayor número de personas, ofreciendo propiedades y soluciones que respondan a sus necesidades, posibilidades y objetivos, con un proceso transparente, profesional y cercano.

**Visión:** Convertirnos en una firma inmobiliaria reconocida por acercar oportunidades de vivienda y patrimonio a distintos sectores de la sociedad, destacando por nuestra accesibilidad, confianza y capacidad para encontrar soluciones inmobiliarias con valor a largo plazo.

**Frases de las aplicaciones** (confirmar si son copy aprobado o ejemplos de diseño):
- "Aquí comienzan tus nuevas historias"
- "Tu siguiente paso está a la vuelta de la esquina"
- "¿Dime qué buscas?"
- "Construimos espacios que impulsan tu negocio"

## Estructura propuesta

Pendiente de confirmar con el cliente. Propuesta inicial:

```
1. INICIO        hero + propuesta de valor + propiedades destacadas
2. PROPIEDADES   catálogo con filtros
3. NOSOTROS      relato de marca, misión, visión
4. CONTACTO      formulario + datos + WhatsApp
```

**CTA principal:** sin definir. En las aplicaciones aparece "Agenda tu cita". Confirmar.

## La decisión que define el proyecto

Un sitio inmobiliario vive de sus propiedades, y las propiedades cambian: entran, se venden, bajan de precio. **¿Quién las va a dar de alta?**

Tres caminos, de menor a mayor esfuerzo inicial:

**A. Datos en archivo, Alex actualiza.** Las propiedades viven en `src/data/`. Cada alta o cambio es un commit. Barato de construir, pero cada propiedad nueva es un ticket para el desarrollador. Insostenible si el catálogo se mueve seguido.

**B. CMS headless** (Sanity, Contentful, Strapi). El cliente da de alta desde un panel, el sitio lee de ahí. Más trabajo inicial, pero el cliente se vuelve autónomo.

**C. Integración con portal** (Inmuebles24, EasyBroker). Si ya publican ahí, el sitio consume ese catálogo. Evita doble captura.

La decisión no es técnica: depende de cada cuánto cambia el catálogo y de si alguien en ARCHO va a mantenerlo. Vale la pena resolverla antes de construir, porque cambiar de A a B después significa rehacer la sección de propiedades.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Sin dependencias de animación (Intersection Observer)
- Despliegue en Vercel desde GitHub, repo en la organización de Connect

## Prioridad móvil

Mismo criterio que los otros proyectos:
- Diseñar y verificar a 375px antes que escritorio
- Áreas táctiles de 44px, con pseudo-elemento en links inline
- `prefers-reduced-motion` respetado
- Sin scroll horizontal a 320px
- Lighthouse mobile como métrica de cierre

En inmobiliaria el tráfico móvil suele ser aún mayor que el promedio: la gente busca casa desde el celular.

## Lo que NO hacer

- No inventar propiedades. Las fotos de stock van claramente marcadas como provisionales, igual que el texto. Es el mismo error que ya ocurrió en el sitio original de ARCHO con proyectos ficticios.
- No inventar precios, metros cuadrados, ubicaciones ni disponibilidad.
- No usar los datos de contacto del brandbook sin confirmar: el teléfono (444 123 4567) y la dirección (Santos Degollado 123) parecen de relleno.

## Pendientes

### Del cliente
- [ ] Contenido real de propiedades: fotos, precios, ubicaciones, características
- [ ] Datos de contacto reales (teléfono, dirección, correo, WhatsApp)
- [ ] Estructura de páginas confirmada
- [ ] CTA definido
- [ ] Decisión sobre gestión del catálogo (A, B o C)
- [ ] Aviso de privacidad
- [ ] Redes sociales propias, si las hay

### De diseño
- [ ] SVG de las tres variantes del logo
- [ ] Aclarar roles tipográficos (ver abajo)
- [ ] Confirmar si las frases de las aplicaciones son copy aprobado

### A confirmar
- [ ] **Razón social.** Algunas versiones del logo llevan "S.A de C.V." Confirmar si va en el sitio y en qué lugares.

### Resueltos con el cliente

- **Dominio:** subdominio bajo `archo.com.mx`. Se descarta `archoinmobiliaria.com`, que aparece en las aplicaciones del brandbook — esas piezas quedan desactualizadas y conviene avisar a la diseñadora.
- **Nombre:** ARCHO Inmobiliaria, siempre.
- **Tipografías:** Poppins para títulos y párrafos, Playfair Display para textos destacados. Se desvía del brandbook por legibilidad; está justificado en la sección de tipografías y hay que avisarlo a la diseñadora.

## Infraestructura

- Repo: organización de Connect, privado
- Hosting: proyecto de Vercel propio
- Analytics: propiedad de GA4 propia (el sitio es distinto, no mezclar con la de ARCHO)
- Dominio: subdominio de `archo.com.mx`, con registro DNS nuevo en el panel donde vive el dominio

⚠ Al dar de alta el subdominio en el DNS: se agrega un registro nuevo, no se tocan los `MX` ni los `TXT` de SPF/DKIM del correo de ARCHO.
