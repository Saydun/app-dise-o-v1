import { Panel } from '../../components/ui/Panel.jsx'
import Copyable from '../../components/ui/Copyable.jsx'
import { SOCIAL_SIZES } from '../../lib/data/social.js'

export default function SocialSizes() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {SOCIAL_SIZES.map((p) => (
        <Panel key={p.platform} title={p.platform} bodyClass="p-0">
          <ul className="divide-y divide-line">
            {p.items.map((it) => (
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
