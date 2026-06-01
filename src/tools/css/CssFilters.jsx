import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'
import { RotateCcw } from 'lucide-react'

const DEFAULTS = { blur: 0, brightness: 100, contrast: 100, saturate: 100, grayscale: 0, sepia: 0, hueRotate: 0 }

export default function CssFilters() {
  const [f, setF] = useState(DEFAULTS)
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }))
  const filter = `blur(${f.blur}px) brightness(${f.brightness}%) contrast(${f.contrast}%) saturate(${f.saturate}%) grayscale(${f.grayscale}%) sepia(${f.sepia}%) hue-rotate(${f.hueRotate}deg)`

  return (
    <ToolColumns
      controls={
        <Panel title="Filtros" actions={<Button size="sm" variant="ghost" onClick={() => setF(DEFAULTS)}><RotateCcw size={15} strokeWidth={2} />Reset</Button>}>
          <div className="flex flex-col gap-3">
            <Field label="Blur">{(id) => <Slider id={id} value={f.blur} min={0} max={20} onChange={(v) => set('blur', v)} suffix="px" />}</Field>
            <Field label="Brillo">{(id) => <Slider id={id} value={f.brightness} min={0} max={200} onChange={(v) => set('brightness', v)} suffix="%" />}</Field>
            <Field label="Contraste">{(id) => <Slider id={id} value={f.contrast} min={0} max={200} onChange={(v) => set('contrast', v)} suffix="%" />}</Field>
            <Field label="Saturación">{(id) => <Slider id={id} value={f.saturate} min={0} max={200} onChange={(v) => set('saturate', v)} suffix="%" />}</Field>
            <Field label="Escala de grises">{(id) => <Slider id={id} value={f.grayscale} min={0} max={100} onChange={(v) => set('grayscale', v)} suffix="%" />}</Field>
            <Field label="Sepia">{(id) => <Slider id={id} value={f.sepia} min={0} max={100} onChange={(v) => set('sepia', v)} suffix="%" />}</Field>
            <Field label="Giro de tono">{(id) => <Slider id={id} value={f.hueRotate} min={0} max={360} onChange={(v) => set('hueRotate', v)} suffix="°" />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <div className="h-56 rounded-lg border border-line" style={{ background: 'linear-gradient(135deg, oklch(0.7 0.18 30), oklch(0.65 0.2 280), oklch(0.85 0.18 120))', filter }} />
          <CodeBlock label="CSS" code={`filter: ${filter};`} />
        </>
      }
    />
  )
}
