import { useState } from 'react'
import { CheckCircle2, XCircle, Minimize2, AlignLeft } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import Button from '../../components/Button.jsx'
import { cn } from '../../lib/cn.js'

export default function JsonFormatter() {
  const [text, setText] = useState('{"app":"FILO","tools":47,"offline":true}')
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState(null) // {ok, msg}

  function run(minify) {
    try {
      const parsed = JSON.parse(text)
      setOutput(JSON.stringify(parsed, null, minify ? 0 : 2))
      setStatus({ ok: true, msg: 'JSON válido' })
    } catch (e) {
      setOutput('')
      setStatus({ ok: false, msg: e.message })
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <Panel
        title="Entrada"
        actions={
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => run(false)}>
              <AlignLeft size={15} strokeWidth={2} />
              Formatear
            </Button>
            <Button size="sm" variant="ghost" onClick={() => run(true)}>
              <Minimize2 size={15} strokeWidth={2} />
              Minificar
            </Button>
          </div>
        }
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          className="value w-full resize-y rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink hover:border-line-strong focus-visible:border-accent-ink"
          placeholder='{ "clave": "valor" }'
        />
      </Panel>

      {status && (
        <div className={cn('flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm', status.ok ? 'text-success' : 'text-error')}>
          {status.ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
          <span className={status.ok ? 'text-ink' : 'text-error'}>{status.msg}</span>
        </div>
      )}

      {output && <CodeBlock label="Resultado" code={output} />}
    </div>
  )
}
