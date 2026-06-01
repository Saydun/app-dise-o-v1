import { useEffect, useState } from 'react'
import { Search } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'
import { GOOGLE_FONTS, FONT_CATEGORIES, loadFont, importLine } from '../../lib/fonts.js'
import { cn } from '../../lib/cn.js'

export default function FontExplorer() {
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const [sample, setSample] = useState('Navaja suiza del diseño')
  const [selected, setSelected] = useState('Fraunces')

  const list = GOOGLE_FONTS.filter((f) => (cat === 'all' || f.cat === cat) && f.name.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    list.slice(0, 30).forEach((f) => loadFont(f.name))
  }, [list])

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-1 items-center gap-2.5 rounded-lg border border-line bg-surface px-3">
          <Search size={16} className="text-ink-faint" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar fuente…" className="h-9 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint" />
        </div>
        <Segmented ariaLabel="Categoría" size="sm" options={FONT_CATEGORIES} value={cat} onChange={setCat} />
      </div>
      <input value={sample} onChange={(e) => setSample(e.target.value)} className="w-full rounded-md border border-line bg-bg px-3 py-2 text-sm text-ink hover:border-line-strong focus-visible:border-accent-ink" placeholder="Texto de muestra" />

      <ul className="flex flex-col gap-2">
        {list.map((f) => (
          <li key={f.name}>
            <button type="button" onClick={() => setSelected(f.name)} className={cn('w-full rounded-lg border px-4 py-3 text-left transition-colors', selected === f.name ? 'border-accent-ink bg-accent-wash' : 'border-line bg-surface hover:bg-surface-2')}>
              <div className="flex items-baseline justify-between">
                <span className="text-2xs uppercase tracking-wide text-ink-faint">{f.name}</span>
                <span className="text-2xs text-ink-faint">{f.cat}</span>
              </div>
              <p className="mt-1 truncate text-2xl text-ink" style={{ fontFamily: `'${f.name}', sans-serif` }}>{sample || f.name}</p>
            </button>
          </li>
        ))}
      </ul>

      {selected && <CodeBlock label={`@import · ${selected}`} code={importLine(selected)} />}
    </div>
  )
}
