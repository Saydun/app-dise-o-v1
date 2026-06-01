import { useState } from 'react'
import { ToolColumns, Panel } from '../../components/ui/Panel.jsx'
import Field from '../../components/ui/Field.jsx'
import { Segmented } from '../../components/ui/inputs.jsx'
import CodeBlock from '../../components/ui/CodeBlock.jsx'

const SPINNERS = {
  aro: {
    css: `.spinner {\n  width: 36px; height: 36px;\n  border: 3px solid var(--border);\n  border-top-color: var(--accent);\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin { to { transform: rotate(360deg) } }`,
    el: <div className="size-9 animate-spin rounded-full border-[3px] border-line border-t-accent" />,
  },
  puntos: {
    css: `.dots { display: inline-flex; gap: 6px }\n.dots span {\n  width: 8px; height: 8px; border-radius: 50%;\n  background: var(--accent);\n  animation: bounce 0.6s ease-in-out infinite;\n}\n.dots span:nth-child(2) { animation-delay: 0.12s }\n.dots span:nth-child(3) { animation-delay: 0.24s }\n@keyframes bounce { 0%,100% { opacity: 0.3 } 50% { opacity: 1 } }`,
    el: (
      <div className="inline-flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-accent" style={{ animation: `filo-dot 0.6s ease-in-out ${i * 0.12}s infinite` }} />
        ))}
      </div>
    ),
  },
  barra: {
    css: `.bar {\n  width: 120px; height: 4px; border-radius: 99px;\n  background: var(--surface-2); overflow: hidden;\n}\n.bar::after {\n  content: ''; display: block; height: 100%; width: 40%;\n  background: var(--accent); border-radius: 99px;\n  animation: slide 1s ease-in-out infinite;\n}\n@keyframes slide { 0% { transform: translateX(-100%) } 100% { transform: translateX(320%) } }`,
    el: (
      <div className="h-1 w-32 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full w-2/5 rounded-full bg-accent" style={{ animation: 'filo-bar 1s ease-in-out infinite' }} />
      </div>
    ),
  },
}

export default function Spinners() {
  const [type, setType] = useState('aro')
  const s = SPINNERS[type]

  return (
    <ToolColumns
      controls={
        <Panel title="Loader">
          <Field label="Tipo"><Segmented ariaLabel="Tipo" options={Object.keys(SPINNERS).map((k) => ({ value: k, label: k }))} value={type} onChange={setType} /></Field>
        </Panel>
      }
      result={
        <>
          <Panel title="Vista previa" bodyClass="grid min-h-32 place-items-center p-8">{s.el}</Panel>
          <CodeBlock label="CSS" code={s.css} />
          <style>{`@keyframes filo-dot { 0%,100% { opacity: 0.3 } 50% { opacity: 1 } } @keyframes filo-bar { 0% { transform: translateX(-100%) } 100% { transform: translateX(320%) } }`}</style>
        </>
      }
    />
  )
}
