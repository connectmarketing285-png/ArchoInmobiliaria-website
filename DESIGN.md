---
name: ARCHO Inmobiliaria
description: El tablero de llaves de la oficina; cada propiedad es una llave en su gancho y buscar es llenar tu propia etiqueta.
colors:
  verde-profundo: "#05381E"
  verde-medio: "#195C3A"
  dorado-oscuro: "#926E30"
  dorado-claro: "#BF9C5A"
  blanco: "#FFFFFF"
  crema: "#F3ECDD"
  tablero-hueco: "#01170c"
  tablero-canto: "rgb(46 125 84 / 0.85)"
  luz-lampara: "rgb(70 150 104 / 0.3)"
typography:
  display:
    fontFamily: "Playfair Display, ui-serif, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.05
  display-lg:
    fontFamily: "Playfair Display, ui-serif, Georgia, serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 1.05
  headline:
    fontFamily: "Playfair Display, ui-serif, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.04
  title:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
  title-sm:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.25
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
  body-sm:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  campo:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
  sello:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.14em"
  sello-muestra:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.14em"
  nav:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  logotipo:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  logotipo-sub:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.24em"
rounded:
  impresion-foto: "2px"
  sello: "4px"
  impresion: "4px"
  etiqueta-pie: "10px"
  letrero: "12px"
  ventana-foto: "14px"
  etiqueta-grande-pie: "16px"
  etiqueta-hombro: "28px"
  etiqueta-grande-hombro: "40px"
  etiqueta: "28px 28px 10px 10px"
  etiqueta-grande: "40px 40px 16px 16px"
  full: "9999px"
spacing:
  gutter: "20px"
  ojal-x-lateral: "24px"
  riel: "14px"
  tablero-paso: "28px"
  seccion: "96px"
  seccion-lg: "128px"
  contenedor: "72rem"
components:
  etiqueta-buscador:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.verde-profundo}"
    rounded: "{rounded.etiqueta-grande}"
    padding: "48px 24px 24px"
  etiqueta-llave:
    backgroundColor: "{colors.verde-medio}"
    textColor: "{colors.crema}"
    rounded: "{rounded.etiqueta}"
    padding: "36px 10px 16px"
  ventana-foto:
    backgroundColor: "{colors.verde-profundo}"
    rounded: "{rounded.ventana-foto}"
  impresion:
    backgroundColor: "{colors.crema}"
    rounded: "{rounded.impresion}"
    padding: "8px"
  rotulo-muestra:
    backgroundColor: "rgb(5 56 30 / 0.85)"
    textColor: "{colors.crema}"
    typography: "{typography.sello-muestra}"
    rounded: "{rounded.sello}"
    padding: "2px 6.4px"
  button-primary:
    backgroundColor: "{colors.verde-profundo}"
    textColor: "{colors.blanco}"
    typography: "{typography.campo}"
    rounded: "{rounded.full}"
    padding: "0 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.verde-medio}"
  cta-cabecera:
    backgroundColor: "{colors.dorado-claro}"
    textColor: "{colors.verde-profundo}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "44px"
  cta-cabecera-hover:
    backgroundColor: "{colors.crema}"
  pastilla-crema:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.verde-profundo}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "44px"
  pastilla-crema-hover:
    backgroundColor: "{colors.dorado-claro}"
  campo-renglon:
    backgroundColor: "transparent"
    textColor: "{colors.verde-profundo}"
    typography: "{typography.campo}"
    rounded: "0"
    height: "48px"
  sello:
    textColor: "currentColor"
    typography: "{typography.sello}"
    rounded: "{rounded.sello}"
    padding: "2px 6.4px"
  letrero:
    backgroundColor: "{colors.verde-medio}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.letrero}"
    padding: "32px 24px 24px"
---

# Design System: ARCHO Inmobiliaria

## Overview

**Creative North Star: "El tablero de llaves"**

El sitio es el tablero de llaves de una oficina inmobiliaria. Toda la página es una sola superficie perforada en verde profundo, con hoyos de verdad y el grano de un tablero pintado, dividida en zonas por rieles de madera pintada en verde medio; cada zona recibe su propio charco de luz de lámpara. De esos rieles cuelgan ganchos de latón, de los ganchos cuelgan aros, y de los aros cuelgan etiquetas de llavero. Cada propiedad es una llave con su etiqueta; buscar es llenar tu propia etiqueta crema; las llamadas a la acción también son etiquetas que cuelgan. El acceso es literal: nada de foto de fachada a sangre con buscador encima ni rejilla de tarjetas. La fotografía entra como objeto del tablero: una impresión con borde crema clavada con tachuela de latón, o una ventana en la etiqueta de la llave.

