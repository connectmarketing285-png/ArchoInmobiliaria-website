---
name: ARCHO Inmobiliaria
description: Una puerta dividida que se abre sobre un terreno blanco de curvas de nivel; comprar o rentar es elegir una hoja.
colors:
  verde-profundo: "#05381E"
  verde-medio: "#195C3A"
  dorado-oscuro: "#926E30"
  dorado-claro: "#BF9C5A"
  blanco: "#FFFFFF"
  crema: "#F3ECDD"
  tinta-suave: "#2F5A43"
typography:
  nombre-hoja:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 7vw, 5rem)"
    fontWeight: 700
    lineHeight: 1
  frase-puerta:
    fontFamily: "Playfair Display, ui-serif, Georgia, serif"
    fontSize: "clamp(1.15rem, 2.4vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.25
  lema:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(4rem, 15vw, 13rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  relato:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 4.6vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.02
  afirmacion:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
  seccion:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 3.4vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  body-lg:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
  marca:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    letterSpacing: "0.01em"
rounded:
  campo: "16px"
  foto: "20px"
  hoja: "22px"
  full: "9999px"
spacing:
  marco: "10px"
  marco-lg: "24px"
  gutter: "20px"
  gutter-lg: "40px"
  seccion: "80px"
  seccion-lg: "112px"
  contenedor: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.verde-profundo}"
    textColor: "{colors.crema}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.verde-medio}"
  pastilla-crema:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.verde-profundo}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "48px"
  pastilla-crema-hover:
    backgroundColor: "{colors.blanco}"
  conmutador-indicador:
    backgroundColor: "{colors.dorado-claro}"
    textColor: "{colors.verde-profundo}"
    rounded: "{rounded.full}"
    height: "40px"
  chip:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.verde-profundo}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "44px"
  chip-activo:
    backgroundColor: "{colors.verde-profundo}"
    textColor: "{colors.crema}"
  campo:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.verde-profundo}"
    typography: "{typography.body}"
    rounded: "{rounded.campo}"
    padding: "0 16px"
    height: "48px"
  panel-verde:
    backgroundColor: "{colors.verde-profundo}"
    textColor: "{colors.crema}"
    rounded: "{rounded.hoja}"
    padding: "32px"
  panel-crema:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.verde-profundo}"
    rounded: "{rounded.hoja}"
    padding: "32px"
  tarjeta-foto:
    backgroundColor: "{colors.crema}"
    rounded: "{rounded.foto}"
---

# Design System: ARCHO Inmobiliaria

## Overview

**Creative North Star: "La puerta dividida"**

El sitio abre con una puerta de dos hojas: Comprar y Rentar. Al cargar la página la puerta aparece cerrada, verde profundo, con tiradores de latón y el símbolo de ARCHO sobre la rendija; una luz dorada respira en la junta y las hojas se deslizan hacia afuera para dejar ver las fotos. Ese es el único momento fuerte de movimiento. Detrás de la puerta, el terreno: un fondo blanco recorrido por curvas de nivel verdes casi transparentes, una de cada cinco en latón, que hablan de suelo, ubicación y patrimonio sin decirlo.

El blanco es el suelo de todo el sitio. El verde profundo es la tinta y la materia de marca: cuando aparece como superficie es una pieza con esquinas suaves (la cápsula de navegación que flota, la hoja del pie, el panel de Misión, el mapa de Contacto, las hojas cerradas de la puerta), nunca una franja a todo el ancho. El dorado es luz: el indicador que se desliza en el conmutador, el subrayado que se dibuja, la rendija, el hilo que une Misión y Visión, el punto que late en el mapa.

El registro es cercano y claro, de celular primero: una columna, márgenes de 20px, áreas táctiles de 44px o más. Fuera de la puerta todo es calmo: entradas suaves al cambiar Comprar/Rentar y, en Nosotros, una historia contada con el scroll (palabras que se encienden, un hilo de latón que se dibuja, el lema que se desliza). Lo que el cliente aún no entrega se ve como [marcador], nunca inventado.

