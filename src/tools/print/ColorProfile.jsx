import { Panel } from '../../components/ui/Panel.jsx'

const NOTES = [
  {
    title: 'RGB vs CMYK',
    body: 'Trabaja en RGB para pantalla y web; convierte a CMYK solo para imprenta. La conversión recorta colores vivos (sobre todo verdes y naranjas saturados): revisa siempre la prueba.',
  },
  {
    title: 'Perfil ICC',
    body: 'Para offset en Europa, el perfil habitual es FOGRA39 (Coated) o PSO Coated v3. Para papel sin estucar, FOGRA47. Pregunta a la imprenta cuál esperan y embébelo en el PDF.',
  },
  {
    title: 'PDF/X',
    body: 'Exporta como PDF/X-1a o PDF/X-4. Incluye sangrado (3 mm), marcas de corte cuando las pidan, y aplana transparencias si te lo indican. Fuentes incrustadas siempre.',
  },
  {
    title: 'Negro',
    body: 'Texto pequeño: negro puro (K 100). Grandes masas de negro: negro rico (p. ej. C40 M30 Y30 K100) para evitar que se vea lavado. No uses negro rico en texto fino (riesgo de registro).',
  },
  {
    title: 'Cobertura de tinta (TAC)',
    body: 'Mantén la suma de los cuatro canales por debajo de ~300% en offset (menos en papel no estucado). Por encima, la tinta no seca bien y repinta.',
  },
  {
    title: 'Resolución',
    body: 'Imágenes a 300 ppi al tamaño final para impresión cercana. Gran formato: baja según distancia de visión. Line art / vectores: sin límite de ppi (son escalables).',
  },
]

export default function ColorProfile() {
  return (
    <div className="flex flex-col gap-3">
      {NOTES.map((n) => (
        <Panel key={n.title} title={n.title}>
          <p className="text-sm leading-relaxed text-ink-soft">{n.body}</p>
        </Panel>
      ))}
    </div>
  )
}
