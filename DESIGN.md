---
name: FILO
description: Navaja suiza del diseño — caja de herramientas unificada para diseñadores.
colors:
  lima: "#caf14f"
  accent-ink-light: "#53760e"
  accent-ink-dark: "#c5e95c"
  on-accent: "#1a1f15"
  bg-light: "#fafbfc"
  surface-light: "#f4f6f8"
  surface-2-light: "#eceef0"
  ink-light: "#1b2025"
  ink-soft-light: "#4f5359"
  ink-faint-light: "#686c71"
  border-light: "#dcdee1"
  bg-dark: "#111315"
  surface-dark: "#191b1e"
  ink-dark: "#edeff1"
  border-dark: "#2e3134"
  success: "#3f7a2e"
  warning: "#8a6a16"
  error: "#a23227"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "2.6rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
rounded:
  sm: "5px"
  md: "9px"
  lg: "12px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  button-primary:
    backgroundColor: "{colors.lima}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.md}"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.md}"
  nav-item-active:
    backgroundColor: "{colors.surface-light}"
    textColor: "{colors.accent-ink-light}"
    rounded: "{rounded.md}"
---

# Design System: FILO

## 1. Overview

**Creative North Star: "El banco de trabajo neutro"**

FILO es la mesa de un taller, no el escaparate. La interfaz es un plano de trabajo claro, sobrio y silencioso sobre el que el usuario coloca, juzga y manipula sus propios colores, tipografías y artes. El sistema visual existe para desaparecer: cuando un diseñador suelta una paleta sobre FILO, esa paleta debe ser lo único que grita en pantalla. Todo lo demás (controles, etiquetas, contenedores) baja la voz a un neutro casi acromático para no contaminar el juicio cromático del usuario, como una mesa de luz o una pared de galería en gris neutro.

El carácter no viene del ruido sino del craft: un único acento lima/chartreuse usado con avaricia, una tipografía de display con personalidad (Fraunces) reservada para los pocos títulos que importan, valores técnicos en mono (JetBrains Mono) que se sienten como instrumentos de precisión, y microtransiciones de 120–180 ms que confirman cada acción. La densidad sube donde la tarea lo pide y baja donde no.

Este sistema rechaza explícitamente: la **web de utilidades genérica** (anuncios, cards clónicas, gradientes morados), el **SaaS azul corporativo** (azul/violeta por defecto, hero-metric, eyebrows en cada sección, ilustraciones isométricas), la **UI sobrecargada y colorida** que compite con los colores del usuario, y el **dashboard de admin pesado**, recargado y frío.

**Key Characteristics:**
- Neutro casi acromático como lienzo; el color lo pone el usuario.
- Un solo acento (lima/chartreuse), en acciones, selección y estado, nunca decoración.
- Claro por defecto, oscuro como ciudadano de primera, ambos con contraste verificado.
- Tres voces tipográficas: display (titulares), sans neutra (toda la UI), mono (valores técnicos).
- Velocidad percibida: copiar a un clic, command palette, transiciones cortas que comunican estado.

## 2. Colors

Paleta **Restrained**: neutros casi acromáticos + un único acento en ≤10% de la pantalla. Canónico en OKLCH; el HEX del frontmatter es la aproximación sRGB para herramientas Stitch.

### Primary
- **Lima de precisión** (`#caf14f` · `oklch(0.901 0.188 122)`, anclada en el `#c6f24e` de la spec): el único acento. Acciones primarias, selección actual, foco e indicadores de estado activo. Anti-azul-SaaS. Sobre ella, el texto va en **tinta oscura** (`on-accent`, `oklch(0.23 0.02 128)`), nunca blanco.
- **Lima como texto/borde** (`accent-ink`): variante adaptada por tema porque la lima brillante no contrasta como texto sobre claro. Claro `#53760e` (`oklch(0.52 0.13 128)`, 5.1:1); oscuro `#c5e95c` (`oklch(0.88 0.17 122)`, 13.4:1).
- **Lima wash** (`color-mix` lima 16–18% con el fondo): fondo de fila seleccionada y de elemento de nav activo.

### Neutral
- **Lienzo** (claro `#fafbfc` `oklch(0.987 0.002 250)` · oscuro `#111315` `oklch(0.185 0.006 255)`): fondo principal. Off-white casi acromático un pelo frío; **nunca crema/beige**.
- **Superficie** y **superficie-2**: paneles, toolbars, filas, escalonadas por luminosidad.
- **Tinta** (claro `#1b2025`, 15.8:1 · oscuro `#edeff1`, 16.1:1): texto principal, nivel AAA.
- **Tinta suave / tenue**: jerarquía secundaria y placeholders, todas ≥4.5:1 verificado.
- **Borde** (claro `#dcdee1` · oscuro `#2e3134`): hairlines de 1px y divisores.

### Semantic (restrained, theme-aware)
- **Éxito / Aviso / Error / Info**: oscurecidos en claro y elevados en oscuro para que incluso el texto pequeño cumpla 4.5:1. Reforzados siempre con icono o texto, nunca solo color.

### Named Rules
**La Regla del Acento Tacaño.** La lima aparece en ≤10% de cualquier pantalla. Su escasez es lo que la hace legible como "esto es accionable / esto está seleccionado".

