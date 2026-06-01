import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'

const FORMATS = {
  story: { label: 'Story / Reel', w: 1080, h: 1920, top: 250, bottom: 320, side: 60 },
  tiktok: { label: 'TikTok', w: 1080, h: 1920, top: 160, bottom: 500, side: 110 },
}

export default function SafeZones() {
  const [fmt, setFmt] = useState('story')
  const f = FORMATS[fmt]
  const pct = (v, total) => `${(v / total) * 100}%`

  return (
    <ToolColumns
      controls={
        <Panel title="Zonas seguras">
          <Field label="Formato"><Segmented ariaLabel="Formato" options={Object.entries(FORMATS).map(([v, x]) => ({ value: v, label: x.label }))} value={fmt} onChange={setFmt} /></Field>
          <ul className="mt-4 space-y-1.5 text-sm text-ink-soft">
            <li>Lienzo: <span className="value text-ink">{f.w} × {f.h}</span></li>
            <li>Margen superior: <span className="value text-ink">{f.top}px</span></li>
            <li>Margen inferior: <span className="value text-ink">{f.bottom}px</span></li>
            <li>Márgenes laterales: <span className="value text-ink">{f.side}px</span></li>
          </ul>
          <p className="mt-3 text-xs text-ink-faint">Mantén textos y elementos clave dentro de la zona central; los márgenes los tapan la UI de la app (perfil, botones, caption).</p>
        </Panel>
      }
      result={
        <Panel title="Guía" bodyClass="grid place-items-center p-6">
          <div className="relative overflow-hidden rounded-lg border border-line bg-surface-2" style={{ width: 'min(100%, 240px)', aspectRatio: `${f.w}/${f.h}` }}>
            <div className="absolute inset-x-0 top-0" style={{ height: pct(f.top, f.h), background: 'color-mix(in oklch, var(--error) 16%, transparent)' }} />
            <div className="absolute inset-x-0 bottom-0" style={{ height: pct(f.bottom, f.h), background: 'color-mix(in oklch, var(--error) 16%, transparent)' }} />
            <div className="absolute inset-y-0 left-0" style={{ width: pct(f.side, f.w), background: 'color-mix(in oklch, var(--error) 10%, transparent)' }} />
            <div className="absolute inset-y-0 right-0" style={{ width: pct(f.side, f.w), background: 'color-mix(in oklch, var(--error) 10%, transparent)' }} />
            <div className="absolute grid place-items-center text-2xs text-accent-ink" style={{ top: pct(f.top, f.h), bottom: pct(f.bottom, f.h), left: pct(f.side, f.w), right: pct(f.side, f.w), outline: '1px dashed var(--accent-ink)' }}>
              zona segura
            </div>
          </div>
        </Panel>
      }
    />
  )
}
