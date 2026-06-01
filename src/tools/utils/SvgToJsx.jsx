import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

const ATTR_MAP = {
  'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray', 'stroke-dashoffset': 'strokeDashoffset', 'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-opacity': 'strokeOpacity', 'fill-rule': 'fillRule', 'fill-opacity': 'fillOpacity', 'clip-rule': 'clipRule',
  'clip-path': 'clipPath', 'stop-color': 'stopColor', 'stop-opacity': 'stopOpacity',
  'font-family': 'fontFamily', 'font-size': 'fontSize', 'font-weight': 'fontWeight', 'text-anchor': 'textAnchor',
  'xmlns:xlink': 'xmlnsXlink', 'xlink:href': 'xlinkHref',
}

function toJsx(svg) {
  let s = svg.trim()
  s = s.replace(/\bclass=/g, 'className=').replace(/\bfor=/g, 'htmlFor=')
  for (const [k, v] of Object.entries(ATTR_MAP)) s = s.replaceAll(`${k}=`, `${v}=`)
  // inline style="a:b;c:d" -> style={{ a: 'b', c: 'd' }}
  s = s.replace(/style="([^"]*)"/g, (_, css) => {
    const obj = css
      .split(';')
      .filter(Boolean)
      .map((rule) => {
        const [prop, val] = rule.split(':')
        const camel = prop.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase())
        return `${camel}: '${val.trim()}'`
      })
      .join(', ')
    return `style={{ ${obj} }}`
  })
  return s
}

export default function SvgToJsx() {
  const [svg, setSvg] = useState('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>')
  const jsx = svg.trim() ? toJsx(svg) : ''
  const component = `export function Icon(props) {\n  return (\n    ${jsx.replace(/\n/g, '\n    ')}\n  )\n}`

  return (
    <ToolColumns
      controls={
        <Panel title="SVG" bodyClass="p-0">
          <textarea
            value={svg}
            onChange={(e) => setSvg(e.target.value)}
            rows={12}
            spellCheck="false"
            className="value w-full resize-y rounded-b-lg bg-bg px-4 py-3 text-xs text-ink outline-none"
          />
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="grid place-items-center p-6">
            <div className="size-20 text-ink" dangerouslySetInnerHTML={{ __html: svg }} />
          </Panel>
          <CodeBlock label="Componente JSX" code={component} />
        </>
      }
    />
  )
}
