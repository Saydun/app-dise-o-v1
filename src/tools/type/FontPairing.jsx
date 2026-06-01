import { useEffect, useState } from 'react'
import { Shuffle } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Select } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import { GOOGLE_FONTS, loadFont, importLine } from '../../lib/fonts.js'

const DISPLAY = GOOGLE_FONTS.filter((f) => f.cat !== 'mono')
const SUGGESTED = [
  ['Fraunces', 'Inter'], ['Playfair Display', 'Work Sans'], ['Space Grotesk', 'Lora'],
  ['Archivo', 'Source Serif 4'], ['Syne', 'DM Sans'], ['Cormorant Garamond', 'Manrope'],
]

export default function FontPairing() {
  const [display, setDisplay] = useState('Fraunces')
  const [body, setBody] = useState('Inter')

  useEffect(() => {
    loadFont(display)
    loadFont(body)
  }, [display, body])

  function surprise() {
    const pair = SUGGESTED[Math.floor(Math.random() * SUGGESTED.length)]
    setDisplay(pair[0])
    setBody(pair[1])
  }

  const code = `${importLine(display)}\n${importLine(body)}\n\nh1 { font-family: '${display}', serif; }\nbody { font-family: '${body}', sans-serif; }`

  return (
    <ToolColumns
      controls={
        <Panel title="Par tipográfico" actions={<Button size="sm" variant="ghost" onClick={surprise}><Shuffle size={15} strokeWidth={2} />Sugerir</Button>}>
          <div className="flex flex-col gap-4">
            <Field label="Titular (display)">{(id) => <Select id={id} value={display} onChange={(e) => setDisplay(e.target.value)}>{DISPLAY.map((f) => <option key={f.name}>{f.name}</option>)}</Select>}</Field>
            <Field label="Cuerpo (body)">{(id) => <Select id={id} value={body} onChange={(e) => setBody(e.target.value)}>{GOOGLE_FONTS.map((f) => <option key={f.name}>{f.name}</option>)}</Select>}</Field>
            <SaveButton size="sm" className="self-start" type="snippet" name={`${display} + ${body}`} data={{ css: `${display} + ${body}` }} />
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="p-5">
            <h2 style={{ fontFamily: `'${display}', serif`, fontWeight: 600, fontSize: '2rem', lineHeight: 1.1 }} className="text-ink">{display}</h2>
            <p style={{ fontFamily: `'${body}', sans-serif`, lineHeight: 1.6, maxWidth: '52ch' }} className="mt-3 text-ink-soft">
              El titular en {display} aporta carácter, mientras {body} sostiene el cuerpo con claridad. El contraste entre ambos crea jerarquía sin esfuerzo.
            </p>
          </Panel>
          <CodeBlock label="CSS" code={code} />
        </>
      }
    />
  )
}
