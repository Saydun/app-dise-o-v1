import { useEffect, useRef, useState } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import Button from '../../components/Button.jsx'

const DURATIONS = { work: 25 * 60, short: 5 * 60, long: 15 * 60 }
const LABELS = [
  { value: 'work', label: 'Concentración' },
  { value: 'short', label: 'Descanso' },
  { value: 'long', label: 'Descanso largo' },
]

function fmt(s) {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

export default function Pomodoro() {
  const [mode, setMode] = useState('work')
  const [left, setLeft] = useState(DURATIONS.work)
  const [running, setRunning] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    if (!running) return
    timer.current = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          setRunning(false)
          return 0
        }
        return l - 1
      })
    }, 1000)
    return () => clearInterval(timer.current)
  }, [running])

  function changeMode(m) {
    setMode(m)
    setLeft(DURATIONS[m])
    setRunning(false)
  }
  function reset() {
    setLeft(DURATIONS[mode])
    setRunning(false)
  }

  const pct = Math.round((1 - left / DURATIONS[mode]) * 100)

  return (
    <div className="mx-auto max-w-md">
      <Panel title="Pomodoro" desc="Para sprints de diseño.">
        <div className="flex flex-col items-center gap-6 py-4">
          <Segmented ariaLabel="Modo" size="sm" options={LABELS} value={mode} onChange={changeMode} />
          <div className="value text-7xl font-semibold tabular-nums text-ink">{fmt(left)}</div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-2">
            <span className="block h-full rounded-full bg-accent transition-[width] duration-1000 ease-linear" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex gap-2">
            <Button variant="primary" onClick={() => setRunning((r) => !r)}>
              {running ? <Pause size={16} strokeWidth={2} /> : <Play size={16} strokeWidth={2} />}
              {running ? 'Pausar' : 'Iniciar'}
            </Button>
            <Button variant="secondary" onClick={reset}>
              <RotateCcw size={16} strokeWidth={2} />
              Reiniciar
            </Button>
          </div>
        </div>
      </Panel>
    </div>
  )
}
