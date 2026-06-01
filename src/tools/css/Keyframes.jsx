import { useState } from 'react'
import { Play } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented, Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'

const ANIMS = {
  fade: { label: 'Fade in', frames: 'from { opacity: 0 }\n  to { opacity: 1 }' },
  'slide-up': { label: 'Slide up', frames: 'from { opacity: 0; transform: translateY(16px) }\n  to { opacity: 1; transform: translateY(0) }' },
  'slide-right': { label: 'Slide right', frames: 'from { opacity: 0; transform: translateX(-16px) }\n  to { opacity: 1; transform: translateX(0) }' },
  scale: { label: 'Scale in', frames: 'from { opacity: 0; transform: scale(0.92) }\n  to { opacity: 1; transform: scale(1) }' },
  pulse: { label: 'Pulse', frames: '0%, 100% { opacity: 1 }\n  50% { opacity: 0.5 }' },
  spin: { label: 'Spin', frames: 'to { transform: rotate(360deg) }' },
}

export default function Keyframes() {
  const [anim, setAnim] = useState('slide-up')
  const [dur, setDur] = useState(400)
  const [run, setRun] = useState(0)
  const name = `filo-${anim}`
  const css = `@keyframes ${name} {\n  ${ANIMS[anim].frames}\n}\n\n.elemento {\n  animation: ${name} ${dur}ms cubic-bezier(0.25, 1, 0.5, 1) both;\n}`

  return (
    <ToolColumns
      controls={
        <Panel title="Animación">
          <div className="flex flex-col gap-4">
            <Field label="Tipo">
              <Segmented ariaLabel="Tipo" size="sm" options={Object.entries(ANIMS).map(([v, a]) => ({ value: v, label: a.label }))} value={anim} onChange={setAnim} />
            </Field>
            <Field label="Duración">{(id) => <Slider id={id} value={dur} min={100} max={1200} step={50} onChange={setDur} suffix="ms" />}</Field>
            <Button size="sm" variant="secondary" className="self-start" onClick={() => setRun((r) => r + 1)}>
              <Play size={15} strokeWidth={2} />
              Reproducir
            </Button>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="p-8">
            <div className="grid place-items-center">
              <span
                key={`${anim}-${dur}-${run}`}
                className="grid size-20 place-items-center rounded-lg bg-accent text-sm font-medium text-on-accent"
                style={{ animation: `${name} ${dur}ms cubic-bezier(0.25,1,0.5,1) both ${anim === 'pulse' || anim === 'spin' ? 'infinite' : ''}` }}
              >
                Aa
              </span>
            </div>
          </Panel>
          <CodeBlock label="CSS" code={css} />
          <style>{`@keyframes ${name} { ${ANIMS[anim].frames.replace(/\n\s*/g, ' ')} }`}</style>
        </>
      }
    />
  )
}
