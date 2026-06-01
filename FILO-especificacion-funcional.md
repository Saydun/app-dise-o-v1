# FILO — Navaja Suiza del Diseño
### Especificación funcional completa

> Documento de referencia para desarrollo (pensado para construir con **Claude Code**).
> Versión 1.0 · Herramienta personal para diseño, branding, web, print y social.

---

## 1. Visión y objetivo

**FILO** es una caja de herramientas unificada para diseñadores: reúne en una sola interfaz coherente todas las microherramientas que hoy están dispersas en 15 webs distintas (generadores de paletas, conversores, calculadoras de print, generadores de CSS, etc.).

El valor diferencial no es cada herramienta por separado —existen mil— sino:

1. **Unificación**: todo en un mismo sitio, misma estética, mismo flujo.
2. **Continuidad**: una **biblioteca personal persistente** donde guardar y reutilizar paletas, escalas, snippets y tokens entre proyectos.
3. **Flujo entre herramientas**: lo que generas en una herramienta pasa a otra sin copiar y pegar (una paleta → al verificador de contraste → al exportador de tokens).

---

## 2. Usuario y contexto de uso

- **Perfil**: profesional de diseño/marketing que trabaja a diario con branding, identidad visual, web, paid media, contenido social y **artes finales para imprenta**.
- **Necesidad**: dejar de saltar entre pestañas y centralizar el trabajo técnico recurrente.
- **Uso**: principalmente personal, escritorio y móvil. Debe funcionar bien offline y ser muy rápida.

---

## 3. Principios de producto

| Principio | Implicación de diseño |
|---|---|
| **Velocidad** | Todo a un clic. Copiar al portapapeles en cualquier valor. Atajos de teclado. |
| **Cero fricción** | Sin login obligatorio. Persistencia local primero. |
| **Copiar/Exportar siempre** | Cualquier resultado se exporta en varios formatos (CSS, JSON, Tailwind, etc.). |
| **Accesibilidad de serie** | Contraste, daltonismo y buenas prácticas integradas, no como módulo aparte. |
| **Estética neutra** | Fondo neutro para que los colores del usuario sean los protagonistas. |
| **Modular** | Cada herramienta es independiente; añadir nuevas no rompe nada. |

---

## 4. Arquitectura funcional (módulos)

### 4.1 🎨 Color

| Función | Qué hace | Entradas | Salida / Export |
|---|---|---|---|
| Generador de paletas | Genera paletas aleatorias con bloqueo de colores y regeneración (barra espaciadora) | — | HEX, copiar, guardar |
| Armonías de color | Paletas por regla cromática a partir de un color base | Color base | 5+ colores |
| Reglas soportadas | Complementario, análogo, tríada, tétrada, split-complementario, cuadrado, monocromático | Color + regla | Paleta |
| Extractor desde imagen | Saca la paleta dominante de una foto/referencia (algoritmo k-means o median-cut) | Imagen | Paleta + % de cada color |
| Conversor de color | Conversión en vivo entre espacios | Cualquier formato | HEX, RGB(A), HSL(A), HSB/HSV, CMYK, LAB, LCH, OKLCH, OKLAB |
| Aproximación Pantone | Pantone más cercano (orientativo, avisar que es aproximado) | Color | Código Pantone aprox. |
| Contraste WCAG | Ratio + cumplimiento AA/AAA (texto normal y grande) | 2 colores | Ratio + insignias |
| Contraste APCA | Algoritmo nuevo (WCAG 3) para contraste percibido | 2 colores | Lc value |
| Tints & shades | Escala completa de un color (50–900) como design tokens | Color base | Escala + tokens |
| Mezclador de color | Mezcla dos colores en N pasos | 2 colores + pasos | Gama intermedia |
| Simulador de daltonismo | Protanopía, deuteranopía, tritanopía, acromatopsia | Paleta | Previsualización por tipo |
| Sugerencia colorblind-safe | Propone ajustes para paletas seguras | Paleta | Paleta corregida |
| Generador de gradientes | Lineal, radial y cónico, multi-stop, con ángulo | Stops + tipo | CSS (`background`) |
| Gradiente con ruido/grain | Gradiente con textura para evitar banding | Gradiente | CSS/SVG |
| Mesh gradient | Degradado de malla tipo blob de fondo | Puntos de color | CSS/SVG/PNG |
| Color más cercano con nombre | Devuelve el nombre del color (CSS/named) más próximo | Color | Nombre |
| Recolor de imagen | Previsualiza una imagen con duotono / tinte | Imagen + colores | Previsualización |
| Temperatura de color | Indica cálido/frío y permite ajustar | Color | Color ajustado |
| Exportar paleta | En múltiples formatos | Paleta | CSS vars, SCSS, JSON, Tailwind config, ASE (Adobe), SVG, PNG |

