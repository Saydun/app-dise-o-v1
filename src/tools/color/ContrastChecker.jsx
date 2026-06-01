import { useState } from 'react'
import { ArrowLeftRight, Check, X } from 'lucide-react'
import { parse, fmt, contrast, wcagLevels } from '../../lib/color.js'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Button from '../../components/Button.jsx'
import { cn } from '../../lib/cn.js'

function Badge({ label, pass }) {
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm',
        pass ? 'border-line bg-bg' : 'border-line bg-surface-2'
      )}
    >
      <span className={pass ? 'text-ink' : 'text-ink-faint'}>{label}</span>
      <span className={cn('flex items-center gap-1 text-xs font-semibold', pass ? 'text-success' : 'text-ink-faint')}>
        {pass ? <Check size={14} strokeWidth={2.5} /> : <X size={14} strokeWidth={2.5} />}
        {pass ? 'Pasa' : 'Falla'}
      </span>
    </div>
  )
}

export default function ContrastChecker() {
  const [fg, setFg] = useState('#1b1e16')
  const [bg, setBg] = useState('#f7f8f5')
  const cf = parse(fg)
  const cb = parse(bg)
  const ratio = cf && cb ? contrast(cf, cb) : 0
  const lv = wcagLevels(ratio)

  return (
    <ToolColumns
      controls={
        <Panel title="Dos colores" desc="Texto sobre fondo.">
          <div className="flex flex-col gap-4">
            <Field label="Texto / primer plano">
              {(id) => <ColorInput id={id} value={fg} onChange={setFg} invalid={!cf} />}
            </Field>
            <Field label="Fondo">
              {(id) => <ColorInput id={id} value={bg} onChange={setBg} invalid={!cb} />}
            </Field>
            <Button
              size="sm"
              variant="secondary"
              className="self-start"
              onClick={() => {
                setFg(bg)
                setBg(fg)
              }}
            >
              <ArrowLeftRight size={15} strokeWidth={2} />
              Intercambiar
            </Button>
          </div>
        </Panel>
      }
      result={
        <>
          <div
            className="rounded-lg border border-line p-6"
            style={{ backgroundColor: cb ? fmt.hex(cb) : '#fff', color: cf ? fmt.hex(cf) : '#000' }}
          >
            <p className="text-sm">Texto normal: el zorro veloz salta sobre el perro.</p>
            <p className="mt-2 text-xl font-semibold">Texto grande Aa 18px+</p>
          </div>

          <Panel>
            <div className="flex items-baseline gap-3">
              <span className="value text-4xl font-semibold text-ink">{ratio ? ratio.toFixed(2) : '—'}</span>
              <span className="text-sm text-ink-soft">: 1 ratio de contraste</span>
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <Badge label="Texto normal · AA (4.5)" pass={lv.normalAA} />
              <Badge label="Texto normal · AAA (7)" pass={lv.normalAAA} />
              <Badge label="Texto grande · AA (3)" pass={lv.largeAA} />
              <Badge label="Texto grande · AAA (4.5)" pass={lv.largeAAA} />
              <Badge label="Componentes UI / iconos (3)" pass={lv.ui} />
            </div>
          </Panel>
        </>
      }
    />
  )
}
