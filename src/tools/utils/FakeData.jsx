import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented, Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'

const FIRST = ['Lucía', 'Mateo', 'Sofía', 'Hugo', 'Martina', 'Daniel', 'Paula', 'Pablo', 'Valentina', 'Adrián', 'Carmen', 'Diego']
const LAST = ['García', 'Martínez', 'López', 'Sánchez', 'Romero', 'Torres', 'Ramírez', 'Flores', 'Castro', 'Ortega']
const DOMAINS = ['gmail.com', 'outlook.com', 'ejemplo.com', 'correo.es']

const pick = (a) => a[Math.floor(Math.random() * a.length)]

function uuid() {
  return globalThis.crypto?.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx'.replace(/x/g, () => Math.floor(Math.random() * 16).toString(16))
}

const GENERATORS = {
  names: () => `${pick(FIRST)} ${pick(LAST)}`,
  emails: () => `${pick(FIRST).toLowerCase()}.${pick(LAST).toLowerCase()}@${pick(DOMAINS)}`.normalize('NFD').replace(/[̀-ͯ]/g, ''),
  phones: () => `+34 6${Math.floor(10000000 + Math.random() * 89999999)}`,
  uuids: () => uuid(),
  numbers: () => String(Math.floor(Math.random() * 10000)),
}

const TYPES = [
  { value: 'names', label: 'Nombres' },
  { value: 'emails', label: 'Emails' },
  { value: 'phones', label: 'Teléfonos' },
  { value: 'uuids', label: 'UUIDs' },
  { value: 'numbers', label: 'Números' },
]

export default function FakeData() {
  const [type, setType] = useState('names')
  const [count, setCount] = useState(10)
  const [seed, setSeed] = useState(0)
  const data = Array.from({ length: count }, () => GENERATORS[type]()).join('\n')
  void seed

  return (
    <ToolColumns
      controls={
        <Panel title="Datos de prueba">
          <div className="flex flex-col gap-4">
            <Field label="Tipo">
              <Segmented ariaLabel="Tipo" size="sm" options={TYPES} value={type} onChange={setType} />
            </Field>
            <Field label="Cantidad">{(id) => <Slider id={id} value={count} min={1} max={50} onChange={setCount} />}</Field>
            <Button size="sm" variant="secondary" className="self-start" onClick={() => setSeed((s) => s + 1)}>
              <RefreshCw size={15} strokeWidth={2} />
              Regenerar
            </Button>
          </div>
        </Panel>
      }
      result={<CodeBlock label={TYPES.find((t) => t.value === type).label} code={data} />}
    />
  )
}
