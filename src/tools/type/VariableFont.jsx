import { useEffect, useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented, Slider } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

// A couple of variable Google Fonts with their axes.
const FONTS = {
  Fraunces: {
    url: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,100..900,0..100&display=swap',
    axes: [
      { tag: 'wght', label: 'Peso', min: 100, max: 900, def: 400 },
      { tag: 'opsz', label: 'Tamaño óptico', min: 9, max: 144, def: 40 },
      { tag: 'SOFT', label: 'Suavidad', min: 0, max: 100, def: 0 },
    ],
  },
  Inter: {
    url: 'https://fonts.googleapis.com/css2?family=Inter:slnt,wght@-10..0,100..900&display=swap',
    axes: [
      { tag: 'wght', label: 'Peso', min: 100, max: 900, def: 400 },
      { tag: 'slnt', label: 'Inclinación', min: -10, max: 0, def: 0 },
    ],
  },
}

const injected = new Set()

export default function VariableFont() {
  const [font, setFont] = useState('Fraunces')
  const [vals, setVals] = useState({ wght: 400, opsz: 40, SOFT: 0 })

  useEffect(() => {
    const f = FONTS[font]
    if (!injected.has(font)) {
      injected.add(font)
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = f.url
      document.head.appendChild(link)
    }
    setVals(Object.fromEntries(f.axes.map((a) => [a.tag, a.def])))
  }, [font])

  const f = FONTS[font]
  const settings = f.axes.map((a) => `'${a.tag}' ${vals[a.tag] ?? a.def}`).join(', ')

  return (
    <ToolColumns
      controls={
        <Panel title="Fuente variable">
          <div className="flex flex-col gap-4">
            <Field label="Familia">
              <Segmented ariaLabel="Familia" options={Object.keys(FONTS).map((k) => ({ value: k, label: k }))} value={font} onChange={setFont} />
            </Field>
            {f.axes.map((a) => (
              <Field key={a.tag} label={`${a.label} (${a.tag})`}>
                {(id) => <Slider id={id} value={vals[a.tag] ?? a.def} min={a.min} max={a.max} onChange={(v) => setVals((s) => ({ ...s, [a.tag]: v }))} />}
              </Field>
            ))}
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="grid min-h-40 place-items-center p-6">
            <span className="text-center text-5xl text-ink" style={{ fontFamily: `'${font}', serif`, fontVariationSettings: settings }}>
              Tipografía
            </span>
          </Panel>
          <CodeBlock label="CSS" code={`font-family: '${font}';\nfont-variation-settings: ${settings};`} />
        </>
      }
    />
  )
}