### 4.2 🔠 Tipografía

| Función | Qué hace | Salida / Export |
|---|---|---|
| Escala tipográfica modular | Genera tamaños armónicos a partir de base + razón | rem/px, CSS vars |
| Razones predefinidas | Minor/Major Second, Third, Fourth, Fifth, Golden | — |
| Pares tipográficos | Prueba combinaciones titular + cuerpo en vivo (Google Fonts) | Nombre del par |
| Explorador de Google Fonts | Buscar y previsualizar fuentes, filtrar por categoría | `@import`/`<link>` |
| Playground de fuente variable | Ajustar ejes (peso, opsz, slant…) en vivo | `font-variation-settings` |
| Conversor de unidades | px ↔ rem ↔ em ↔ pt (con base configurable) | Valor convertido |
| Tipografía fluida `clamp()` | Genera `clamp()` responsive entre dos viewports | CSS |
| Calculadora de interlineado | Sugiere line-height óptimo según tamaño | Valor |
| Tracking / letter-spacing | Ajuste de espaciado entre letras con preview | CSS |
| Ancho de medida (CPL) | Caracteres por línea óptimos (45–75) según ancho/tamaño | Recomendación |
| Rejilla base (baseline grid) | Calcula rejilla base coherente con la escala | Valores |
| Generador de capital (drop cap) | Letra capitular CSS | CSS |
| Conversor de mayúsculas | UPPER, lower, Título, Frase, camelCase, snake_case, kebab-case | Texto |
| Contador de texto | Caracteres, palabras, párrafos, tiempo de lectura | Conteo |
| Texto decorativo (Unicode) | Estilos unicode para bios/redes | Texto |
| Selector de glifos | Caracteres especiales, símbolos, flechas, signos | Carácter |
| Lorem ipsum | Relleno en latín o español, por palabras/párrafos/listas | Texto |

### 4.3 📐 Maquetación / CSS / Web

| Función | Qué hace | Salida / Export |
|---|---|---|
| Generador de sombras | `box-shadow` por capas (profundidad realista) | CSS |
| Border-radius & blobs | Esquinas por separado y formas orgánicas | CSS |
| Glassmorphism | Cristal esmerilado (blur + transparencia) | CSS |
| Neumorphism | Efecto relieve suave | CSS |
| Generador de CSS Grid | Filas/columnas/gutters visual | CSS |
| Playground de Flexbox | Ajustar alineaciones en vivo | CSS |
| Escala de espaciado | Sistema 4/8 pt con tokens | CSS vars |
| Patrones de fondo SVG | Puntos, líneas, rejilla, ondas, chevron, etc. | SVG/CSS |
| Textura de ruido/grain | Overlay de grano para profundidad | SVG/PNG/CSS |
| Generador de `clip-path` | Formas recortadas (polígonos, etc.) | CSS |
| Editor de easing (cubic-bezier) | Curvas de animación visuales | `cubic-bezier()` |
| Generador de `@keyframes` | Animaciones CSS comunes (fade, slide, bounce…) | CSS |
| Playground de filtros | blur, brightness, contrast, sepia… | CSS |
| Calculadora de aspect-ratio | Simplifica y calcula proporciones | Ratio + `aspect-ratio` |
| Proporción áurea / regla de tercios | Cálculo y overlay guía | Valores |
| Rejilla de columnas | Ancho de columna = (ancho − gutters − márgenes) / columnas | Valores |
| Referencia de breakpoints | Tabla de breakpoints habituales | — |
| Conversor de unidades web | px ↔ rem ↔ vw ↔ vh ↔ % | Valor |
| Generador de botones/cards | Estilos base configurables | CSS/HTML |
| Spinners / loaders | Animaciones de carga | CSS/HTML |
| Divisores / ondas SVG | Separadores de sección | SVG |
| Cursor personalizado | Genera cursor CSS | CSS |