Una sola forma, la etiqueta (esquinas superiores muy redondeadas, inferiores apenas, y un ojal perforado de verdad por el que se ve el tablero), se repite a todas las escalas: buscador, ficha de propiedad, CTA de cierre. El latón en reposo es dorado oscuro; se enciende a dorado claro solo cuando es la señal activa. Los estados se rotulan sobre la etiqueta misma (DISPONIBLE · APARTADA · VENDIDA · PROVISIONAL), nunca como avisos sueltos. Lo provisional se ve provisional: toda foto de stock lleva el rótulo "Foto de muestra" (o "Muestra" en la etiqueta) y el crédito en el pie, hasta que lleguen las fotos del cliente.

La densidad es de móvil primero (375px): una columna, márgenes de 20px, áreas táctiles de 44px. El movimiento es físico y corto: una etiqueta que se toca se balancea desde su gancho y vuelve al reposo; las etiquetas del tablero nunca cuelgan perfectamente rectas.

**Key Characteristics:**
- Una sola superficie: el tablero perforado es el fondo de toda la página; las secciones son zonas del mismo tablero separadas por rieles y bañadas por su propia luz, no cajas apiladas.
- Una sola forma: la etiqueta de llavero con ojal perforado, en dos escalas.
- Jerarquía colgante: riel → gancho → aro → etiqueta, siempre en ese orden.
- Latón con dos estados: dorado oscuro en reposo, dorado claro como señal activa.
- Estados rotulados sobre el objeto con el sello.
- Fotografía como objeto físico: impresión clavada o ventana en la etiqueta, nunca a sangre; la de muestra siempre rotulada.
- Paleta, tipografías y logo del brandbook, fijos.

## Colors

Dos verdes de tablero, dos dorados de latón y dos tintas claras; solo existen los colores de marca (la paleta por defecto de Tailwind está anulada), más tres derivados de verde que solo construyen la profundidad del tablero. Los contrastes medidos viven en `docs/TOKENS.md`; aquí solo se citan los que deciden una regla.

### Primary
- **Verde Profundo de Tablero** (oficial): la superficie de todo el sitio (y la barra de cabecera, lisa), la tinta de las etiquetas crema (títulos, campos, bordes de renglón) y el fondo del botón primario dentro de una etiqueta crema.

### Secondary
- **Verde Medio de Riel** (oficial): rieles, etiquetas del tablero (fichas de propiedad, CTA de locales) y el letrero colgado. Contra verde profundo da 1.66:1: es cambio de plano, nunca indicador ni borde de estado.

### Tertiary
- **Latón en Reposo** (dorado oscuro, oficial): ganchos, aros y llaves en reposo. Solo decorativo sobre verde (2.83:1); nunca texto.
- **Latón Encendido** (dorado claro, oficial): la señal activa y nada más: ganchos/aros/llaves de las etiquetas que coinciden con el filtro, el latón del buscador, el hover de las etiquetas que son enlace, el CTA de cabecera, el subrayado de enlaces y del enlace de navegación activo, el anillo de foco sobre verde, la selección de texto y el cursor de escritura.

### Neutral
- **Blanco** (oficial): títulos (`h1`–`h6`), navegación activa, logotipo, texto del botón primario y del letrero.
- **Crema Cálido** (derivado, NO oficial, aprobado por el cliente para cuerpo de texto): color por defecto del cuerpo sobre verde (11.22:1 sobre verde profundo, 6.78:1 sobre verde medio) y papel de las etiquetas que el visitante llena o toca (buscador, CTA de cierre, pastilla dentro de la etiqueta de locales) y del borde de las impresiones fotográficas. No se usa en logo ni piezas de marca.

### Profundidad del tablero (derivados, solo materia)
- **Hueco del Tablero** (verde casi negro): el núcleo de cada perforación. Solo en el patrón del tablero.
- **Canto Iluminado** (verde claro translúcido): el borde interior inferior de cada perforación, el que recibe la luz de arriba. Solo en el patrón del tablero.
- **Luz de Lámpara** (verde claro al 30%): el charco de luz de cada zona. Solo en la utilidad de luz.