**Key Characteristics:**
- Fondo blanco con curvas de nivel; el verde profundo es tinta y pieza, no fondo de página.
- Una puerta dividida como hero: la hoja activa crece, la elegida llena la pantalla y la otra queda como pestaña.
- Comprar/Rentar es un estado global (en la URL) que cambia hero, destacadas, catálogo y formulario.
- Dorado como luz, nunca como texto.
- Esquinas de 22px en toda pieza grande; pastillas para todo control.
- Un solo momento fuerte de movimiento; el resto, calmo o ligado al scroll.
- Poppins en todo; Playfair solo en las frases de la puerta.

## Colors

Cinco oficiales del brandbook y dos derivados aprobados; la paleta por defecto de Tailwind está anulada, así que no existe otro color. Contrastes completos en `docs/TOKENS.md`.

### Primary
- **Verde Profundo** (oficial): tinta de todo el texto sobre blanco (13.2:1) y superficie de las piezas de marca: cápsula de navegación, menú de celular, pie, panel de Misión, mapa, hojas cerradas de la puerta, botón primario, chip activo. También el velo de las fotos (degradado de verde a transparente) que sostiene el texto sobre imagen.

### Secondary
- **Verde Medio** (oficial): solo el hover del botón primario y el color de la barra de scroll. Contra verde profundo da 1.66:1: nunca indicador.

### Tertiary
- **Dorado Claro** (oficial): la luz del sistema, siempre sobre verde (5.1:1): indicador del conmutador, subrayado del enlace de navegación activo, rendija y tiradores de la puerta, punto del mapa, anillo de foco dentro de piezas verdes, selección de texto. Sobre blanco solo como trazo decorativo (subrayado en reposo de `enlace-trazo`, hilo de Misión/Visión), porque ahí da 2.59:1.
- **Dorado Oscuro** (oficial): el latón sobre blanco: anillo de foco general (4.67:1), cursor de escritura, curvas maestras del fondo topográfico (al 30%), palomita de confirmación, contorno de "Compromiso" en el lema.

### Neutral
- **Blanco** (oficial): el suelo de todas las páginas, fondo de campos y chips; sobre verde, títulos y el nombre de las hojas.
- **Crema** (derivado, aprobado): texto sobre verde (11.22:1), botón-pastilla sobre verde o foto, panel de Visión y de confirmación, fondo de foto mientras carga, barra de filtros (al 60%) y relleno del selector del buscador. No se usa en logo ni piezas de marca.
- **Tinta Suave** (derivado): texto secundario sobre blanco (7.88:1), crema (6.70:1) y crema al 60% (7.18:1): bajadas, párrafos de relato, placeholders, conteos y los [marcadores].

### Named Rules
**The Dorado Es Luz Rule.** El dorado se enciende, se dibuja o late; nunca es texto. Dorado claro solo indica sobre verde; sobre blanco el latón que debe verse (foco, check) es dorado oscuro.

**The Blanco Es Suelo Rule.** La página es blanca. El verde profundo entra como pieza redondeada que flota o se apoya en el blanco, enmarcada a 10px del borde (24px desde 1024px), nunca como banda de color a todo el ancho.

## Typography

**Display Font:** Playfair Display (con ui-serif, Georgia), solo en la puerta
**Body Font:** Poppins (con ui-sans-serif, system-ui)

**Character:** Poppins lleva todo el sitio, títulos incluidos, en negrita compacta y grande; la jerarquía sale de la escala y no de cambiar de familia. Playfair aparece una sola vez, como la frase escrita sobre cada hoja de la puerta. Pesos cargados: 400 y 700.

