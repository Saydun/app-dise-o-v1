import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

const SPACING = { '0': '0', '2px': '0.5', '4px': '1', '6px': '1.5', '8px': '2', '12px': '3', '16px': '4', '20px': '5', '24px': '6', '32px': '8', '40px': '10', '48px': '12', '64px': '16' }

function sp(prefix, v) {
  return SPACING[v] != null ? `${prefix}-${SPACING[v]}` : `${prefix}-[${v}]`
}

function mapDecl(prop, value) {
  const v = value.trim()
  switch (prop) {
    case 'display':
      return { flex: 'flex', grid: 'grid', block: 'block', 'inline-block': 'inline-block', none: 'hidden', 'inline-flex': 'inline-flex' }[v] || `[display:${v}]`
    case 'flex-direction':
      return v === 'column' ? 'flex-col' : v === 'row' ? 'flex-row' : `[flex-direction:${v}]`
    case 'justify-content':
      return { 'flex-start': 'justify-start', center: 'justify-center', 'flex-end': 'justify-end', 'space-between': 'justify-between', 'space-around': 'justify-around', 'space-evenly': 'justify-evenly' }[v] || `[justify-content:${v}]`
    case 'align-items':
      return { 'flex-start': 'items-start', center: 'items-center', 'flex-end': 'items-end', stretch: 'items-stretch', baseline: 'items-baseline' }[v] || `[align-items:${v}]`
    case 'padding': return sp('p', v)
    case 'padding-top': return sp('pt', v)
    case 'padding-bottom': return sp('pb', v)
    case 'padding-left': return sp('pl', v)
    case 'padding-right': return sp('pr', v)
    case 'margin': return sp('m', v)
    case 'gap': return sp('gap', v)
    case 'border-radius': return v === '9999px' || v === '999px' ? 'rounded-full' : `rounded-[${v}]`
    case 'font-weight':
      return { '400': 'font-normal', '500': 'font-medium', '600': 'font-semibold', '700': 'font-bold', bold: 'font-bold' }[v] || `font-[${v}]`
    case 'font-size': return `text-[${v}]`
    case 'color': return `text-[${v}]`
    case 'background': case 'background-color': return `bg-[${v}]`
    case 'text-align': return `text-${v}`
    case 'width': return v === '100%' ? 'w-full' : `w-[${v}]`
    case 'height': return v === '100%' ? 'h-full' : `h-[${v}]`
    case 'opacity': return `opacity-[${v}]`
    default:
      return `[${prop}:${v.replace(/ /g, '_')}]`
  }
}

export default function CssToTailwind() {
  const [css, setCss] = useState('display: flex;\nalign-items: center;\ngap: 8px;\npadding: 16px 24px;\nbackground: #c6f24e;\nborder-radius: 9999px;\nfont-weight: 600;')

  const classes = css
    .split(/[;\n]/)
    .map((l) => l.trim())
    .filter((l) => l.includes(':'))
    .flatMap((l) => {
      const idx = l.indexOf(':')
      const prop = l.slice(0, idx).trim()
      const value = l.slice(idx + 1).trim()
      // expand shorthand padding/margin with 2 values
      if ((prop === 'padding' || prop === 'margin') && value.split(/\s+/).length === 2) {
        const [y, x] = value.split(/\s+/)
        return [sp(prop === 'padding' ? 'py' : 'my', y), sp(prop === 'padding' ? 'px' : 'mx', x)]
      }
      return [mapDecl(prop, value)]
    })
    .join(' ')

  return (
    <ToolColumns
      controls={
        <Panel title="CSS" bodyClass="p-0">
          <textarea value={css} onChange={(e) => setCss(e.target.value)} rows={12} spellCheck="false" className="value w-full resize-y rounded-b-lg bg-bg px-4 py-3 text-sm text-ink outline-none" />
        </Panel>
      }
      result={
        <>
          <CodeBlock label="Clases Tailwind" code={classes} />
          <p className="text-xs text-ink-faint">Orientativo: los valores que no tienen utilidad directa salen como valor arbitrario <span className="value">[prop:valor]</span>. Revisa que tu config tenga los tokens en la escala.</p>
        </>
      }
    />
  )
}
