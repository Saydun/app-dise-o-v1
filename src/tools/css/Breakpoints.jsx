import { Panel } from '../../components/ui/Panel.jsx'
import Copyable from '../../components/ui/Copyable.jsx'

const SETS = [
  {
    name: 'Tailwind CSS',
    items: [
      { k: 'sm', v: 640 },
      { k: 'md', v: 768 },
      { k: 'lg', v: 1024 },
      { k: 'xl', v: 1280 },
      { k: '2xl', v: 1536 },
    ],
  },
  {
    name: 'Bootstrap 5',
    items: [
      { k: 'sm', v: 576 },
      { k: 'md', v: 768 },
      { k: 'lg', v: 992 },
      { k: 'xl', v: 1200 },
      { k: 'xxl', v: 1400 },
    ],
  },
]

export default function Breakpoints() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {SETS.map((set) => (
        <Panel key={set.name} title={set.name} bodyClass="p-0">
          <ul className="divide-y divide-line">
            {set.items.map((b) => (
              <li key={b.k} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="flex items-baseline gap-2">
                  <span className="text-sm font-medium text-ink">{b.k}</span>
                  <span className="value text-xs text-ink-faint">{b.v}px</span>
                </span>
                <Copyable value={`@media (min-width: ${b.v}px) {  }`} display={`min-width: ${b.v}px`} />
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </div>
  )
}