### Hierarchy
- **Nombre de hoja** (Poppins 700, clamp(2.25rem, 7vw, 5rem), interlineado 1): "Comprar" / "Rentar" en la puerta, en blanco. Plegada, baja a 1.125rem y se lee "¿Prefieres Rentar?".
- **Frase de puerta** (Playfair 700, clamp(1.15rem, 2.4vw, 1.75rem), interlineado 1.25, máx. 22ch): la frase aprobada de cada hoja.
- **Lema** (Poppins 700, clamp(4rem, 15vw, 13rem), interlineado 0.95, tracking −0.03em): Calidad · Compromiso · Confianza en Nosotros; la palabra central en contorno de 2px dorado oscuro.
- **Relato** (Poppins 700, clamp(1.9rem, 4.6vw, 4rem), interlineado 1.12, tracking −0.01em): el párrafo que se enciende palabra por palabra.
- **Headline** (Poppins 700, clamp(2.25rem, 5vw, 4rem), interlineado 1.02): `h1` de Propiedades, Contacto y 404.
- **Afirmación** (Poppins 700, clamp(2rem, 4.5vw, 3.5rem), interlineado 1.05, 14–15ch): frase sobre la foto de locales y el cierre de Inicio.
- **Sección** (Poppins 700, clamp(1.85rem, 3.4vw, 2.75rem), interlineado 1.25): `h2` de sección.
- **Title** (Poppins 700, 1.25rem): título de tarjeta; 1.5–2.25rem en paneles (Misión, Visión, Visítanos, confirmación).
- **Body-lg** (Poppins 400, 1.125rem, interlineado 1.625, 38–50ch): bajadas y relato, en tinta suave sobre blanco.
- **Body** (Poppins 400, 1rem): campos y texto corriente.
- **Label** (Poppins 700, 0.9375rem): leyendas del formulario, chips, conmutador (13px en celular, 14px desde 1024px), enlaces de la cápsula (400).
- **Marca** (Poppins 400, 0.875rem, tracking 0.01em, tinta suave): datos pendientes entre corchetes.

### Named Rules
**The Playfair Solo en la Puerta Rule.** La serifa vive en las dos frases de las hojas. Cualquier otro título, por grande que sea, va en Poppins 700.

**The Dos Pesos Rule.** Solo 400 y 700. Ni itálicas ni pesos intermedios sin cargarlos antes en `index.html`.

## Layout

Celular primero. Contenedor de 72rem centrado con margen lateral de 20px (40px desde 1024px). Las piezas a sangre (puerta, foto de locales, pie) no tocan el borde: quedan enmarcadas a 10px (24px desde 1024px), así el blanco siempre rodea al verde.

- **Puerta:** ocupa la altura de la ventana (mín. 560px), con 84px arriba (96px desde 1024px) para la cápsula. En celular las hojas se apilan y la rendija es horizontal (12px); desde 1024px van lado a lado con rendija vertical (14px). Proporción de crecimiento: activa 1.75, inactiva 1 (1.25 al hover), plegada casi 0 con 64px de pestaña (76px de ancho, texto vertical, en escritorio).
- **Destacadas:** encabezado con enlace a la derecha, buscador debajo y una composición desigual: la primera propiedad grande a la izquierda (1.4fr, dos filas) y dos más a la derecha (1fr).
- **Catálogo:** barra de filtros en panel crema al 60%; resultados en 1, 2 (desde 640px) y 3 columnas (desde 1024px), separación 32px horizontal y 48px vertical.
- **Relato y Contacto:** dos columnas asimétricas desde 1024px (1fr/1.1fr, 1.35fr/1fr); el mapa de Contacto queda pegajoso a 112px.
- **Misión / Visión:** dos paneles; Visión baja 160px en escritorio para que el hilo de latón la alcance en diagonal.
- **Ritmo vertical:** secciones de 80px (112px desde 1024px); los cierres, 96px (128px).
- **Fondo topográfico:** cubre cada página o tramo blanco detrás del contenido, con bordes superior e inferior desvanecidos (8%) para no marcar dónde empieza.
- **Breakpoints:** 640px, 1024px (navegación de escritorio, hojas lado a lado).

## Elevation & Depth

Casi plano. La profundidad la dan el blanco alrededor de las piezas verdes, el velo de las fotos y la luz dorada. Solo dos cosas proyectan sombra: lo que flota sobre el contenido (la cápsula de navegación) y la barra de búsqueda sobre el terreno. El brillo dorado no es sombra: es la luz de la rendija y los tiradores.

### Shadow Vocabulary
- **Cápsula** (`box-shadow: 0 10px 30px rgb(1 22 11 / 0.28)`): la navegación flotante.
- **Buscador** (`box-shadow: 0 10px 30px rgb(5 56 30 / 0.08)`): la barra de búsqueda de Inicio, con borde verde profundo al 10%.
- **Luz de rendija** (`box-shadow: 0 0 16px 3px rgb(191 156 90 / 0.55)`): la junta de la puerta; sube a `0 0 40px 10px rgb(191 156 90 / 0.9)` en el destello de apertura.
- **Luz de tirador** (`box-shadow: 0 0 12px rgb(191 156 90 / 0.5)`): los tiradores de latón de las hojas cerradas.