### Named Rules
**The Latón Encendido Rule.** El dorado claro significa "esto es lo activo": coincide, está enfocado, está bajo el puntero, es la acción principal. Si un dorado claro no responde a ninguna de esas preguntas, sobra.

**The Dos Verdes No Hablan Rule.** Verde medio sobre verde profundo nunca comunica estado (1.66:1). Indicadores, subrayados activos y foco van en dorado claro.

**The Materia No Habla Rule.** Hueco, canto y luz de lámpara son materia del tablero: nunca texto, borde, fondo de pieza ni indicador de estado.

**The Foco Según Papel Rule.** Sobre verde, el anillo de foco es dorado claro (2px, separación 3px). Dentro de una superficie crema (`sobre-crema`) el dorado claro no llega a 3:1 y el anillo pasa a verde profundo; el cursor de escritura también.

## Typography

**Display Font:** Playfair Display (con ui-serif, Georgia)
**Body Font:** Poppins (con ui-sans-serif, system-ui)

**Character:** Poppins lleva el sitio entero, cercano y claro; Playfair aparece solo para la frase destacada, como la frase escrita a mano en una etiqueta. Pesos cargados: 400 y 700, los del brandbook.

### Hierarchy
- **Display / Display-lg** (Playfair 700; 2.5rem en móvil, 3rem desde 640px, 3.5rem desde 1024px; interlineado 1.05; `text-wrap: balance`): la pregunta de la etiqueta-buscador, "¿Dime qué buscas?" en Inicio, "Propiedades" en el catálogo.
- **Headline** (Playfair 400; 2–2.25rem en móvil, 2.75–3rem desde 640px; interlineado 1.04–1.06; ancho 14–16ch; balance): las frases aprobadas del brandbook que abren cada zona.
- **Title** (Poppins 700, 1.5rem): títulos de bloque y el título de la etiqueta CTA; 1.25rem en la etiqueta de locales.
- **Title-sm** (Poppins 700, 1rem en móvil y 1.125rem desde 640px, interlineado ajustado): tipo de inmueble en la ficha del tablero.
- **Body-lg** (Poppins 400, 1.125rem, interlineado 1.625, máx. ~65ch): párrafos de relato.
- **Body / Body-sm** (Poppins 400, 1rem / 0.875rem): texto de ficha, avisos de muestra, pie.
- **Campo** (Poppins 700, 1.0625rem): valor elegido en cada renglón del buscador; el placeholder baja a 400 en verde medio, la etiqueta del renglón ("Busco", "para", "en") va en 400.
- **Sello** (Poppins 700, 0.6875rem, tracking 0.14em, mayúsculas): estado rotulado en la etiqueta.
- **Sello-muestra** (Poppins 700, 0.625rem, tracking 0.14em, mayúsculas): el rótulo "Foto de muestra" / "Muestra" sobre fotos de stock; un paso por debajo del sello para no competir con el estado.
- **Nav** (Poppins 400, 0.9375rem): enlaces de la barra de escritorio.
- **Logotipo / Logotipo-sub** (Poppins 700 a 1.375rem con tracking 0.02em; Poppins 400 a 0.625rem con tracking 0.24em; interlineado 1): solo el logotipo compuesto provisional.

### Named Rules
**The Dos o Tres Líneas Rule.** Playfair solo en destacados. Si el texto pasa de dos o tres líneas, va en Poppins.

**The Dos Pesos Rule.** Solo 400 y 700. Otro peso o una itálica exigen cargarlo primero en `index.html`; no se sintetizan.

## Layout

Móvil primero. Contenedor centrado de 72rem con margen lateral de 20px. Las zonas del tablero abren y cierran con un riel a todo el ancho; el contenido que cuelga se sube 14px (el grosor del riel) para que los ganchos queden atornillados sobre él.

