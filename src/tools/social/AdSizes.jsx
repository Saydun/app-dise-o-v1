import { Panel } from '../../components/ui/Panel.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { AD_SIZES } from '../../lib/data/social.js'

export default function AdSizes() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {AD_SIZES.map((g) => (
        <Panel key={g.group} title={g.group} bodyClass="p-0">
          <ul className="divide-y divide-line">
            {g.items.map((it) => (
              <li key={it.name} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <span className="min-w-0 truncate text-sm text-ink">{it.name}</span>
                <Copyable value={`${it.w}x${it.h}`} display={`${it.w}×${it.h}`} />
              </li>
            ))}
          </ul>
        </Panel>
      ))}
    </div>
  )
}
