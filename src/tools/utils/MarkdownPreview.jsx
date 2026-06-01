import { useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'
import { markdownToHtml } from '../../lib/markdown.js'

const SAMPLE = `# Título

Texto con **negrita**, *cursiva* y \`código\`.

- Primer punto
- Segundo punto

> Una cita.

[Enlace](https://ejemplo.com)`

export default function MarkdownPreview() {
  const [md, setMd] = useState(SAMPLE)
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel title="Markdown" bodyClass="p-0">
        <textarea
          value={md}
          onChange={(e) => setMd(e.target.value)}
          rows={16}
          spellCheck="false"
          className="value w-full resize-y rounded-b-lg bg-bg px-4 py-3 text-sm text-ink outline-none"
        />
      </Panel>
      <Panel title="Vista previa">
        <div className="prose-filo" dangerouslySetInnerHTML={{ __html: markdownToHtml(md) }} />
      </Panel>
    </div>
  )
}