- **Tablero perforado:** fondo del `body`, de toda la página; la barra de cabecera es la única franja lisa. Cada perforación tiene un núcleo de hueco de 2.4px de radio (borde a 2.9px) y, 1.5px más abajo, el canto iluminado de 2.9px (borde a 3.4px), así se lee como agujero con luz desde arriba. Paso de 28px en ambas direcciones, desplazado 14px. Encima, un grano de ruido fractal (SVG `feTurbulence`, frecuencia 0.85, 2 octavas, blanco al 9% de alfa) en mosaico de 180px.
- **Luz de lámpara:** cada zona lleva su charco de luz detrás del contenido: elipse radial de luz de lámpara a transparente al 70%, 55% de ancho por 60% de alto, centrada por defecto en 50% / 45%. Se ajusta por zona con tres variables (posición x, posición y, ancho): las zonas de búsqueda la suben al borde superior (y 0%, ancho 70%) sobre la columna del buscador; las de relato, locales y cierre la corren hacia la impresión o la etiqueta (x 68–78%). Se apaga antes del borde de la sección, sin cortes entre zonas.
- **Zona de búsqueda:** una columna en móvil; desde 1024px, etiqueta-buscador en columna de hasta 26rem (24rem y pegajosa en el catálogo) y tablero a la derecha, bajado 96px para que la primera fila de llaves cuelgue más abajo que el buscador.
- **Tablero de llaves:** 1 columna bajo 360px, 2 desde 360px, 3 desde 640px; separación 24px horizontal (40px desde 640px) y 32px vertical. Los tramos de riel de cada llave se extienden hasta la mitad del hueco, así una fila se lee como un solo riel continuo.
- **Ritmo vertical:** zonas separadas por 96px (128px desde 1024px); el cierre, 112px (144px).
- **Relato:** titular y párrafo (columna de hasta 34rem) a la izquierda; en escritorio, una impresión clavada a la derecha en columna de hasta 28rem.
- **Locales:** titular y párrafo a la izquierda (hasta 26rem); a la derecha la impresión del local y, colgando de su borde inferior, la etiqueta-enlace alineada a la derecha.
- **Breakpoints:** 360px, 640px, 768px (navegación de escritorio), 1024px.

## Elevation & Depth

La profundidad es física: las cosas cuelgan o se clavan delante del tablero y proyectan sombra sobre él. La superficie no proyecta sombra, pero tiene materia: perforaciones con hueco y canto iluminado, grano de pintura y un charco de luz de lámpara por zona. Las etiquetas llevan un brillo de lámina leve de arriba abajo.

### Shadow Vocabulary
- **Sombra de colgante** (`filter: drop-shadow(0 0.75rem 1rem rgb(1 22 11 / 0.55)) drop-shadow(0 0.125rem 0.25rem rgb(1 22 11 / 0.4))`): toda etiqueta y el letrero. Va en un contenedor sin máscara, porque la máscara del ojal recortaría la sombra.
- **Sombra de tachuela** (`filter: drop-shadow(0 3px 2px rgb(1 22 11 / 0.6))`): la cabeza de latón de la tachuela, corta porque está pegada al tablero.
- **Lámina** (degradado vertical: blanco al 7% arriba, transparente al 45%, verde oscuro del sistema al 8% abajo): brillo de papel sobre toda etiqueta (buscador, llaves, locales, cierre). No es sombra; no se aplica a impresiones ni al letrero.
- **Sombra de riel** (`box-shadow: 0 0.5rem 0.5rem -0.375rem rgb(1 22 11 / 0.6), inset 0 1px 0 rgb(255 255 255 / 0.08)`): dispersión negativa para que no se derrame por los extremos y los tramos contiguos se unan; brillo superior de 1px.

### Named Rules
**The Cuelga o Es Tablero Rule.** Solo proyecta sombra lo que cuelga de un gancho, lo que está clavado con tachuela, o el riel mismo. Un bloque que no cuelga ni está clavado es tablero y queda sin sombra.

**The Luz Contenida Rule.** La luz de lámpara va detrás del contenido y se apaga antes del borde de su zona; nunca dibuja un rectángulo ni marca dónde empieza una sección.

**The Orden de Capas Rule.** Gancho delante de todo; aro detrás de la etiqueta, asomando por el ojal; llave entre aro y etiqueta, cayendo por fuera del hombro.

## Shapes