### Named Rules
**The Solo Flota la Cápsula Rule.** Tarjetas, paneles y fotos van planos. Sombra fuerte solo para lo que flota sobre el contenido.

## Shapes

- **Hoja** (22px): puerta, foto de locales, pie, paneles de Misión, Visión, mapa y confirmación, barra de filtros, foto de Nosotros. Es la esquina de toda pieza grande.
- **Foto de tarjeta** (20px, proporción 4/3): un paso menos que la hoja.
- **Campo** (16px): campos de texto y área de mensaje.
- **Pastilla** (redondeo total): botones, chips, conmutador, botón de menú, buscador desde 640px (22px en celular, donde se apila).
- **Tiradores:** barras redondeadas de 72 × 6px en dorado claro, cerca de la rendija.
- **Curvas de nivel:** anillos orgánicos de trazo de 1px que no escala, achatados; verde profundo al 10%, cada quinto en dorado oscuro al 30%.

## Components

### La puerta (componente firma)
Dos hojas de foto con velo verde (5% arriba a 90% abajo) y su nombre, frase y botón.
- **Apertura:** a los 450ms de cargar, cada hoja cerrada se desliza fuera (1400ms, `cubic-bezier(0.65, 0, 0.2, 1)`), la rendija destella (1.6s) y el símbolo en crema se desvanece al 75%. El texto entra a los 900ms. Una vez por carga de página; no se repite al volver a Inicio dentro del sitio. Con `prefers-reduced-motion` la puerta ya está abierta.
- **Elegir:** tocar la hoja la vuelve activa (crece en 850ms, la foto pasa de escala 1.08 a 1); su botón crema lleva al catálogo con la operación en la URL. Al elegir, la otra hoja se pliega a pestaña "¿Prefieres …?".
- **Reposo:** la rendija respira (opacidad al 50%, 4s).

### Navigation
- **Cápsula:** pastilla verde profundo flotante, centrada, hasta 1180px de ancho; con scroll se encoge a 980px y el logo baja de tamaño (500ms). Logo a la izquierda; enlaces de 15px en crema con subrayado dorado claro de 2px que se dibuja desde la izquierda (hover y activo); conmutador; CTA "Agenda tu cita" en pastilla crema (hover a blanco).
- **Celular (bajo 1024px):** botón redondo de 44px (crema al 10%) con icono de dos líneas; abre un menú a pantalla completa en verde profundo con enlaces de clamp(2rem, 10vw, 2.75rem) en 700 y el CTA al pie.
- **Pie:** hoja verde profundo de 22px, enmarcada; logo grande, lema en 15px con tracking 0.04em, enlaces de 1.125rem, línea de datos en [marcadores] y crédito de las fotos de muestra (Unsplash).
- **Logo:** PNG oficial del cliente recoloreado sobre fondo transparente, sin vectorizar; se cambia por el SVG cuando llegue.

