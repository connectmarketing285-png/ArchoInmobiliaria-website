# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas en México que buscan **vivienda** para comprar o rentar, y negocios que buscan **local comercial**. Buscan casi siempre desde el celular, en ratos sueltos: comparan opciones, revisan si algo cabe en su presupuesto y deciden si vale la pena contactar. Muchas no son expertas en el sector y llegan con dudas sobre el proceso.

## Product Purpose

Sitio de ARCHO Inmobiliaria: mostrar las propiedades disponibles y convertir el interés en contacto. Éxito = que quien encuentra una propiedad que le sirve sepa cómo dar el siguiente paso y lo dé.

## Positioning

**Acceso, no lujo.** Del brandbook: "una visión más cercana y accesible del sector inmobiliario". Misión: facilitar el acceso a oportunidades inmobiliarias para un mayor número de personas, con un proceso transparente, profesional y cercano. El registro es cercano y profesional, no aspiracional ni distante; distinto del sitio de ARCHO (sobrio, corporativo).

Respaldo de familia: ARCHO Inmobiliaria es la línea inmobiliaria de ARCHO, con tres líneas visibles en la señalética: Diseño · Construcción · Comercialización. Lema: Calidad · Compromiso · Confianza.

## Operating Context

- Páginas: Inicio, Propiedades (catálogo con filtros), Nosotros, Contacto (formulario + datos + WhatsApp). Estructura propuesta, pendiente de confirmación del cliente.
- Se enlaza desde el menú del sitio de ARCHO, abriendo en ventana nueva.
- Dominio: subdominio de `archo.com.mx`. `archoinmobiliaria.com` (en las piezas del brandbook) está descartado.

## Capabilities and Constraints

- Stack: Vite + React + TypeScript + Tailwind v4 + React Router; deploy en Vercel. Sin librerías de animación (Intersection Observer).
- **Gestión del catálogo: sin decidir** (A archivo en repo, B CMS headless, C portal). Mientras tanto, los datos de propiedades viven aislados en `src/data/` con una forma que permita migrar a cualquiera de las tres sin rehacer la UI.
- **CTA principal: sin decidir.** "Agenda tu cita" aparece en las aplicaciones; se usa como provisional y marcado como pendiente.
- Datos de contacto: sin confirmar. El teléfono (444 123 4567) y la dirección (Santos Degollado 123) del brandbook parecen de relleno; no se publican.
- Razón social ("S.A de C.V."): sin confirmar dónde va.

## Brand Commitments

- Nombre: **ARCHO Inmobiliaria**, siempre. Nunca "ARCHO Inmobiliario" ni solo "INMOBILIARIA".
- Paleta, tipografías y logo del brandbook no se negocian (ver `docs/TOKENS.md`). Crema `#F3ECDD` es derivado aprobado para cuerpo de texto.
- Poppins para títulos y cuerpo; Playfair Display solo en destacados (frase del hero, entradillas, citas, cifras). Si el texto pasa de dos o tres líneas, va en Poppins.
- Logo: símbolo compartido con ARCHO. No alterar colores, deformar, rotar ni cambiar el orden de elementos. SVG pendientes de la diseñadora; no vectorizar PNG.
- Copy aprobado: relato de marca, misión y visión del brandbook, y las frases "Aquí comienzan tus nuevas historias", "Tu siguiente paso está a la vuelta de la esquina", "¿Dime qué buscas?", "Construimos espacios que impulsan tu negocio".

## Evidence on Hand

- Brandbook: `referencia/BRANDBOOK-ARCHO-INMOBILIARIA.pdf` (fuera de git).
- **No existen todavía:** propiedades reales, fotos, precios, metros, ubicaciones, disponibilidad, testimonios, cifras de clientes, redes sociales, aviso de privacidad. No se inventan. Las fotos de stock y cualquier texto provisional van marcados visiblemente como provisionales.

## Product Principles

1. **Honestidad antes que relleno.** Nada inventado; lo provisional se ve provisional.
2. **El siguiente paso siempre a la mano.** En cualquier pantalla, contactar debe estar a un toque.
3. **Claridad para no expertos.** Lenguaje llano, datos clave de cada propiedad visibles sin buscar.
4. **Móvil primero de verdad.** Diseñado y verificado a 375px antes que escritorio.

## Accessibility & Inclusion

WCAG AA mínimo (contrastes medidos en `docs/TOKENS.md`). Áreas táctiles de 44px, `prefers-reduced-motion` respetado, sin scroll horizontal a 320px. Lighthouse mobile como métrica de cierre.
