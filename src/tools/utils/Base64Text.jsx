import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

function encode(s) {
  try {
    return btoa(unescape(encodeURIComponent(s)))
  } catch {
    return ''
  }
}
function decode(s) {
  try {
    return decodeURIComponent(escape(atob(s.trim())))
  } catch {
    return '(Base64 no válido)'
  }
}

export default function Base64Text() {
  const [mode, setMode] = useState('encode')
  const [text, setText] = useState('Navaja suiza del diseño')
  const out = mode === 'encode' ? encode(text) : decode(text)

  return (
    <ToolColumns
      controls={
        <Panel title="Base64">
          <div className="flex flex-col gap-4">
            <Segmented ariaLabel="Modo" options={[{ value: 'encode', label: 'Codificar' }, { value: 'decode', label: 'Decodificar' }]} value={mode} onChange={setMode} />
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              className="value w-full resize-y rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink hover:border-line-strong focus-visible:border-accent-ink"
              placeholder={mode === 'encode' ? 'Texto a codificar…' : 'Base64 a decodificar…'}
            />
          </div>
        </Panel>
      }
      result={<CodeBlock label={mode === 'encode' ? 'Base64' : 'Texto'} code={out} />}
    />
  )
}
