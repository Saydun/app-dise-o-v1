import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import { formatBytes } from '../../lib/image.js'

function optimize(svg) {
  return svg
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<(metadata|title|desc)[\s\S]*?<\/\1>/gi, '')
    .replace(/\s(id|data-name|xmlns:xlink)="[^"]*"/g, (m) => (m.includes('xmlns:xlink') ? m : ''))
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s\/>/g, '/>')
    .trim()
}

export default function SvgOptimizer() {
  const [svg, setSvg] = useState('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">\n  <!-- icon -->\n  <title>icono</title>\n  <path d="M5 12h14" stroke="currentColor"/>\n</svg>')
  const out = svg.trim() ? optimize(svg) : ''
  const saved = svg.length > 0 ? Math.round((1 - out.length / svg.length) * 100) : 0

  return (
    <ToolColumns
      controls={
        <Panel title="SVG de entrada" bodyClass="p-0">
          <textarea value={svg} onChange={(e) => setSvg(e.target.value)} rows={14} spellCheck="false" className="value w-full resize-y rounded-b-lg bg-bg px-4 py-3 text-xs text-ink outline-none" />
        </Panel>
      }
      result={
        <>
          <Panel bodyClass="p-0">
            <ul className="divide-y divide-line">
              <li className="flex items-center justify-between px-4 py-3"><span className="text-sm text-ink-soft">Original</span><span className="value text-sm text-ink">{formatBytes(svg.length)}</span></li>
              <li className="flex items-center justify-between px-4 py-3"><span className="text-sm text-ink-soft">Optimizado</span><span className="value text-sm text-ink">{formatBytes(out.length)}</span></li>
              <li className="flex items-center justify-between px-4 py-3"><span className="text-sm text-ink-soft">Ahorro</span><span className="value text-sm font-semibold text-accent-ink">{saved > 0 ? `−${saved}%` : '—'}</span></li>
            </ul>
          </Panel>
          <CodeBlock label="SVG optimizado" code={out} />
        </>
      }
    />
  )
}
