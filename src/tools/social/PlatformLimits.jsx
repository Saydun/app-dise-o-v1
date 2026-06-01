import { useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { PLATFORM_LIMITS } from '../../lib/data/social.js'
import { cn } from '../../lib/cn.js'

export default function PlatformLimits() {
  const [text, setText] = useState('')
  const len = text.length

  return (
    <div className="flex flex-col gap-5">
      <Panel title="Contador en vivo" desc="Escribe y comprueba contra el límite de caption de cada red.">
        <Field label="Tu texto">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Escribe el caption…"
            className="w-full resize-y rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink hover:border-line-strong focus-visible:border-accent-ink"
          />
        </Field>
        <p className="mt-2 value text-sm text-ink-soft">{len} caracteres</p>
      </Panel>
      <Panel title="Límites por plataforma" bodyClass="p-0">
        <ul className="divide-y divide-line">
          {PLATFORM_LIMITS.map((p) => {
            const over = len > p.caption
            return (
              <li key={p.platform} className="grid grid-cols-[1fr_auto] gap-2 px-4 py-2.5 sm:grid-cols-4">
                <span className="text-sm font-medium text-ink">{p.platform}</span>
                <span className={cn('value text-sm text-right sm:text-left', over ? 'text-error' : 'text-ink-soft')}>
                  caption {p.caption}
                </span>
                <span className="hidden text-sm text-ink-faint sm:block">bio {p.bio}</span>
                <span className="hidden text-sm text-ink-faint sm:block">{p.hashtags ? `#${p.hashtags}` : '#—'}</span>
              </li>
            )
          })}
        </ul>
      </Panel>
    </div>
  )
}