### 4.4 🖨️ Print / Prepress / Artes finales

> Bloque clave para producción gráfica. Incluye las fórmulas en el Apéndice.

| Función | Qué hace | Salida |
|---|---|---|
| **Calculadora PPI / DPI** | Relación píxeles ↔ tamaño físico a una resolución dada | Cualquiera de las 3 variables |
| **Escalado de artes finales** | Redimensiona arte manteniendo proporción y calcula resolución resultante | Nuevas dimensiones + DPI final |
| **¿Imprime bien?** | Comprueba si una imagen tiene píxeles suficientes para imprimir a tamaño X a 300 dpi | Verde/ámbar/rojo + tamaño máx. recomendado |
| **Megapíxeles ↔ tamaño de impresión** | A partir de MP, indica el tamaño máximo a 150/300 dpi | Tabla |
| Conversor de unidades físicas | mm ↔ cm ↔ pulgadas ↔ pt ↔ pica ↔ px | Valor |
| Calculadora de escala (%) | Ampliar/reducir arte en % y ver tamaño final | Dimensiones |
| **Sangrado y márgenes de seguridad** | Calcula documento total con bleed (3 mm / 0.125") y margen interior | Medidas del documento |
| Referencia de tamaños de papel | A0–A10, B0–B10, US Letter/Legal/Tabloid, sobres, tarjeta de visita, flyers, lonas | Dimensiones mm/px |
| **Resolución para gran formato** | DPI recomendado según distancia de visión (vinilos, lonas, vallas) | DPI recomendado |
| Calculadora de lomo (spine) | Ancho de lomo según nº de páginas y gramaje/papel | mm |
| Imposición / pliego | Cuántas piezas entran por pliego y aprovechamiento | Nº piezas + merma |
| Cobertura de tinta (TAC) | Estima cobertura total de tinta CMYK (límite ~300%) | % TAC + aviso |
| CMYK / Pantone para print | Conversión orientativa RGB↔CMYK↔Pantone | Valores |
| Notas de perfil de color | Recordatorios RGB vs CMYK, perfil ICC, PDF/X | Guía |
| Plantilla de dieline / troquel | Genera línea de corte y plegado básica | SVG |

### 4.5 🖼️ Imagen

| Función | Qué hace | Salida |
|---|---|---|
| Redimensionar imagen | Cambia dimensiones (con/sin proporción) en cliente | Imagen |
| Convertir formato | PNG ↔ JPG ↔ WebP ↔ AVIF | Imagen |
| Comprimir / optimizar | Reduce peso con control de calidad | Imagen |
| Recortar a proporción | Crop a ratios y tamaños de redes | Imagen |
| Recorte circular | Vista de avatar/foto de perfil | Imagen |
| Favicon generator | Genera todos los tamaños + `manifest`/`<link>` | ICO/PNG set |
| Base64 de imagen | Codifica/decodifica imágenes | Cadena Base64 |
| Visor/limpiador EXIF | Ver y eliminar metadatos | Imagen limpia |
| Duotono / overlay de color | Aplica tinte de marca a fotos | Imagen |
| Blur / pixelado | Censura o efecto | Imagen |
| Placeholder de imagen | Genera placeholders con dimensiones | Imagen/URL |

### 4.6 📱 Social & Marketing

| Función | Qué hace | Salida |
|---|---|---|
| Dimensiones de redes | Medidas actualizadas (IG, FB, X, LinkedIn, YouTube, TikTok, Pinterest) | Dimensiones px |
| Zonas seguras | Guías de safe zone para Stories/Reels | Overlay |
| Divisor de carrusel | Parte una imagen panorámica en slides para IG | Set de imágenes |
| Límites por plataforma | Caracteres de caption, bio, hashtags por red | Tabla + contador |
| Constructor de UTM | Genera URLs de campaña con parámetros UTM | URL |
| **Generador de QR** | QR personalizable (color, logo, márgenes) | PNG/SVG |
| Previsualización Open Graph | Cómo se ve un enlace al compartir | Preview |
| Referencia de tamaños de anuncios | Google Display, Meta Ads | Tabla |
| Selector de emojis | Buscador de emojis | Emoji |

### 4.7 🪪 Marca & Assets

| Función | Qué hace | Salida |
|---|---|---|
| Brand kit / guía rápida | Reúne logo, colores, fuentes y espaciados de un cliente en un sitio | Ficha de marca |
| Espacio de respeto del logo | Calcula clear space y tamaño mínimo | Guía |
| Moodboard | Tablero visual con imágenes/colores | Tablero |
| Nombrador de colores de marca | Asigna nombres semánticos a la paleta (primary, accent…) | Tokens nombrados |
| Exportar tokens de marca | Diseño → código | JSON, Tailwind, Figma tokens, CSS |
| Biblioteca de assets | Guarda enlaces/archivos por cliente | Listado |

### 4.8 🛠️ Utilidades & Dev

| Función | Qué hace | Salida |
|---|---|---|
| Conversor de unidades universal | Longitud, resolución, etc. | Valor |
| Formateador JSON | Formatea/minifica/valida | JSON |
| Optimizador SVG (SVGO) | Limpia y reduce SVG | SVG |
| SVG → componente React/JSX | Convierte SVG en componente | Código |
| CSS → clases Tailwind | Sugiere utilidades equivalentes | Clases |
| Vista previa Markdown | Render en vivo | HTML |
| Base64 de texto | Codifica/decodifica | Cadena |
| Cuentagotas de pantalla | Capturar color de cualquier punto (EyeDropper API) | Color |
| Regla de píxeles | Medir distancias en pantalla | px |
| Generador de datos | Nombres, textos, datos de prueba | Datos |
| Cronómetro / Pomodoro | Para sprints de diseño | — |

### 4.9 🤖 IA integrada (opcional pero potente)

> Aprovechable porque la app puede llamar al modelo (Claude) desde el propio cliente.

| Función | Qué hace |
|---|---|
| Paleta desde una idea | "paleta otoñal y elegante" → genera y nombra colores |
| Sugerir pares tipográficos | A partir de un brief de marca propone combinaciones |
| Generar copy contextual | Titulares, claims o relleno con tono concreto |
| Nombres / claims de marca | Lluvia de ideas de naming y taglines |
| Texto alternativo (alt) | Genera `alt` accesible de una imagen |
| Auditoría de accesibilidad | Revisa una paleta/combinación y sugiere mejoras |
| Crítica de diseño | Feedback sobre una composición subida |

---

## 5. Funciones transversales (el "pegamento")

Esto es lo que convierte un conjunto de herramientas en **una app**:

- **Biblioteca personal persistente**: guardar cualquier resultado (paletas, escalas, snippets, tokens, cálculos de print) y reutilizarlo. Persistencia local (IndexedDB/localStorage) y opción de sync en la nube.
- **Proyectos / espacios por cliente**: agrupar assets por marca o campaña.
- **Búsqueda y etiquetas** en la biblioteca.
- **Historial / recientes**.
- **Command palette (Cmd/Ctrl + K)** para saltar a cualquier herramienta.
- **Atajos de teclado** globales.
- **Copiar al portapapeles** en absolutamente cualquier valor.
- **Flujo entre herramientas**: "enviar a…" (paleta → contraste → gradiente → exportar).
- **Exportar/Importar todo** (backup JSON de la biblioteca).
- **Tema claro/oscuro**.
- **Ajustes globales**: DPI por defecto, base rem, unidades preferidas (mm/cm/in), idioma.
- **PWA**: instalable y offline.

---

## 6. Modelo de datos (orientativo)

```jsonc
// Item de biblioteca
{
  "id": "uuid",
  "type": "palette | gradient | shadow | typeScale | token | printCalc | snippet",
  "name": "Marca X - primaria",
  "projectId": "uuid | null",
  "tags": ["cliente-x", "verano"],
  "data": { /* específico del tipo */ },
  "createdAt": 0,
  "updatedAt": 0
}

// Proyecto
{
  "id": "uuid",
  "name": "Cliente X",
  "color": "#c6f24e",
  "createdAt": 0
}

// Ajustes
{
  "theme": "dark",
  "defaultDpi": 300,
  "remBase": 16,
  "units": "mm",
  "lang": "es"
}
```

---

## 7. Formatos de exportación (objetivo)

| Tipo | Formatos |
|---|---|
| Color/Paleta | CSS variables, SCSS, JSON, Tailwind config, ASE (Adobe), SVG, PNG, Figma tokens |
| Tipografía | CSS vars (rem), JSON, `clamp()` |
| CSS (sombra, gradiente, etc.) | Snippet CSS copiable |
| Imagen | PNG, JPG, WebP, AVIF, SVG |
| Print | PDF de guías, SVG de dieline, ficha de medidas |
| Biblioteca completa | JSON (backup/restore) |

---

## 8. Roadmap por fases

### Fase 1 — MVP (núcleo de valor)
- Color: paletas, armonías, extractor de imagen, conversor, contraste WCAG, tints/shades, gradientes.
- Tipografía: escala modular, conversor px/rem.
- CSS: sombras, border-radius, espaciado.
- Print: **calculadora PPI/DPI + escalado de artes finales + ¿imprime bien?** + conversor de unidades físicas.
- Transversal: biblioteca persistente + copiar al portapapeles + tema oscuro.

### Fase 2 — Profundidad
- Daltonismo, mesh gradient, glassmorphism/neumorphism, patrones SVG, easing/keyframes.
- Tipografía: pares de fuentes, `clamp()` fluido, explorador Google Fonts.
- Print: sangrado/márgenes, tamaños de papel, gran formato, lomo, TAC.
- Imagen: redimensionar, convertir, comprimir, favicon, duotono.
- Social: dimensiones, QR, divisor de carrusel, UTM.
- Transversal: proyectos por cliente, búsqueda, command palette, exportar/importar.

### Fase 3 — Pro / diferenciación
- Marca: brand kit, moodboard, tokens de marca.
- IA integrada (paletas desde prompt, pares tipográficos, alt text, auditoría).
- Dev: SVGO, SVG→JSX, JSON, CSS→Tailwind.
- Sync en la nube, PWA offline, atajos avanzados, flujo "enviar a…".

---

## 9. Stack técnico recomendado (sugerencia para Claude Code)

- **Framework**: React + Vite, o Next.js si se quiere routing/SSR.
- **Estilos**: Tailwind CSS (+ CSS variables para tokens de tema).
- **Estado**: Zustand o Context para estado global ligero.
- **Persistencia**: IndexedDB vía `idb` o Dexie (más robusto que localStorage para la biblioteca); localStorage para ajustes.
- **Color**: librería `culori` (espacios de color, OKLCH, conversiones) y `chroma-js`.
- **Imagen**: Canvas API nativo; para extracción de paleta, algoritmo median-cut o k-means.
- **QR**: `qrcode` o `qr-code-styling`.
- **Iconos**: `lucide-react`.
- **PWA**: `vite-plugin-pwa`.
- **IA (opcional)**: llamada al endpoint de mensajes de la API de Anthropic desde el cliente.
- **Estructura**: cada herramienta como módulo/carpeta independiente con su componente, lógica y tests, registradas en un índice central para el menú y el command palette.

---

## 10. Apéndice — Fórmulas

### Print / resolución
```
Tamaño impreso (pulgadas) = píxeles ÷ PPI
Tamaño impreso (cm)       = (píxeles ÷ PPI) × 2.54
Píxeles necesarios        = tamaño_pulgadas × PPI
                          = (tamaño_cm ÷ 2.54) × PPI
PPI resultante            = píxeles ÷ tamaño_pulgadas
Megapíxeles               = (ancho_px × alto_px) ÷ 1.000.000
Escalado (%)              = dimensión_original × (porcentaje ÷ 100)
```

### Conversión de unidades
```
1 pulgada = 25.4 mm = 2.54 cm = 72 pt = 6 picas
1 pica    = 12 pt
px ↔ mm depende del PPI:  mm = (px ÷ PPI) × 25.4
```

### Gran formato (resolución según distancia de visión)
```
PPI recomendado ≈ 3438 ÷ distancia_de_visión_en_pulgadas
(basado en agudeza visual de 1 minuto de arco)

Guía práctica:
  ≤ 0.5 m (mano/cerca):      150–300 dpi
  1–2 m  (póster, expositor): 100–150 dpi
  3–5 m  (lona, escaparate):  50–72 dpi
  > 10 m (valla):             10–20 dpi
```

### Sangrado y seguridad
```
Documento total = arte + (2 × sangrado)
Sangrado típico  = 3 mm por lado (≈ 0.125 in)
Margen de seguridad interior = 3–5 mm desde el corte
```

### Lomo (encuadernación)
```
Ancho de lomo (mm) ≈ (nº de páginas ÷ 2) × espesor_de_hoja_mm
(espesor según gramaje/tipo de papel; p. ej. offset 90 g ≈ 0.11 mm/hoja —
 confirmar siempre la ficha del papel de la imprenta)
```

### Cobertura de tinta (TAC)
```
TAC (%) = C + M + Y + K   (sumar los 4 canales en %)
Límite habitual en offset: ≤ 300% (avisar si se supera)
```

### Tipografía
```
rem            = px ÷ base_rem        (base por defecto = 16)
Escala modular = base × razón^n       (n = paso, + o -)
Razones: 1.067 / 1.125 / 1.2 / 1.25 / 1.333 / 1.5 / 1.618

clamp() fluido:
  pendiente   = (tamaño_max − tamaño_min) ÷ (viewport_max − viewport_min)
  intersección = tamaño_min − pendiente × viewport_min
  preferido   = intersección(rem) + (pendiente × 100)vw
  resultado   = clamp(tamaño_min, preferido, tamaño_max)

Medida óptima de línea: 45–75 caracteres (ideal ≈ 66)
Interlineado cuerpo: 1.4–1.6 × tamaño
```

### Layout
```
Ancho de columna = (ancho_contenedor − (gutter × (columnas − 1)) − 2×margen) ÷ columnas
Aspect ratio     = ancho ÷ alto  (simplificar con MCD)
Proporción áurea = 1 : 1.618
```

### Color (contraste WCAG)
```
Luminancia relativa L:
  para cada canal c (sRGB 0–1):
    c ≤ 0.03928 → c ÷ 12.92
    c > 0.03928 → ((c + 0.055) ÷ 1.055)^2.4
  L = 0.2126·R + 0.7152·G + 0.0722·B

Ratio de contraste = (L_claro + 0.05) ÷ (L_oscuro + 0.05)

Cumplimiento:
  AA  texto normal ≥ 4.5 : 1   |  texto grande ≥ 3 : 1
  AAA texto normal ≥ 7 : 1     |  texto grande ≥ 4.5 : 1
```

---

*Fin de la especificación. Añade, recorta o reordena módulos según prioridad antes de pasárselo a Claude Code.*
