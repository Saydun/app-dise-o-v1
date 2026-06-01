import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented, Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'
import { generateLorem } from '../../lib/lorem.js'

export default function LoremIpsum() {
  const [lang, setLang] = useState('latin')
  const [mode, setMode] = useState('paragraphs')
  const [count, setCount] = useState(3)
  const [seed, setSeed] = useState(0)
  // seed forces regeneration; text recomputed each render
  const text = generateLorem({ lang, mode, count }) // eslint-disable-line no-unused-vars
  void seed

  return (
    <ToolColumns
      controls={
        <Panel title="Relleno">
          <div className="flex flex-col gap-4">
            <Field label="Idioma">
              <Segmented ariaLabel="Idioma" options={[{ value: 'latin', label: 'Latín' }, { value: 'es', label: 'Español' }]} value={lang} onChange={setLang} />
            </Field>
            <Field label="Tipo">
              <Segmented
                ariaLabel="Tipo"
                options={[
                  { value: 'paragraphs', label: 'Párrafos' },
                  { value: 'words', label: 'Palabras' },
                  { value: 'list', label: 'Lista' },
                ]}
                value={mode}
                onChange={setMode}
              />
            </Field>
            <Field label="Cantidad">{(id) => <Slider id={id} value={count} min={1} max={mode === 'words' ? 100 : 10} onChange={setCount} />}</Field>
            <Button size="sm" variant="secondary" className="self-start" onClick={() => setSeed((s) => s + 1)}>
              <RefreshCw size={15} strokeWidth={2} />
              Regenerar
            </Button>
          </div>
        </Panel>
      }
      result={<CodeBlock label="Texto" code={text} />}
    />
  )
}