- **Etiqueta** (28px arriba, 10px abajo): ojal perforado con máscara radial, 7px de radio a 14px del borde superior, centrado. En el tablero el ojal se corre al hombro izquierdo (24px) y la llave cuelga por fuera.
- **Etiqueta grande** (40px arriba, 16px abajo): ojal de 10px de radio a 20px del borde. Para buscador y CTA de cierre.
- **Letrero** (12px parejo): dos ojillos perforados donde entran las puntas de dos ganchos.
- **Pastilla** (redondeo total): botones y CTA.
- **Sello** (4px): rótulo de estado de trazo fino.
- **Campo del buscador** (sin redondeo): un renglón subrayado, como escribir sobre la etiqueta.
- **Ventana de foto** (14px parejo, proporción 4/3): la foto dentro de la etiqueta de la llave, sobre el texto.
- **Impresión** (4px el papel, 2px la foto): borde crema de 8px (10px desde 640px), girada entre −1.5° y 2°; la proporción se elige por ubicación (4/5, 4/3, 5/4, 16/10).
- **Latón:** gancho dibujado (tornillo con centro perforado y gancho de trazo de 3px redondeado); aro circular de trazo de 3px, 48px (56px en grande); llave de cabeza redonda girada 14°; tachuela de 20px en dorado oscuro con reflejo blanco al 28%, centrada 10px por encima del borde superior de la impresión.

**The Ojal Verdadero Rule.** El ojal es un agujero, no un círculo pintado: se ve el tablero (y sus perforaciones) a través de él.

## Components

### Etiqueta-buscador (componente firma)
La etiqueta crema grande que el visitante llena, colgada del gancho y aro en latón encendido.
- **Forma:** etiqueta grande; padding 48px arriba (deja libre el ojal), 24px a los lados (32px desde 640px), 24px abajo.
- **Contenido:** pregunta en Display; tres renglones "Busco [tipo] / para [operación] / en [zona]"; botón primario a todo el ancho cuando lleva acción.
- **Interacción:** al cambiar tipo u operación, la etiqueta se balancea desde el gancho (900ms, `cubic-bezier(0.22, 1, 0.36, 1)`, ±1.6° amortiguado) y las llaves que no coinciden se atenúan. Sin movimiento si `prefers-reduced-motion`.

### Llave del tablero
Una propiedad = una llave colgada con su etiqueta verde medio.
- **Forma:** etiqueta con lámina y ojal lateral a 24px, alto mínimo 176px, padding 36px arriba, 10px (12px desde 640px) a los lados, 16px abajo.
- **Foto:** ventana de foto a todo el ancho sobre el texto (fondo verde profundo mientras carga), separada 12px; si es de muestra lleva el rótulo corto "Muestra". El texto va 4px más adentro que la foto.
- **Contenido:** tipo (Title-sm, blanco heredado del encabezado), operación y zona en Body-sm crema, sello de estado al pie. Sin zona confirmada se escribe "Zona por publicar".
- **Reposo:** inclinación natural de −1.5° a +1.5°, girando desde el ojal.
- **Estados:** coincide → latón en dorado claro; no coincide → opacidad 35% y saturación 50%, transición de 500ms, y se oculta a lectores de pantalla.

### Impresión clavada
Una fotografía impresa clavada al tablero con una tachuela de latón: el modo de traer fotografía grande a una zona sin romper el tablero.
- **Forma:** papel crema (4px de radio, borde de 8px; 10px desde 640px) y foto de 2px de radio con fondo verde medio mientras carga; sombra de colgante en la figura; giro de reposo leve, distinto en cada una.
- **Tachuela:** en latón en reposo; nunca se enciende, porque no es interactiva.
- **Muestra:** si la foto es de stock, lleva el rótulo "Foto de muestra".
- **Combinación:** una etiqueta-enlace puede colgar del borde inferior de una impresión (locales), delante de ella.

### Rótulo de muestra
Rótulo sobre toda foto de stock provisional, abajo a la izquierda a 8px de los bordes: sello sin borde sobre verde profundo al 85%, texto crema en Sello-muestra. "Foto de muestra" en impresiones; "Muestra" en la ventana de la etiqueta (con el texto completo como `title`). Se retira cuando la foto es del cliente.

### Buttons
- **Shape:** pastilla (redondeo total), alto mínimo 44px (52px el primario del buscador).
- **Primario en etiqueta crema:** verde profundo con texto blanco 700; hover a verde medio, presión a escala 0.99, transición de color de 200ms.
- **CTA de cabecera (provisional "Agenda tu cita"):** dorado claro con texto verde profundo 700 de 0.875rem; hover a crema.
- **Pastilla crema en etiqueta verde:** crema con texto verde profundo; con el hover sobre la etiqueta entera pasa a dorado claro. Lleva la flecha dibujada (16px, trazo 2px redondeado).
- **Enlace de texto:** blanco 700 con subrayado dorado claro de 2px separado 8px; hover cambia el subrayado a crema.

