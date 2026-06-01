import {
  Palette,
  Type,
  LayoutGrid,
  Printer,
  Image,
  Share2,
  BadgeCheck,
  Wrench,
  Sparkles,
} from 'lucide-react'

/*
  The central tool registry. Menu, routing, and the command palette all read
  from this single source, so adding a tool never means touching the shell
  (the "Modular" product principle). Each tool carries the roadmap phase from
  the spec so the UI can label what's shipping when.

  phase: 1 = MVP, 2 = Profundidad, 3 = Pro. `ready` flips true as tools land.
*/

export const PHASE_LABEL = {
  1: 'MVP',
  2: 'Fase 2',
  3: 'Fase 3',
}

export const MODULES = [
  {
    id: 'color',
    name: 'Color',
    icon: Palette,
    tagline: 'Paletas, conversiones, contraste y gradientes.',
    tools: [
      { id: 'paletas', name: 'Generador de paletas', desc: 'Paletas aleatorias con bloqueo y regeneración.', phase: 1 },
      { id: 'armonias', name: 'Armonías de color', desc: 'Paletas por regla cromática desde un color base.', phase: 1 },
      { id: 'extractor', name: 'Extractor desde imagen', desc: 'Paleta dominante de una foto (k-means / median-cut).', phase: 1 },
      { id: 'conversor', name: 'Conversor de color', desc: 'HEX, RGB, HSL, CMYK, LAB, LCH, OKLCH en vivo.', phase: 1 },
      { id: 'contraste-wcag', name: 'Contraste WCAG', desc: 'Ratio y cumplimiento AA/AAA entre dos colores.', phase: 1 },
      { id: 'tints-shades', name: 'Tints & shades', desc: 'Escala 50–900 de un color como design tokens.', phase: 1 },
      { id: 'gradientes', name: 'Generador de gradientes', desc: 'Lineal, radial y cónico, multi-stop, con ángulo.', phase: 1 },
      { id: 'contraste-apca', name: 'Contraste APCA', desc: 'Contraste percibido (WCAG 3), valor Lc.', phase: 2 },
      { id: 'mezclador', name: 'Mezclador de color', desc: 'Mezcla dos colores en N pasos.', phase: 2 },
      { id: 'daltonismo', name: 'Simulador de daltonismo', desc: 'Protan, deuteran, tritan y acromatopsia.', phase: 2 },
      { id: 'colorblind-safe', name: 'Sugerencia colorblind-safe', desc: 'Ajusta paletas para que sean seguras.', phase: 2 },
      { id: 'gradiente-grain', name: 'Gradiente con grano', desc: 'Degradado con textura para evitar banding.', phase: 2 },
      { id: 'mesh', name: 'Mesh gradient', desc: 'Degradado de malla tipo blob de fondo.', phase: 2 },
      { id: 'pantone', name: 'Aproximación Pantone', desc: 'Pantone más cercano (orientativo).', phase: 2 },
      { id: 'nombre-color', name: 'Color con nombre', desc: 'Nombre CSS/named más próximo a un color.', phase: 2 },
      { id: 'temperatura', name: 'Temperatura de color', desc: 'Cálido/frío y ajuste.', phase: 2 },
      { id: 'recolor', name: 'Recolor de imagen', desc: 'Duotono o tinte de marca sobre una foto.', phase: 2 },
      { id: 'exportar-paleta', name: 'Exportar paleta', desc: 'CSS, SCSS, JSON, Tailwind, ASE, SVG, PNG.', phase: 2 },
    ],
  },
  {
    id: 'type',
    name: 'Tipografía',
    icon: Type,
    tagline: 'Escalas, pares, fluido y unidades.',
    tools: [
      { id: 'escala', name: 'Escala tipográfica modular', desc: 'Tamaños armónicos desde base + razón.', phase: 1 },
      { id: 'conversor-unidades', name: 'Conversor px ↔ rem', desc: 'px, rem, em, pt con base configurable.', phase: 1 },
      { id: 'pares', name: 'Pares tipográficos', desc: 'Combina titular + cuerpo en vivo (Google Fonts).', phase: 2 },
      { id: 'google-fonts', name: 'Explorador de Google Fonts', desc: 'Buscar, previsualizar y filtrar fuentes.', phase: 2 },
      { id: 'clamp', name: 'Tipografía fluida clamp()', desc: 'clamp() responsive entre dos viewports.', phase: 2 },
      { id: 'variable', name: 'Playground de fuente variable', desc: 'Ajusta ejes (peso, opsz, slant) en vivo.', phase: 2 },
      { id: 'interlineado', name: 'Calculadora de interlineado', desc: 'line-height óptimo según tamaño.', phase: 2 },
      { id: 'tracking', name: 'Tracking / letter-spacing', desc: 'Espaciado entre letras con preview.', phase: 2 },
      { id: 'cpl', name: 'Ancho de medida (CPL)', desc: 'Caracteres por línea óptimos (45–75).', phase: 2 },
      { id: 'baseline', name: 'Rejilla base', desc: 'Baseline grid coherente con la escala.', phase: 2 },
      { id: 'drop-cap', name: 'Letra capital', desc: 'Drop cap en CSS.', phase: 3 },
      { id: 'mayusculas', name: 'Conversor de mayúsculas', desc: 'UPPER, lower, Título, camelCase, kebab-case.', phase: 2 },
      { id: 'contador', name: 'Contador de texto', desc: 'Caracteres, palabras, párrafos, tiempo de lectura.', phase: 2 },
      { id: 'unicode', name: 'Texto decorativo (Unicode)', desc: 'Estilos unicode para bios y redes.', phase: 3 },
      { id: 'glifos', name: 'Selector de glifos', desc: 'Símbolos, flechas y signos especiales.', phase: 3 },
      { id: 'lorem', name: 'Lorem ipsum', desc: 'Relleno en latín o español.', phase: 2 },
    ],
  },
  {
    id: 'layout',
    name: 'Maquetación / CSS',
    icon: LayoutGrid,
    tagline: 'Sombras, grid, espaciado, animación.',
    tools: [
      { id: 'sombras', name: 'Generador de sombras', desc: 'box-shadow por capas con profundidad realista.', phase: 1 },
      { id: 'radius', name: 'Border-radius & blobs', desc: 'Esquinas por separado y formas orgánicas.', phase: 1 },
      { id: 'espaciado', name: 'Escala de espaciado', desc: 'Sistema 4/8 pt con tokens.', phase: 1 },
      { id: 'grid', name: 'Generador de CSS Grid', desc: 'Filas, columnas y gutters visual.', phase: 2 },
      { id: 'flexbox', name: 'Playground de Flexbox', desc: 'Ajusta alineaciones en vivo.', phase: 2 },
      { id: 'glass', name: 'Glassmorphism', desc: 'Cristal esmerilado (blur + transparencia).', phase: 2 },
      { id: 'neumorphism', name: 'Neumorphism', desc: 'Efecto de relieve suave.', phase: 2 },
      { id: 'patrones', name: 'Patrones de fondo SVG', desc: 'Puntos, líneas, rejilla, ondas, chevron.', phase: 2 },
      { id: 'ruido', name: 'Textura de ruido/grain', desc: 'Overlay de grano para profundidad.', phase: 2 },
      { id: 'clip-path', name: 'Generador de clip-path', desc: 'Formas recortadas (polígonos).', phase: 2 },
      { id: 'easing', name: 'Editor de easing', desc: 'Curvas cubic-bezier visuales.', phase: 2 },
      { id: 'keyframes', name: 'Generador de @keyframes', desc: 'Animaciones comunes (fade, slide, bounce).', phase: 2 },
      { id: 'filtros', name: 'Playground de filtros', desc: 'blur, brightness, contrast, sepia.', phase: 2 },
      { id: 'aspect-ratio', name: 'Calculadora aspect-ratio', desc: 'Simplifica y calcula proporciones.', phase: 2 },
      { id: 'aurea', name: 'Áurea / regla de tercios', desc: 'Cálculo y overlay guía.', phase: 3 },
      { id: 'columnas', name: 'Rejilla de columnas', desc: 'Ancho de columna por gutters y márgenes.', phase: 2 },
      { id: 'breakpoints', name: 'Referencia de breakpoints', desc: 'Tabla de breakpoints habituales.', phase: 2 },
      { id: 'unidades-web', name: 'Conversor de unidades web', desc: 'px, rem, vw, vh, %.', phase: 2 },
      { id: 'botones', name: 'Generador de botones/cards', desc: 'Estilos base configurables.', phase: 3 },
      { id: 'spinners', name: 'Spinners / loaders', desc: 'Animaciones de carga.', phase: 3 },
      { id: 'divisores', name: 'Divisores / ondas SVG', desc: 'Separadores de sección.', phase: 3 },
      { id: 'cursor', name: 'Cursor personalizado', desc: 'Genera cursor CSS.', phase: 3 },
    ],
  },
  {
    id: 'print',
    name: 'Print / Prepress',
    icon: Printer,
    tagline: 'Resolución, sangrado, papel y tinta.',
    tools: [
      { id: 'ppi-dpi', name: 'Calculadora PPI / DPI', desc: 'Píxeles ↔ tamaño físico a una resolución.', phase: 1 },
      { id: 'escalado', name: 'Escalado de artes finales', desc: 'Redimensiona y calcula resolución resultante.', phase: 1 },
      { id: 'imprime-bien', name: '¿Imprime bien?', desc: 'Comprueba píxeles suficientes para 300 dpi.', phase: 1 },
      { id: 'unidades-fisicas', name: 'Conversor de unidades físicas', desc: 'mm, cm, pulgadas, pt, pica, px.', phase: 1 },
      { id: 'megapixeles', name: 'Megapíxeles ↔ tamaño', desc: 'Tamaño máximo de impresión a 150/300 dpi.', phase: 2 },
      { id: 'escala-porcentaje', name: 'Calculadora de escala (%)', desc: 'Ampliar/reducir arte y ver tamaño final.', phase: 2 },
      { id: 'sangrado', name: 'Sangrado y márgenes', desc: 'Documento total con bleed y seguridad.', phase: 2 },
      { id: 'papel', name: 'Tamaños de papel', desc: 'A, B, US, sobres, tarjetas, flyers, lonas.', phase: 2 },
      { id: 'gran-formato', name: 'Resolución gran formato', desc: 'DPI según distancia de visión.', phase: 2 },
      { id: 'lomo', name: 'Calculadora de lomo', desc: 'Ancho de lomo por páginas y gramaje.', phase: 2 },
      { id: 'imposicion', name: 'Imposición / pliego', desc: 'Piezas por pliego y aprovechamiento.', phase: 3 },
      { id: 'tac', name: 'Cobertura de tinta (TAC)', desc: 'Cobertura CMYK total con aviso de límite.', phase: 2 },
      { id: 'cmyk-pantone', name: 'CMYK / Pantone print', desc: 'Conversión orientativa RGB↔CMYK↔Pantone.', phase: 2 },
      { id: 'perfil', name: 'Notas de perfil de color', desc: 'RGB vs CMYK, ICC, PDF/X.', phase: 3 },
      { id: 'dieline', name: 'Plantilla de dieline', desc: 'Línea de corte y plegado básica (SVG).', phase: 3 },
    ],
  },
  {
    id: 'image',
    name: 'Imagen',
    icon: Image,
    tagline: 'Redimensionar, convertir, optimizar.',
    tools: [
      { id: 'redimensionar', name: 'Redimensionar imagen', desc: 'Cambia dimensiones en cliente.', phase: 2 },
      { id: 'convertir', name: 'Convertir formato', desc: 'PNG, JPG, WebP, AVIF.', phase: 2 },
      { id: 'comprimir', name: 'Comprimir / optimizar', desc: 'Reduce peso con control de calidad.', phase: 2 },
      { id: 'recortar', name: 'Recortar a proporción', desc: 'Crop a ratios y tamaños de redes.', phase: 2 },
      { id: 'circular', name: 'Recorte circular', desc: 'Vista de avatar / foto de perfil.', phase: 3 },
      { id: 'favicon', name: 'Favicon generator', desc: 'Todos los tamaños + manifest y link.', phase: 2 },
      { id: 'base64-img', name: 'Base64 de imagen', desc: 'Codifica/decodifica imágenes.', phase: 3 },
      { id: 'exif', name: 'Visor/limpiador EXIF', desc: 'Ver y eliminar metadatos.', phase: 3 },
      { id: 'duotono', name: 'Duotono / overlay', desc: 'Tinte de marca sobre fotos.', phase: 2 },
      { id: 'blur', name: 'Blur / pixelado', desc: 'Censura o efecto.', phase: 3 },
      { id: 'placeholder', name: 'Placeholder de imagen', desc: 'Genera placeholders con dimensiones.', phase: 3 },
    ],
  },
  {
    id: 'social',
    name: 'Social & Marketing',
    icon: Share2,
    tagline: 'Dimensiones, QR, UTM, carruseles.',
    tools: [
      { id: 'dimensiones', name: 'Dimensiones de redes', desc: 'Medidas actuales por plataforma.', phase: 2 },
      { id: 'zonas-seguras', name: 'Zonas seguras', desc: 'Safe zones para Stories y Reels.', phase: 2 },
      { id: 'carrusel', name: 'Divisor de carrusel', desc: 'Parte una panorámica en slides de IG.', phase: 2 },
      { id: 'limites', name: 'Límites por plataforma', desc: 'Caracteres de caption, bio, hashtags.', phase: 2 },
      { id: 'utm', name: 'Constructor de UTM', desc: 'URLs de campaña con parámetros UTM.', phase: 2 },
      { id: 'qr', name: 'Generador de QR', desc: 'QR con color, logo y márgenes.', phase: 2 },
      { id: 'open-graph', name: 'Previsualización Open Graph', desc: 'Cómo se ve un enlace al compartir.', phase: 3 },
      { id: 'anuncios', name: 'Tamaños de anuncios', desc: 'Google Display y Meta Ads.', phase: 3 },
      { id: 'emojis', name: 'Selector de emojis', desc: 'Buscador de emojis.', phase: 3 },
    ],
  },
  {
    id: 'brand',
    name: 'Marca & Assets',
    icon: BadgeCheck,
    tagline: 'Brand kit, tokens, moodboard.',
    tools: [
      { id: 'brand-kit', name: 'Brand kit', desc: 'Logo, colores, fuentes y espaciados de un cliente.', phase: 3 },
      { id: 'clear-space', name: 'Espacio de respeto del logo', desc: 'Clear space y tamaño mínimo.', phase: 3 },
      { id: 'moodboard', name: 'Moodboard', desc: 'Tablero visual con imágenes y colores.', phase: 3 },
      { id: 'nombrador', name: 'Nombrador de colores', desc: 'Nombres semánticos para la paleta.', phase: 3 },
      { id: 'tokens', name: 'Exportar tokens de marca', desc: 'JSON, Tailwind, Figma tokens, CSS.', phase: 3 },
      { id: 'assets', name: 'Biblioteca de assets', desc: 'Enlaces y archivos por cliente.', phase: 3 },
    ],
  },
  {
    id: 'utils',
    name: 'Utilidades & Dev',
    icon: Wrench,
    tagline: 'Conversores, JSON, SVG, cuentagotas.',
    tools: [
      { id: 'conversor-universal', name: 'Conversor universal', desc: 'Longitud, resolución y más.', phase: 2 },
      { id: 'json', name: 'Formateador JSON', desc: 'Formatea, minifica y valida.', phase: 3 },
      { id: 'svgo', name: 'Optimizador SVG', desc: 'Limpia y reduce SVG.', phase: 3 },
      { id: 'svg-jsx', name: 'SVG → componente JSX', desc: 'Convierte SVG en componente React.', phase: 3 },
      { id: 'css-tailwind', name: 'CSS → Tailwind', desc: 'Sugiere utilidades equivalentes.', phase: 3 },
      { id: 'markdown', name: 'Vista previa Markdown', desc: 'Render en vivo.', phase: 3 },
      { id: 'base64-texto', name: 'Base64 de texto', desc: 'Codifica y decodifica.', phase: 3 },
      { id: 'cuentagotas', name: 'Cuentagotas de pantalla', desc: 'Captura color con EyeDropper API.', phase: 2 },
      { id: 'regla', name: 'Regla de píxeles', desc: 'Mide distancias en pantalla.', phase: 3 },
      { id: 'datos', name: 'Generador de datos', desc: 'Nombres, textos y datos de prueba.', phase: 3 },
      { id: 'pomodoro', name: 'Cronómetro / Pomodoro', desc: 'Para sprints de diseño.', phase: 3 },
    ],
  },
  {
    id: 'ai',
    name: 'IA integrada',
    icon: Sparkles,
    tagline: 'Paletas, copy y auditoría con Claude.',
    tools: [
      { id: 'paleta-idea', name: 'Paleta desde una idea', desc: '"Otoñal y elegante" → paleta nombrada.', phase: 3 },
      { id: 'pares-ia', name: 'Sugerir pares tipográficos', desc: 'Combinaciones desde un brief de marca.', phase: 3 },
      { id: 'copy', name: 'Generar copy contextual', desc: 'Titulares, claims o relleno con tono.', phase: 3 },
      { id: 'naming', name: 'Nombres / claims de marca', desc: 'Lluvia de ideas de naming y taglines.', phase: 3 },
      { id: 'alt-text', name: 'Texto alternativo (alt)', desc: 'Genera alt accesible de una imagen.', phase: 3 },
      { id: 'auditoria', name: 'Auditoría de accesibilidad', desc: 'Revisa una paleta y sugiere mejoras.', phase: 3 },
      { id: 'critica', name: 'Crítica de diseño', desc: 'Feedback sobre una composición.', phase: 3 },
    ],
  },
]

// Flat index of every tool, decorated with its module, for search and routing.
export const ALL_TOOLS = MODULES.flatMap((m) =>
  m.tools.map((t) => ({
    ...t,
    moduleId: m.id,
    moduleName: m.name,
    icon: m.icon,
    path: `/m/${m.id}/${t.id}`,
  }))
)

export function getModule(moduleId) {
  return MODULES.find((m) => m.id === moduleId) || null
}

export function getTool(moduleId, toolId) {
  const m = getModule(moduleId)
  if (!m) return null
  const t = m.tools.find((x) => x.id === toolId)
  return t ? { ...t, moduleId: m.id, moduleName: m.name, icon: m.icon, path: `/m/${m.id}/${t.id}` } : null
}

export const TOOL_COUNT = ALL_TOOLS.length
