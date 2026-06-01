import { useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput } from '../../components/ui/inputs.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { UNICODE_STYLES } from '../../lib/unicode.js'

export default function UnicodeText() {
  const [text, setText] = useState('FILO')
  return (
    <div className="flex flex-col gap-5">
      <Panel title="Texto">
        <Field label="Escribe tu texto">{(id) => <TextInput id={id} value={text} onChange={(e) => setText(e.target.value)} />}</Field>
      </Panel>
      <Panel title="Estilos Unicode" bodyClass="p-0">
        <ul className="divide-y divide-line">
          {UNICODE_STYLES.map((s) => (
            <li key={s.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="text-2xs uppercase tracking-wide text-ink-faint">{s.label}</p>
                <p className="truncate text-lg text-ink">{text ? s.fn(text) : '—'}</p>
              </div>
              <Copyable value={text ? s.fn(text) : ''} mono={false} />
            </li>
          ))}
        </ul>
      </Panel>
      <p className="text-xs text-ink-faint">Son caracteres Unicode reales, no fuentes: funcionan en bios de redes y mensajes. No los uses en texto largo (accesibilidad).</p>
    </div>
  )
}
