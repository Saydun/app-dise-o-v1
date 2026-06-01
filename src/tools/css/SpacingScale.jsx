import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

const NAMES = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']
const MULT = [0.5, 1, 2, 3, 4, 6, 8, 12, 16, 24]

export default function SpacingScale() {
  const [base, setBase] = useState(4)
  const scale = NAMES.map((name, i) => ({ name, px: Math.round(base * MULT[i]) }))

  const cssVars = `:root {\n${scale.map((s) => `  --space-${s.name}: ${s.px}px;`).join('\n')}\n}`
  const tw = `spacing: {\n${scale.map((s) => `  '${s.name}': '${s.px}px',`).join('\n')}\n}`

  return (
    <ToolColumns
      controls={
        <Panel title="Base">
          <Field label="Unidad base" hint="4pt da más resolución que 8pt; ambos son sistemas válidos.">
            <Segmented
              ariaLabel="Base"
              options={[
                { value: 4, label: '4 pt' },
                { value: 8, label: '8 pt' },
              ]}
              value={base}
              onChange={setBase}
            />
          </Field>
          <div className="mt-4">
            <SaveButton size="sm" type="token" name={`Espaciado ${base}pt`} data={{ base, scale }} />
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Escala" bodyClass="p-0">
            <ul className="divide-y divide-line">
              {scale.map((s) => (
                <li key={s.name} className="flex items-center gap-4 px-4 py-2.5">
                  <span className="w-10 shrink-0 text-2xs font-medium uppercase tracking-wide text-ink-faint">{s.name}</span>
                  <span className="h-3 shrink-0 rounded-sm bg-accent-wash" style={{ width: `${Math.min(s.px, 220)}px` }} />
                  <span className="ml-auto">
                    <Copyable value={`${s.px}px`} />
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Exportar">
            <div className="flex flex-col gap-3">
              <CodeBlock label="CSS variables" code={cssVars} />
              <CodeBlock label="Tailwind" code={tw} />
            </div>
          </Panel>
        </>
      }
    />
  )
}
