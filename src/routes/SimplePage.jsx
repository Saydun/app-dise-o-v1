import { useState } from 'react'
import { Library, FolderOpen, Sun, Moon, Eye, EyeOff, Check } from 'lucide-react'
import EmptyState from '../components/EmptyState.jsx'
import Button from '../components/Button.jsx'
import { TextInput } from '../components/ui/inputs.jsx'
import { useUIStore, DEFAULT_AI_MODEL } from '../store/useUIStore.js'
import { cn } from '../lib/cn.js'

function AiSettings() {
  const apiKey = useUIStore((s) => s.apiKey)
  const setApiKey = useUIStore((s) => s.setApiKey)
  const aiModel = useUIStore((s) => s.aiModel)
  const setAiModel = useUIStore((s) => s.setAiModel)
  const [show, setShow] = useState(false)

  return (
    <div className="divide-y divide-line overflow-hidden rounded-lg border border-line">
      <div className="px-4 py-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-ink">API key de Claude</p>
          {apiKey && <span className="flex items-center gap-1 text-2xs font-medium text-accent-ink"><Check size={13} strokeWidth={2.5} />Guardada</span>}
        </div>
        <p className="mb-2 text-xs text-ink-faint">Activa el módulo de IA. Se guarda solo en este dispositivo y se envía únicamente a la API de Anthropic.</p>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <TextInput
              type={show ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-…"
              mono
              autoComplete="off"
            />
          </div>
          <button type="button" onClick={() => setShow((s) => !s)} className="grid size-9 shrink-0 place-items-center rounded-md border border-line text-ink-soft hover:bg-surface-2" aria-label={show ? 'Ocultar' : 'Mostrar'}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
          {apiKey && <Button size="md" variant="ghost" onClick={() => setApiKey('')} className="text-ink-faint hover:text-error">Borrar</Button>}
        </div>
      </div>
      <div className="px-4 py-4">
        <p className="text-sm font-medium text-ink">Modelo</p>
        <p className="mb-2 text-xs text-ink-faint">Por defecto {DEFAULT_AI_MODEL}. Cámbialo si quieres otro modelo de Claude.</p>
        <TextInput value={aiModel} onChange={(e) => setAiModel(e.target.value)} mono />
      </div>
    </div>
  )
}

function ThemeChoice() {
  const theme = useUIStore((s) => s.theme)
  const setTheme = useUIStore((s) => s.setTheme)
  const options = [
    { value: 'light', label: 'Claro', icon: Sun },
    { value: 'dark', label: 'Oscuro', icon: Moon },
  ]
  return (
    <div role="radiogroup" aria-label="Tema" className="inline-flex rounded-lg border border-line bg-surface p-1">
      {options.map((o) => {
        const Icon = o.icon
        const active = theme === o.value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setTheme(o.value)}
            className={cn(
              'flex items-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150',
              active ? 'bg-accent-wash text-accent-ink' : 'text-ink-soft hover:text-ink'
            )}
          >
            <Icon size={16} strokeWidth={1.85} />
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

function SettingRow({ label, hint, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
      <div>
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="text-xs text-ink-faint">{hint}</p>
      </div>
      {children}
    </div>
  )
}

export default function SimplePage({ kind, title, lead }) {
  if (kind === 'ajustes') {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 py-8 sm:px-8 sm:py-10">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h1>
        <p className="mt-1 max-w-[60ch] text-sm text-ink-soft">{lead}</p>

        <div className="mt-8 divide-y divide-line overflow-hidden rounded-lg border border-line">
          <SettingRow label="Tema" hint="Claro por defecto. Tu elección se recuerda en este dispositivo.">
            <ThemeChoice />
          </SettingRow>
          <SettingRow label="DPI por defecto" hint="Para las calculadoras de print.">
            <span className="value rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink-faint">
              300 · próximamente
            </span>
          </SettingRow>
          <SettingRow label="Base rem" hint="Para conversores tipográficos.">
            <span className="value rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink-faint">
              16 · próximamente
            </span>
          </SettingRow>
          <SettingRow label="Unidades" hint="mm, cm o pulgadas.">
            <span className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink-faint">
              mm · próximamente
            </span>
          </SettingRow>
        </div>

        <h2 className="mb-3 mt-8 text-2xs font-medium uppercase tracking-wider text-ink-faint">Inteligencia artificial</h2>
        <AiSettings />
      </div>
    )
  }

  const icon = kind === 'proyectos' ? FolderOpen : Library
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-10">
      <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="mt-1 max-w-[60ch] text-sm text-ink-soft">{lead}</p>

      <div className="mt-6 rounded-lg border border-line bg-surface">
        <EmptyState
          icon={icon}
          title={kind === 'proyectos' ? 'Aún no hay proyectos' : 'La biblioteca está vacía'}
          actions={<Button to="/" variant="secondary" size="sm">Explorar herramientas</Button>}
        >
          {kind === 'proyectos'
            ? 'Cuando crees un proyecto, reunirá las paletas, tokens y referencias de ese cliente o campaña. La persistencia local llega con la Fase 2.'
            : 'Cuando guardes una paleta, una escala o un cálculo, aparecerá aquí para reutilizarlo. La persistencia local (IndexedDB) llega con la Fase 2.'}
        </EmptyState>
      </div>
    </div>
  )
}
