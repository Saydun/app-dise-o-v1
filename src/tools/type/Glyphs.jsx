import { useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'
import { cn } from '../../lib/cn.js'

const GROUPS = [
  { name: 'Flechas', chars: '← → ↑ ↓ ↔ ↕ ⇐ ⇒ ⇑ ⇓ ↩ ↪ ⤴ ⤵ ➜ ➔ ⟶ ⟵'.split(' ') },
  { name: 'Puntuación', chars: '— – ‒ … · • ‹ › « » “ ” ‘ ’ † ‡ § ¶ ′ ″'.split(' ') },
  { name: 'Matemáticas', chars: '× ÷ ± ∓ ≈ ≠ ≤ ≥ ∞ √ ∑ ∏ ∆ π µ ° ∂ ∫'.split(' ') },
  { name: 'Monedas', chars: '€ $ £ ¥ ¢ ₿ ₽ ₹ ₩ ¤'.split(' ') },
  { name: 'Marcas', chars: '© ® ™ ℠ ✓ ✔ ✗ ✘ ★ ☆ ♥ ☂ ☀ ☁ ⚑ ⌘ ⌥ ⇧'.split(' ') },
]

export default function Glyphs() {
  const [copied, setCopied] = useState(null)

  function copy(ch) {
    navigator.clipboard?.writeText(ch)
    setCopied(ch)
    setTimeout(() => setCopied((c) => (c === ch ? null : c)), 900)
  }

  return (
    <div className="flex flex-col gap-5">
      {GROUPS.map((g) => (
        <Panel key={g.name} title={g.name} bodyClass="p-3">
          <div className="flex flex-wrap gap-1.5">
            {g.chars.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => copy(ch)}
                title="Copiar"
                className={cn(
                  'grid size-11 place-items-center rounded-md border text-lg transition-colors',
                  copied === ch ? 'border-line-strong bg-accent-wash text-accent-ink' : 'border-line bg-bg text-ink hover:bg-surface'
                )}
              >
                {copied === ch ? '✓' : ch}
              </button>
            ))}
          </div>
        </Panel>
      ))}
    </div>
  )
}
