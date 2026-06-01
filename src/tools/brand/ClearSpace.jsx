import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { NumberInput, Slider } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

export default function ClearSpace() {
  const [logoW, setLogoW] = useState(200)
  const [factor, setFactor] = useState(50) // % of logo width
  const [minW, setMinW] = useState(24)

  const margin = Math.round((logoW * factor) / 100)
  const total = logoW + margin * 2

  return (
    <ToolColumns
      controls={
        <Panel title="Espacio de respeto">
          <div className="flex flex-col gap-4">
            <Field label="Ancho del logo">{(id) => <NumberInput id={id} value={logoW} suffix="px" onChange={(e) => setLogoW(Number(e.target.value))} />}</Field>
            <Field label="Clear space" hint="Como % del ancho del logo (un valor común es 25–50%).">
              {(id) => <Slider id={id} value={factor} min={10} max={100} step={5} onChange={setFactor} suffix="%" />}
            </Field>
            <Field label="Tamaño mínimo recomendado">{(id) => <NumberInput id={id} value={minW} suffix="px" onChange={(e) => setMinW(Number(e.target.value))} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Margen de respeto</span><Copyable value={`${margin}px`} display={`${margin}px`} /></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Área total con margen</span><Copyable value={`${total} × (alto + ${margin * 2})`} display={`${total}px de ancho`} /></li>
              <li className="flex items-center justify-between gap-3 px-4 py-3"><span className="text-sm text-ink-soft">Tamaño mínimo</span><span className="value text-sm text-ink">{minW}px</span></li>
            </ul>
          </Panel>
          <Panel title="Esquema" bodyClass="grid place-items-center p-6">
            <div className="grid place-items-center" style={{ padding: `${Math.min(factor, 60)}%`, outline: '1px dashed var(--accent-ink)', background: 'var(--surface)' }}>
              <div className="grid place-items-center rounded-md bg-ink px-6 py-3 font-display text-lg font-semibold text-bg">LOGO</div>
            </div>
            <p className="mt-3 text-2xs text-ink-faint">El recuadro punteado marca el área libre alrededor del logo.</p>
          </Panel>
        </>
      }
    />
  )
}
