import { useRef, useState } from 'react'
import { Panel } from '../../components/ui/Panel.jsx'

export default function PixelRuler() {
  const areaRef = useRef(null)
  const [start, setStart] = useState(null)
  const [end, setEnd] = useState(null)
  const [dragging, setDragging] = useState(false)

  function pos(e) {
    const rect = areaRef.current.getBoundingClientRect()
    return { x: Math.round(e.clientX - rect.left), y: Math.round(e.clientY - rect.top) }
  }

  const dx = start && end ? end.x - start.x : 0
  const dy = start && end ? end.y - start.y : 0
  const dist = Math.round(Math.hypot(dx, dy))

  return (
    <div className="flex flex-col gap-4">
      <Panel title="Regla de píxeles" desc="Arrastra dentro del área para medir una distancia.">
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="text-ink-soft">Distancia <span className="value text-ink">{dist}px</span></span>
          <span className="text-ink-soft">Δx <span className="value text-ink">{Math.abs(dx)}px</span></span>
          <span className="text-ink-soft">Δy <span className="value text-ink">{Math.abs(dy)}px</span></span>
        </div>
      </Panel>
      <div
        ref={areaRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          setStart(pos(e))
          setEnd(pos(e))
          setDragging(true)
        }}
        onPointerMove={(e) => dragging && setEnd(pos(e))}
        onPointerUp={() => setDragging(false)}
        className="relative h-[420px] w-full cursor-crosshair overflow-hidden rounded-lg border border-line bg-surface"
        style={{ backgroundImage: 'repeating-linear-gradient(to right, var(--border) 0 1px, transparent 1px 40px), repeating-linear-gradient(to bottom, var(--border) 0 1px, transparent 1px 40px)' }}
      >
        {start && end && (
          <>
            <svg className="pointer-events-none absolute inset-0 size-full">
              <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="var(--accent-ink)" strokeWidth="2" />
              <circle cx={start.x} cy={start.y} r="4" fill="var(--accent-ink)" />
              <circle cx={end.x} cy={end.y} r="4" fill="var(--accent-ink)" />
            </svg>
            <span className="pointer-events-none absolute value rounded bg-ink px-1.5 py-0.5 text-2xs text-bg" style={{ left: (start.x + end.x) / 2, top: (start.y + end.y) / 2 }}>{dist}px</span>
          </>
        )}
        {!start && <span className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-ink-faint">Arrastra para medir</span>}
      </div>
    </div>
  )
}