**La Regla del Lienzo Mudo.** Ningún neutro de la UI lleva croma apreciable. La interfaz no tiene color propio porque el color es del usuario.

## 3. Typography

**Display Font:** Fraunces (con Georgia, serif de respaldo).
**Body Font:** Inter (con system-ui).
**Mono Font:** JetBrains Mono (con ui-monospace), para todo valor técnico copiable.

**Character:** contraste por eje (serif de display expresiva frente a sans neutra), no dos sans casi iguales. La mono marca lo que es un valor manipulable/copiable, dándole textura de instrumento. Escala **fija en rem** (ratio ~1.2), no fluida.

### Hierarchy
- **Display** (Fraunces, 600, hasta ~2.6rem, lh 1.08, tracking -0.02em): titulares de página, estados vacíos, wordmark.
- **Headline / Title** (Inter, 600, ~1.19–1.44rem): cabeceras de módulo y de panel.
- **Body** (Inter, 400, 0.9375rem, lh 1.6): texto de interfaz; en oscuro sube a peso 360.
- **Label** (Inter, 500, 0.75–0.81rem): etiquetas de campo. Mayúsculas solo en etiquetas ≤4 palabras.
- **Value / Mono** (JetBrains Mono, tabular-nums, ~0.81rem): cifras, HEX, px, dpi, snippets.

### Named Rules
**La Regla del Display que no Toca Controles.** Fraunces jamás aparece en un botón, etiqueta, input o celda de datos. En la UI manda Inter.

## 4. Elevation

Sistema **plano por defecto**. La profundidad se transmite por capas tonales (lienzo → superficie → superficie-2) y bordes de 1px, no por sombras decorativas. La única sombra del sistema (`shadow-pop`, blur ≤ 20px, tinte casi neutro) se reserva para lo que de verdad flota: command palette, drawer móvil y skip-link. En oscuro la profundidad es puramente tonal (sin sombra).

### Named Rules
**La Regla Plano-por-Defecto.** Las superficies están planas en reposo. La elevación aparece solo como respuesta a estado (flotar, abrir, enfocar) o para overlays reales.

## 5. Components

### Buttons
- **Shape:** radio md (9px); nunca sobre-redondeado.
- **Primary:** relleno lima, texto en `on-accent` (tinta oscura), para la acción principal de la vista. Hover: `brightness(0.96)`; active: `translateY(1px)`.
- **Secondary:** superficie + borde de 1px. **Ghost:** solo texto, hover con fondo de superficie. La mayoría de los botones son secundarios o ghost.
- **States:** default, hover, focus-visible (anillo `--ring` con offset), active, disabled, loading. El botón Copiar/Guardar confirma en su sitio (cambia a check + "Copiado/Guardado").

### Inputs / Fields
- **Style:** borde de 1px sobre fondo, radio md; campos de valor en mono. Etiqueta visible siempre asociada (`useId`).
- **Focus:** borde a `accent-ink` + anillo de foco, sin glow difuso.

### Navigation
- Sidebar en neutro, colapsable a riel de iconos en escritorio y drawer con scrim en móvil. Item activo: fondo `accent-wash` + texto `accent-ink` (tinte de fondo, **sin barra lateral**).
- **Command palette (Cmd/Ctrl+K):** overlay por portal, búsqueda difusa, navegación con flechas/Enter/Esc, recientes y badges de estado.

### Signature: el valor copiable
Cualquier valor (HEX, px, token, resultado) es un objetivo de copia a un clic con confirmación inmediata (~150ms). Es el gesto que se repite cientos de veces al día.

## 6. Do's and Don'ts

### Do:
- **Do** mantener el lienzo neutro y casi acromático (Regla del Lienzo Mudo).
- **Do** usar la lima solo en acción primaria, selección y estado, en ≤10% de la pantalla.
- **Do** poner texto/iconos en tinta oscura (`on-accent`) sobre la lima; usar `accent-ink` (oscurecido) cuando la lima sea texto o trazo fino sobre claro.
- **Do** verificar contraste en claro y oscuro; el cuerpo cumple AAA, todo texto ≥4.5:1.
- **Do** dar a cada control sus estados (default, hover, focus-visible, active, disabled, loading) y estados vacíos que enseñan.
- **Do** reservar Fraunces para titulares; Inter gobierna la UI; los valores van en mono.
- **Do** transiciones de 120–180ms que comuniquen estado, con alternativa para `prefers-reduced-motion`.

### Don't:
- **Don't** parecer una **web de utilidades genérica**: ni anuncios, ni cards clónicas en rejilla infinita, ni gradientes morados de relleno.
- **Don't** caer en el **SaaS azul corporativo**: ni azul/violeta por defecto, ni hero-metric, ni eyebrow tracking sobre cada sección, ni ilustraciones isométricas.
- **Don't** **sobrecargar de color**: la UI nunca compite cromáticamente con las paletas del usuario.
- **Don't** construir un **dashboard de admin pesado**, recargado y frío.
- **Don't** poner texto blanco sobre la lima ni usar lima brillante como texto sobre fondo claro.
- **Don't** sobre-redondear (≥24px en cards/inputs) ni combinar borde de 1px con sombra ancha como decoración.
- **Don't** usar fondos crema/beige/parchment; el neutro es acromático o un pelo frío, jamás cálido por defecto.
- **Don't** meter Fraunces en botones, etiquetas, inputs o datos.
