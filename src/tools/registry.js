import { lazy } from 'react'

// Maps "moduleId/toolId" to its implemented component, lazily. Each tool is its
// own chunk, so the initial bundle stays small and tools load on demand (and
// cache individually for offline). A tool not listed renders the placeholder.
const L = (loader) => lazy(loader)

export const TOOL_COMPONENTS = {
  // Color
  'color/conversor': L(() => import('./color/ColorConverter.jsx')),
  'color/contraste-wcag': L(() => import('./color/ContrastChecker.jsx')),
  'color/tints-shades': L(() => import('./color/TintsShades.jsx')),
  'color/paletas': L(() => import('./color/PaletteGenerator.jsx')),
  'color/armonias': L(() => import('./color/Harmonies.jsx')),
  'color/gradientes': L(() => import('./color/GradientGenerator.jsx')),
  'color/extractor': L(() => import('./color/ImageExtractor.jsx')),
  'color/contraste-apca': L(() => import('./color/ApcaContrast.jsx')),
  'color/mezclador': L(() => import('./color/ColorMixer.jsx')),
  'color/daltonismo': L(() => import('./color/ColorBlindness.jsx')),
  'color/nombre-color': L(() => import('./color/ColorName.jsx')),
  'color/temperatura': L(() => import('./color/Temperature.jsx')),
  'color/mesh': L(() => import('./color/MeshGradient.jsx')),
  'color/exportar-paleta': L(() => import('./color/ExportPalette.jsx')),
  'color/gradiente-grain': L(() => import('./color/GradientGrain.jsx')),
  'color/colorblind-safe': L(() => import('./color/ColorblindSafe.jsx')),
  // Typography
  'type/escala': L(() => import('./type/ModularScale.jsx')),
  'type/conversor-unidades': L(() => import('./type/UnitConverter.jsx')),
  'type/clamp': L(() => import('./type/ClampFluid.jsx')),
  'type/interlineado': L(() => import('./type/LineHeight.jsx')),
  'type/cpl': L(() => import('./type/MeasureCPL.jsx')),
  'type/mayusculas': L(() => import('./type/CaseConverter.jsx')),
  'type/contador': L(() => import('./type/TextCounter.jsx')),
  'type/lorem': L(() => import('./type/LoremIpsum.jsx')),
  'type/glifos': L(() => import('./type/Glyphs.jsx')),
  'type/pares': L(() => import('./type/FontPairing.jsx')),
  'type/google-fonts': L(() => import('./type/FontExplorer.jsx')),
  'type/variable': L(() => import('./type/VariableFont.jsx')),
  'type/tracking': L(() => import('./type/Tracking.jsx')),
  'type/baseline': L(() => import('./type/Baseline.jsx')),
  'type/drop-cap': L(() => import('./type/DropCap.jsx')),
  'type/unicode': L(() => import('./type/UnicodeText.jsx')),
  // CSS / Layout
  'layout/sombras': L(() => import('./css/ShadowGenerator.jsx')),
  'layout/radius': L(() => import('./css/BorderRadius.jsx')),
  'layout/espaciado': L(() => import('./css/SpacingScale.jsx')),
  'layout/glass': L(() => import('./css/Glassmorphism.jsx')),
  'layout/easing': L(() => import('./css/Easing.jsx')),
  'layout/aspect-ratio': L(() => import('./css/AspectRatio.jsx')),
  'layout/keyframes': L(() => import('./css/Keyframes.jsx')),
  'layout/unidades-web': L(() => import('./css/WebUnits.jsx')),
  'layout/breakpoints': L(() => import('./css/Breakpoints.jsx')),
  'layout/patrones': L(() => import('./css/SvgPatterns.jsx')),
  'layout/neumorphism': L(() => import('./css/Neumorphism.jsx')),
  'layout/clip-path': L(() => import('./css/ClipPath.jsx')),
  'layout/filtros': L(() => import('./css/CssFilters.jsx')),
  'layout/grid': L(() => import('./css/CssGrid.jsx')),
  'layout/flexbox': L(() => import('./css/FlexboxPlayground.jsx')),
  'layout/columnas': L(() => import('./css/Columns.jsx')),
  'layout/aurea': L(() => import('./css/GoldenRatio.jsx')),
  'layout/divisores': L(() => import('./css/Dividers.jsx')),
  'layout/spinners': L(() => import('./css/Spinners.jsx')),
  'layout/cursor': L(() => import('./css/CustomCursor.jsx')),
  'layout/botones': L(() => import('./css/ButtonGenerator.jsx')),
  // Print
  'print/ppi-dpi': L(() => import('./print/PpiDpi.jsx')),
  'print/imprime-bien': L(() => import('./print/PrintCheck.jsx')),
  'print/escalado': L(() => import('./print/ArtScale.jsx')),
  'print/unidades-fisicas': L(() => import('./print/PhysicalUnits.jsx')),
  'print/sangrado': L(() => import('./print/Bleed.jsx')),
  'print/papel': L(() => import('./print/PaperSizes.jsx')),
  'print/gran-formato': L(() => import('./print/LargeFormat.jsx')),
  'print/lomo': L(() => import('./print/Spine.jsx')),
  'print/tac': L(() => import('./print/InkCoverage.jsx')),
  'print/megapixeles': L(() => import('./print/Megapixels.jsx')),
  'print/escala-porcentaje': L(() => import('./print/ScalePercent.jsx')),
  'print/cmyk-pantone': L(() => import('./print/CmykPantone.jsx')),
  'print/dieline': L(() => import('./print/Dieline.jsx')),
  'print/imposicion': L(() => import('./print/Imposition.jsx')),
  'print/perfil': L(() => import('./print/ColorProfile.jsx')),
  // Social
  'social/dimensiones': L(() => import('./social/SocialSizes.jsx')),
  'social/limites': L(() => import('./social/PlatformLimits.jsx')),
  'social/utm': L(() => import('./social/UtmBuilder.jsx')),
  'social/qr': L(() => import('./social/QrGenerator.jsx')),
  'social/anuncios': L(() => import('./social/AdSizes.jsx')),
  'social/emojis': L(() => import('./social/Emojis.jsx')),
  'social/open-graph': L(() => import('./social/OpenGraph.jsx')),
  'social/zonas-seguras': L(() => import('./social/SafeZones.jsx')),
  'social/carrusel': L(() => import('./social/CarouselSplitter.jsx')),
  // Image
  'image/redimensionar': L(() => import('./image/ImageResize.jsx')),
  'image/convertir': L(() => import('./image/ImageConvert.jsx')),
  'image/comprimir': L(() => import('./image/ImageCompress.jsx')),
  'image/recortar': L(() => import('./image/CropRatio.jsx')),
  'image/circular': L(() => import('./image/CircularCrop.jsx')),
  'image/favicon': L(() => import('./image/Favicon.jsx')),
  'image/base64-img': L(() => import('./image/Base64Image.jsx')),
  'image/placeholder': L(() => import('./image/Placeholder.jsx')),
  'image/duotono': L(() => import('./image/Duotone.jsx')),
  'image/blur': L(() => import('./image/Pixelate.jsx')),
  'image/exif': L(() => import('./image/ExifViewer.jsx')),
  // Brand
  'brand/nombrador': L(() => import('./brand/BrandNamer.jsx')),
  'brand/clear-space': L(() => import('./brand/ClearSpace.jsx')),
  'brand/tokens': L(() => import('./brand/BrandTokens.jsx')),
  'brand/brand-kit': L(() => import('./brand/BrandKit.jsx')),
  'brand/moodboard': L(() => import('./brand/Moodboard.jsx')),
  'brand/assets': L(() => import('./brand/AssetLibrary.jsx')),
  // AI
  'ai/paleta-idea': L(() => import('./ai/AiPalette.jsx')),
  'ai/copy': L(() => import('./ai/AiCopy.jsx')),
  'ai/naming': L(() => import('./ai/AiNaming.jsx')),
  'ai/pares-ia': L(() => import('./ai/AiPairings.jsx')),
  'ai/alt-text': L(() => import('./ai/AiAltText.jsx')),
  'ai/auditoria': L(() => import('./ai/AiAudit.jsx')),
  'ai/critica': L(() => import('./ai/AiCritique.jsx')),
  // Utils
  'utils/base64-texto': L(() => import('./utils/Base64Text.jsx')),
  'utils/json': L(() => import('./utils/JsonFormatter.jsx')),
  'utils/conversor-universal': L(() => import('./utils/UniversalConverter.jsx')),
  'utils/markdown': L(() => import('./utils/MarkdownPreview.jsx')),
  'utils/svg-jsx': L(() => import('./utils/SvgToJsx.jsx')),
  'utils/cuentagotas': L(() => import('./utils/Eyedropper.jsx')),
  'utils/datos': L(() => import('./utils/FakeData.jsx')),
  'utils/pomodoro': L(() => import('./utils/Pomodoro.jsx')),
  'utils/svgo': L(() => import('./utils/SvgOptimizer.jsx')),
  'utils/css-tailwind': L(() => import('./utils/CssToTailwind.jsx')),
  'utils/regla': L(() => import('./utils/PixelRuler.jsx')),
}

export function getToolComponent(moduleId, toolId) {
  return TOOL_COMPONENTS[`${moduleId}/${toolId}`] || null
}

export function isReady(moduleId, toolId) {
  return `${moduleId}/${toolId}` in TOOL_COMPONENTS
}

export const READY_COUNT = Object.keys(TOOL_COMPONENTS).length
