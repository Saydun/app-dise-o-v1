import { useCallback, useEffect, useState } from 'react'
import { Lock, Unlock, Plus, Shuffle, Copy, Check, X } from 'lucide-react'
import { randomHex, parse, readableInk } from '../../lib/color.js'
import { useClipboard } from '../../hooks/useClipboard.js'
import Button from '../../components/Button.jsx'
import SaveButton from '../../components/ui/SaveButton.jsx'
import Kbd from '../../components/Kbd.jsx'
import { cn } from '../../lib/cn.js'

function makeColor() {
  return { hex: randomHex(), locked: false }
}

function Bar({ color, onToggleLock, onRemove, canRemove }) {
  const { copied, copy } = useClipboard()
  const ink = readableInk(parse(color.hex))
  return (
    <div
      className="group relative flex flex-1 items-end justify-center transition-[flex] lg:min-h-[56vh]"
      style={{ backgroundColor: color.hex }}
    >
      <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity duration-150 focus-within:opacity-100 group-hover:opacity-100">
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label="Quitar color"
            className="grid size-8 place-items-center rounded-md bg-black/15 transition-colors hover:bg-black/30"
            style={{ color: ink }}
          >
            <X size={16} strokeWidth={2} />
          </button>
        )}
        <button
          type="button"
          onClick={onToggleLock}
          aria-label={color.locked ? 'Desbloquear color' : 'Bloquear color'}
          className={cn(
            'grid size-8 place-items-center rounded-md transition-colors',
            color.locked ? 'bg-black/30' : 'bg-black/15 hover:bg-black/30'
          )}
          style={{ color: ink }}
        >
          {color.locked ? <Lock size={16} strokeWidth={2} /> : <Unlock size={16} strokeWidth={2} />}
        </button>
      </div>

      {color.locked && (
        <span className="absolute left-2 top-2 grid size-8 place-items-center" style={{ color: ink }}>
          <Lock size={15} strokeWidth={2.25} />
        </span>
      )}

      <button
        type="button"
        onClick={() => copy(color.hex)}
        className="mb-5 flex items-center gap-1.5 rounded-md px-2 py-1 transition-colors hover:bg-black/10"
        style={{ color: ink }}
        title="Copiar"
      >
        <span className="value text-sm font-medium uppercase tracking-wide">{color.hex}</span>
        {copied ? <Check size={14} strokeWidth={2.5} /> : <Copy size={14} strokeWidth={2} className="opacity-70" />}
      </button>
    </div>
  )
}

export default function PaletteGenerator() {
  const [colors, setColors] = useState(() => Array.from({ length: 5 }, makeColor))

  const regenerate = useCallback(() => {
    setColors((cs) => cs.map((c) => (c.locked ? c : { ...c, hex: randomHex() })))
  }, [])

  // Spacebar regenerates unlocked swatches, unless typing in a field.
  useEffect(() => {
    function onKey(e) {
      if (e.code !== 'Space') return
      const el = document.activeElement
      const tag = el?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || el?.isContentEditable) return
      if (el?.getAttribute('role') === 'combobox') return
      e.preventDefault()
      regenerate()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [regenerate])

  const toggleLock = (i) =>
    setColors((cs) => cs.map((c, j) => (j === i ? { ...c, locked: !c.locked } : c)))
  const remove = (i) => setColors((cs) => cs.filter((_, j) => j !== i))
  const add = () => setColors((cs) => (cs.length >= 8 ? cs : [...cs, makeColor()]))

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" size="sm" onClick={regenerate}>
          <Shuffle size={15} strokeWidth={2} />
          Regenerar
        </Button>
        <Button variant="secondary" size="sm" onClick={add} disabled={colors.length >= 8}>
          <Plus size={15} strokeWidth={2} />
          Añadir
        </Button>
        <SaveButton size="sm" type="palette" name="Paleta" data={() => colors.map((c) => c.hex)} />
        <p className="ml-auto hidden items-center gap-1.5 text-xs text-ink-faint sm:flex">
          Pulsa <Kbd>espacio</Kbd> para regenerar. Bloquea los que quieras conservar.
        </p>
      </div>

      <div className="flex flex-col overflow-hidden rounded-lg border border-line lg:flex-row">
        {colors.map((c, i) => (
          <Bar
            key={i}
            color={c}
            canRemove={colors.length > 3}
            onToggleLock={() => toggleLock(i)}
            onRemove={() => remove(i)}
          />
        ))}
      </div>
    </div>
  )
}
