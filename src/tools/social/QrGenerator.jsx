import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Download } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput, Slider } from '../../components/ui/inputs.jsx'
import ColorInput from '../../components/ui/ColorInput.jsx'
import Button from '../../components/Button.jsx'
import { parse, fmt } from '../../lib/color.js'

export default function QrGenerator() {
  const [text, setText] = useState('https://ejemplo.com')
  const [dark, setDark] = useState('#1b1e16')
  const [light, setLight] = useState('#ffffff')
  const [margin, setMargin] = useState(2)
  const [dataUrl, setDataUrl] = useState('')

  useEffect(() => {
    let active = true
    const darkHex = parse(dark) ? fmt.hex(parse(dark)) : '#000000'
    const lightHex = parse(light) ? fmt.hex(parse(light)) : '#ffffff'
    QRCode.toDataURL(text || ' ', {
      margin,
      width: 512,
      color: { dark: darkHex, light: lightHex },
      errorCorrectionLevel: 'M',
    })
      .then((url) => active && setDataUrl(url))
      .catch(() => active && setDataUrl(''))
    return () => {
      active = false
    }
  }, [text, dark, light, margin])

  function download() {
    if (!dataUrl) return
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = 'filo-qr.png'
    a.click()
  }

  return (
    <ToolColumns
      controls={
        <Panel title="Código QR">
          <div className="flex flex-col gap-4">
            <Field label="Contenido (URL o texto)">{(id) => <TextInput id={id} value={text} onChange={(e) => setText(e.target.value)} />}</Field>
            <Field label="Color">{(id) => <ColorInput id={id} value={dark} onChange={setDark} />}</Field>
            <Field label="Fondo">{(id) => <ColorInput id={id} value={light} onChange={setLight} />}</Field>
            <Field label="Margen">{(id) => <Slider id={id} value={margin} min={0} max={8} onChange={setMargin} />}</Field>
          </div>
        </Panel>
      }
      result={
        <Panel title="Resultado" actions={<Button size="sm" variant="primary" onClick={download} disabled={!dataUrl}><Download size={15} strokeWidth={2} />PNG</Button>}>
          <div className="grid place-items-center p-2">
            {dataUrl ? (
              <img src={dataUrl} alt="Código QR" className="size-56 rounded-md border border-line" />
            ) : (
              <p className="py-10 text-sm text-ink-faint">Introduce contenido…</p>
            )}
          </div>
        </Panel>
      }
    />
  )
}
