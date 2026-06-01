import { useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'

function readingTime(words) {
  const min = words / 200 // ~200 wpm
  if (min < 1) return `${Math.round(min * 60)} s`
  return `${Math.ceil(min)} min`
}

export default function TextCounter() {
  const [text, setText] = useState('')
  const chars = text.length
  const charsNoSpace = text.replace(/\s/g, '').length
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const sentences = text.trim() ? (text.match(/[.!?…]+/g) || []).length || (text.trim() ? 1 : 0) : 0
  const paragraphs = text.trim() ? text.split(/\n{2,}/).filter((p) => p.trim()).length : 0

  const stats = [
    { label: 'Caracteres', value: chars },
    { label: 'Sin espacios', value: charsNoSpace },
    { label: 'Palabras', value: words },
    { label: 'Frases', value: sentences },
    { label: 'Párrafos', value: paragraphs },
    { label: 'Lectura', value: readingTime(words) },
  ]

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Texto">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          placeholder="Pega o escribe tu texto…"
          className="w-full resize-y rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink hover:border-line-strong focus-visible:border-accent-ink"
        />
      </Panel>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-line bg-surface px-4 py-3">
            <p className="value text-2xl font-semibold text-ink">{s.value}</p>
            <p className="text-xs text-ink-faint">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
