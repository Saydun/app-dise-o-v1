import { useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

function words(s) {
  return s
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_\-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
}

const transforms = [
  { label: 'MAYÚSCULAS', fn: (s) => s.toUpperCase() },
  { label: 'minúsculas', fn: (s) => s.toLowerCase() },
  { label: 'Tipo Título', fn: (s) => words(s).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(' ') },
  { label: 'Tipo frase', fn: (s) => { const l = s.toLowerCase(); return l.charAt(0).toUpperCase() + l.slice(1) } },
  { label: 'camelCase', fn: (s) => words(s).map((w, i) => (i === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase())).join('') },
  { label: 'PascalCase', fn: (s) => words(s).map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join('') },
  { label: 'snake_case', fn: (s) => words(s).map((w) => w.toLowerCase()).join('_') },
  { label: 'kebab-case', fn: (s) => words(s).map((w) => w.toLowerCase()).join('-') },
]

export default function CaseConverter() {
  const [text, setText] = useState('Navaja suiza del diseño')

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Texto">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          className="w-full rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink hover:border-line-strong focus-visible:border-accent-ink"
        />
      </Panel>
      <Panel title="Conversiones" bodyClass="p-0">
        <ul className="divide-y divide-line">
          {transforms.map((t) => (
            <li key={t.label} className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span className="text-xs font-medium text-ink-faint">{t.label}</span>
              <Copyable value={text ? t.fn(text) : ''} mono={false} />
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