### Conmutador Comprar | Rentar
Pista de pastilla en crema al 10% sobre la cápsula; un indicador dorado claro se desliza bajo la opción activa (500ms, `cubic-bezier(0.22, 1, 0.36, 1)`). Activa en verde profundo, inactiva en crema (hover a blanco). Cambia el modo de todo el sitio y lo guarda en la URL (#venta / #renta).

### Buttons
- **Shape:** pastilla, alto mínimo 48px (52px en los CTA de cierre y envío).
- **Primario:** verde profundo con texto crema 700, 28–32px de padding lateral; hover a verde medio (200ms).
- **Pastilla crema:** sobre verde o foto, crema con texto verde profundo 700; hover a blanco.
- **Enlace de trazo:** texto 700 con subrayado dorado claro de 2px en reposo; con el hover se dibuja encima un subrayado del color del texto (450ms).
- Los botones llevan solo texto.

### Chips
- **Style:** pastilla de 44px, borde verde profundo al 15% sobre blanco, texto 700 de 15px; hover sube el borde al 40%.
- **Activo:** verde profundo con texto crema. Se usan para filtros del catálogo y para contestar el formulario tocando (qué busco, tipo, canal, horario).

### Cards / Containers
- **Tarjeta de propiedad:** la foto manda (20px, 4/3, fondo crema mientras carga, zoom a 1.03 en 900ms al hover); debajo, título en Title y una línea en Marca con zona · precio · m² o sus [marcadores]. Sin caja ni borde.
- **Paneles:** verde profundo (Misión, mapa) o crema (Visión, confirmación), 22px, 32px de padding (40–48px desde 1024px).
- **Vacío:** borde punteado verde profundo al 25%, 22px, con salida "Ver todas".

### Inputs / Fields
- **Style:** blanco, borde verde profundo al 15%, 16px de radio, 48px de alto, placeholder en tinta suave. En el buscador, el selector es pastilla crema al 60% con valor en 700.
- **Focus:** anillo dorado oscuro de 2px separado 3px (dorado claro dentro de piezas verdes, `sobre-verde`); los campos del formulario además oscurecen el borde a verde profundo.
- **Error:** mensaje de 0.875rem en 700 bajo el campo, con `role="alert"`.

### Mapa de Contacto
Panel verde profundo con curvas de nivel claras (crema al 14%, cada cuarta en dorado claro al 50%) y un punto dorado claro con un anillo que late (2.2s) donde estará la oficina; debajo, los datos en [marcadores].

### Confirmación
Panel crema que entra suave; un círculo verde profundo y una palomita dorado oscuro se dibujan en un trazo (900ms, la palomita 350ms después). El aviso de que el envío aún no está conectado va como marcador visible.

### Nosotros: historia con scroll
- **Relato que se enciende:** sección anclada de 200svh (230svh en escritorio); cada palabra pasa de opacidad 14% a 100% con el avance.
- **Hilo de latón:** una curva de 2px en dorado claro se dibuja detrás de Misión y Visión mientras se recorren; los paneles entran con 24px de subida.
- **Lema deslizante:** las tres palabras se desplazan en direcciones opuestas (hasta ±18vw) según el scroll.
- Con `prefers-reduced-motion` todo aparece completo y quieto.

## Do's and Don'ts

### Do:
- **Do** usar el blanco como suelo y el verde profundo como tinta y como pieza redondeada (22px) enmarcada a 10px / 24px del borde.
- **Do** reservar el dorado claro para la luz sobre verde: indicador, subrayado activo, rendija, punto del mapa, foco en piezas verdes.
- **Do** usar dorado oscuro para el latón que debe verse sobre blanco: foco, check, curvas maestras.
- **Do** escribir el texto secundario sobre blanco o crema en tinta suave.
- **Do** mostrar todo dato pendiente como [marcador] visible en Marca, nunca inventado.
- **Do** dejar que Comprar/Rentar cambie el contenido con la entrada suave (600ms, 14px) y guardarlo en la URL.
- **Do** acreditar las fotos de stock en el pie mientras existan.
- **Do** respetar `prefers-reduced-motion`: puerta abierta, scroll sin animación, todo visible.
- **Do** variar la composición de las propiedades destacadas (una grande, las demás chicas).

### Don't:
- **Don't** agregar otro momento de movimiento fuerte: la puerta es el único; lo demás es calmo o ligado al scroll.
- **Don't** usar kickers o antetítulos en mayúsculas sobre los títulos.
- **Don't** resaltar una sola palabra dentro de un titular con otro color, familia o subrayado.
- **Don't** numerar secciones o pasos con 01 / 02 / 03.
- **Don't** armar rejillas de tarjetas idénticas como recurso de composición.
- **Don't** rellenar superficies, botones o texto con degradados; el degradado solo existe como velo de legibilidad sobre foto y como luz de la rendija.
- **Don't** poner iconos decorativos en los botones con texto.
- **Don't** usar Playfair fuera de las frases de la puerta, ni pesos distintos de 400 y 700.
- **Don't** usar dorado (claro u oscuro) como texto, ni dorado claro como indicador sobre blanco (2.59:1).
- **Don't** usar verde medio como borde o indicador sobre verde profundo (1.66:1).
- **Don't** deformar, rotar, reordenar ni vectorizar el logo; solo se usan las versiones blanca y verde del PNG oficial, provisionales hasta el SVG.