### Etiquetas-enlace (CTA colgantes)
Las acciones de zona también cuelgan: etiqueta verde medio (locales) o etiqueta grande crema (cierre), con su pastilla dentro. Todo el colgante es el enlace; con el hover el latón se enciende y la etiqueta se balancea una vez (keyframe de 900ms, máx. 2°).

### Inputs / Fields
- **Style:** renglón sin fondo ni redondeo, subrayado inferior de 2px en verde profundo, alto mínimo 48px, valor en 700; los selectores llevan un chevrón dibujado a la derecha.
- **Focus:** anillo verde profundo con separación de 2px (regla Foco Según Papel).

### Sello
- **Style:** rótulo en mayúsculas con borde de 1px en el color de la tinta (crema sobre verde medio), radio 4px.
- **Vocabulario cerrado:** DISPONIBLE · APARTADA · VENDIDA · PROVISIONAL. Cada etiqueta lleva exactamente uno.

### Letrero
Pieza de señalética colgada de dos ganchos: verde medio, texto blanco 700 en mayúsculas con tracking 0.14em, 1rem en móvil y 1.25rem desde 640px. Hoy lleva las tres líneas de ARCHO (Diseño · Construcción · Comercialización); en móvil se apilan.

### Navigation
- **Barra:** verde profundo, logotipo a la izquierda, enlaces a 0.9375rem en crema; hover a blanco; activo en blanco 700 con subrayado dorado claro de 2px separado 8px. CTA de cabecera siempre visible.
- **Móvil (bajo 768px):** botón de menú de 44px con icono dibujado de dos líneas; el panel abre bajo un riel, enlaces de 1.25rem y 52px de alto separados por líneas verde medio.
- **Pie:** riel superior, logotipo, lema en 0.875rem con tracking 0.08em, enlaces con subrayado al hover; la línea de derechos incluye el crédito de las fotografías de muestra (Unsplash) mientras existan.
- **Logotipo:** compuesto en Poppins (Logotipo para ARCHO; Logotipo-sub para INMOBILIARIA) como sustituto PROVISIONAL hasta recibir los SVG oficiales.

## Do's and Don'ts

### Do:
- **Do** colgar cada pieza en el orden riel → gancho → aro → etiqueta, con la sombra de colgante en el contenedor sin máscara.
- **Do** usar la etiqueta (28/10px) o la etiqueta grande (40/16px) para cualquier pieza nueva que contenga una propiedad, un formulario o una acción de zona.
- **Do** reservar el dorado claro para la señal activa: coincidencia, foco sobre verde, hover de enlace, acción principal de cabecera.
- **Do** escribir el estado de cada propiedad con un solo sello del vocabulario DISPONIBLE · APARTADA · VENDIDA · PROVISIONAL.
- **Do** darle a cada etiqueta del tablero una inclinación de reposo distinta entre −1.5° y +1.5°.
- **Do** usar crema para cuerpo y blanco para títulos y navegación; sobre verde medio el texto normal va en blanco o crema.
- **Do** pasar el foco a verde profundo dentro de superficies crema.
- **Do** respetar `prefers-reduced-motion`: sin balanceo ni transiciones largas.
- **Do** traer fotografía como impresión clavada con tachuela o como ventana en la etiqueta de la llave.
- **Do** rotular toda foto de stock ("Foto de muestra" / "Muestra") y acreditarla en el pie hasta reemplazarla por la del cliente.
- **Do** darle a cada zona su luz de lámpara detrás del contenido, colocada hacia la pieza principal de la zona.

### Don't:
- **Don't** usar verde medio sobre verde profundo como borde, indicador o estado.
- **Don't** usar dorado oscuro como texto, ni dorado claro como texto normal sobre verde medio.
- **Don't** pintar el ojal: es un agujero recortado con máscara.
- **Don't** apilar secciones como cajas con fondo propio; cada zona es parte del mismo tablero, delimitada por rieles.
- **Don't** poner fotografía a sangre ni como fondo de una zona.
- **Don't** usar hueco, canto o luz de lámpara fuera del tablero y su luz.
- **Don't** usar Playfair en textos de más de dos o tres líneas, ni pesos distintos de 400 y 700.
- **Don't** escribir precios, metros ni ubicaciones en las etiquetas mientras los datos sean de muestra.
- **Don't** alterar, recolorear ni vectorizar el logo; el logotipo compuesto es provisional.
