# Tokens de diseño — ARCHO Inmobiliaria

> **Actualización (rediseño «puerta dividida»):** el fondo principal ahora es **blanco**; el verde profundo es tinta y superficies de marca (menú, pie, paneles) y el dorado es acento. Se agregó el derivado `tinta-suave` `#2F5A43` para texto secundario: **7.88:1 sobre blanco**, **6.70:1 sobre crema**. El sistema vigente está en `DESIGN.md`; las mediciones de abajo siguen siendo válidas para los pares sobre verde.

Fuente: `referencia/BRANDBOOK-ARCHO-INMOBILIARIA.pdf` (páginas "Colorimetría" y "Tipografía").
Implementación: bloque `@theme` en `src/index.css`. Tailwind arranca **sin** su paleta por defecto (`--color-*: initial`), así que solo existen estos colores.

## Color

| Token | Hex | Origen | Rol |
|---|---|---|---|
| `verde-profundo` | `#05381E` | Oficial | Fondo principal |
| `verde-medio` | `#195C3A` | Oficial | Fondo alterno, divisores |
| `dorado-oscuro` | `#926E30` | Oficial | Acento (planos, botones con texto blanco) |
| `dorado-claro` | `#BF9C5A` | Oficial | Acento claro, texto destacado sobre verde profundo, foco |
| `blanco` | `#FFFFFF` | Oficial (uso en aplicaciones) | Texto sobre verde |
| `crema` | `#F3ECDD` | **Derivado, no oficial** (aprobado) | Color por defecto del cuerpo de texto sobre verde |

### Sobre `crema` (derivado)

El brandbook no define un color de texto claro; en todas sus aplicaciones el texto sobre verde es blanco puro. `crema` es el color del cuerpo de texto (descripciones de propiedades, párrafos, pie): el blanco puro sobre un verde tan oscuro (13.2:1) tiende a "vibrar" en lectura larga, y un blanco cálido lo suaviza sin bajar de AAA. Es un tono neutro cálido, alineado con los dorados. No se usa en logo ni piezas de marca.

**Estado:** aprobado por el cliente el 2026-11-04 como derivado para el cuerpo. Sigue sin ser color oficial del brandbook; conviene avisar a la diseñadora.

**Aplicación:** `body` usa `crema` por defecto; `h1`–`h6` y la navegación usan `blanco`. Volver a blanco puro es cambiar una clase en `src/index.css`.

## Contraste WCAG 2.x

Umbrales: texto normal AA 4.5 · AAA 7 · texto grande (≥24px, o ≥18.66px bold) AA 3 · elementos no textuales 3.

| Primer plano | Fondo | Ratio | Veredicto |
|---|---|---|---|
| blanco `#FFFFFF` | verde profundo `#05381E` | **13.20:1** | AAA |
| blanco `#FFFFFF` | verde medio `#195C3A` | **7.97:1** | AAA |
| verde medio `#195C3A` | verde profundo `#05381E` | **1.66:1** | Falla todo. No sirve como texto ni como borde/indicador (exige 3:1). Solo como cambio de plano decorativo |
| dorado oscuro `#926E30` | verde profundo `#05381E` | **2.83:1** | Falla texto (incluso grande) y no textual. Solo decorativo |
| dorado claro `#BF9C5A` | verde profundo `#05381E` | **5.10:1** | AA texto normal; no llega a AAA |
| dorado claro `#BF9C5A` | verde medio `#195C3A` | 3.08:1 | Solo texto grande / no textual |
| dorado oscuro `#926E30` | verde medio `#195C3A` | 1.71:1 | Falla |
| blanco `#FFFFFF` | dorado oscuro `#926E30` | 4.67:1 | AA texto normal (botón dorado con texto blanco: OK) |
| blanco `#FFFFFF` | dorado claro `#BF9C5A` | 2.59:1 | Falla (el banner de la aplicación con URL blanca sobre dorado no pasa) |
| verde profundo `#05381E` | dorado claro `#BF9C5A` | 5.10:1 | AA texto normal (botón dorado claro con texto verde: OK) |
| crema `#F3ECDD` | verde profundo `#05381E` | 11.22:1 | AAA |
| crema `#F3ECDD` | verde medio `#195C3A` | 6.78:1 | AA (casi AAA) |

### Reglas que salen de esto

- Sobre `verde-medio`, el dorado claro solo para texto grande; el texto normal va en blanco o crema.
- `dorado-oscuro` nunca como texto sobre verde. Como fondo de botón, con texto blanco.
- Dos verdes juntos no comunican estado: un borde, separador o tab activo en `verde-medio` sobre `verde-profundo` es invisible para muchas personas. Para indicadores usar `dorado-claro`.
- El anillo de foco es `dorado-claro` (5.10:1 sobre verde profundo).

## Tipografía

| Token | Familia | Pesos cargados | Rol |
|---|---|---|---|
| `font-sans` | Poppins | 400, 700 | Títulos y cuerpo |
| `font-display` | Playfair Display | 400, 700 | Destacados: frase del hero, entradillas, citas, cifras grandes |

Pesos = los que trae el brandbook (Poppins Regular/Bold, Playfair Regular/Bold). Se cargan desde Google Fonts con `display=swap`. Si un componente necesita otro peso o itálica, se agrega a la URL de `index.html` en ese momento.

Desviación del brandbook (Playfair asignada a "textos"): justificada en el brief por legibilidad. Regla: si pasa de dos o tres líneas, va en Poppins.
