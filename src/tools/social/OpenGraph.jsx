import { useState } from 'react'
import { Globe } from 'lucide-react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { TextInput } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

export default function OpenGraph() {
  const [title, setTitle] = useState('FILO — Navaja suiza del diseño')
  const [desc, setDesc] = useState('Color, tipografía, CSS, print, imagen y marca en una sola app.')
  const [url, setUrl] = useState('https://filo.app')
  const [image, setImage] = useState('')

  let host = url
  try {
    host = new URL(url).hostname
  } catch {
    /* keep raw */
  }

  const tags = `<meta property="og:title" content="${title}" />
<meta property="og:description" content="${desc}" />
<meta property="og:url" content="${url}" />
<meta property="og:type" content="website" />${image ? `\n<meta property="og:image" content="${image}" />` : ''}
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${desc}" />${image ? `\n<meta name="twitter:image" content="${image}" />` : ''}`

  return (
    <ToolColumns
      controls={
        <Panel title="Open Graph">
          <div className="flex flex-col gap-4">
            <Field label="Título">{(id) => <TextInput id={id} value={title} onChange={(e) => setTitle(e.target.value)} />}</Field>
            <Field label="Descripción">{(id) => <TextInput id={id} value={desc} onChange={(e) => setDesc(e.target.value)} />}</Field>
            <Field label="URL">{(id) => <TextInput id={id} value={url} onChange={(e) => setUrl(e.target.value)} mono />}</Field>
            <Field label="Imagen (URL)" hint="1200×630 px recomendado.">{(id) => <TextInput id={id} value={image} onChange={(e) => setImage(e.target.value)} mono />}</Field>
          </div>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="p-4">
            <div className="overflow-hidden rounded-lg border border-line">
              <div className="grid aspect-[1200/630] place-items-center bg-surface-2 text-ink-faint">
                {image ? <img src={image} alt="" className="size-full object-cover" /> : <Globe size={32} strokeWidth={1.5} />}
              </div>
              <div className="bg-bg p-3">
                <p className="text-2xs uppercase tracking-wide text-ink-faint">{host}</p>
                <p className="mt-0.5 line-clamp-1 text-sm font-semibold text-ink">{title}</p>
                <p className="mt-0.5 line-clamp-2 text-xs text-ink-soft">{desc}</p>
              </div>
            </div>
          </Panel>
          <CodeBlock label="Meta tags" code={tags} />
        </>
      }
    />
  )
}
