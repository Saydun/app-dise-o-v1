import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Select, Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

const JUSTIFY = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']
const ALIGN = ['stretch', 'flex-start', 'center', 'flex-end', 'baseline']
const DIR = ['row', 'row-reverse', 'column', 'column-reverse']

export default function FlexboxPlayground() {
  const [dir, setDir] = useState('row')
  const [justify, setJustify] = useState('flex-start')
  const [align, setAlign] = useState('stretch')
  const [gap, setGap] = useState(8)
  const [items, setItems] = useState(4)

  const css = `display: flex;\nflex-direction: ${dir};\njustify-content: ${justify};\nalign-items: ${align};\ngap: ${gap}px;`

  return (
    <ToolColumns
      controls={
        <Panel title="Flexbox">
          <div className="flex flex-col gap-4">
            <Field label="Dirección">{(id) => <Select id={id} value={dir} onChange={(e) => setDir(e.target.value)}>{DIR.map((v) => <option key={v}>{v}</option>)}</Select>}</Field>
            <Field label="justify-content">{(id) => <Select id={id} value={justify} onChange={(e) => setJustify(e.target.value)}>{JUSTIFY.map((v) => <option key={v}>{v}</option>)}</Select>}</Field>
            <Field label="align-items">{(id) => <Select id={id} value={align} onChange={(e) => setAlign(e.target.value)}>{ALIGN.map((v) => <option key={v}>{v}</option>)}</Select>}</Field>
            <Field label="Gap">{(id) => <Slider id={id} value={gap} min={0} max={40} onChange={setGap} suffix="px" />}</Field>
            <Field label="Elementos">{(id) => <Slider id={id} value={items} min={2} max={8} onChange={setItems} />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="p-4">
            <div className="min-h-44 rounded-md border border-line bg-bg p-2" style={{ display: 'flex', flexDirection: dir, justifyContent: justify, alignItems: align, gap: `${gap}px` }}>
              {Array.from({ length: items }, (_, i) => (
                <div key={i} className="grid place-items-center rounded-md bg-accent-wash px-4 text-2xs text-accent-ink" style={{ height: 36 + (i % 3) * 18 }}>{i + 1}</div>
              ))}
            </div>
          </Panel>
          <CodeBlock label="CSS" code={css} />
        </>
      }
    />
  )
}
