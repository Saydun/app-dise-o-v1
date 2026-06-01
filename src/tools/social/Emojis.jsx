import { useState } from 'react'
import { Search } from 'lucide-react'
import { Panel } from '../../components/ui/Panel.jsx'
import { cn } from '../../lib/cn.js'

// Curated set with Spanish keywords for search.
const EMOJIS = [
  ['😀', 'cara sonrisa feliz'], ['😂', 'risa lagrimas'], ['🥰', 'amor caras corazones'], ['😎', 'guay gafas sol'],
  ['🤔', 'pensar duda'], ['😴', 'dormir sueño'], ['😭', 'llorar triste'], ['😡', 'enfado ira'],
  ['👍', 'ok bien pulgar'], ['👎', 'mal pulgar abajo'], ['👏', 'aplauso'], ['🙌', 'celebrar manos'],
  ['🙏', 'gracias rezar'], ['💪', 'fuerza musculo'], ['👋', 'hola adios saludo'], ['✌️', 'paz victoria'],
  ['❤️', 'corazon amor rojo'], ['🧡', 'corazon naranja'], ['💛', 'corazon amarillo'], ['💚', 'corazon verde'],
  ['💙', 'corazon azul'], ['💜', 'corazon morado'], ['🖤', 'corazon negro'], ['💔', 'corazon roto'],
  ['✨', 'brillo magia destello'], ['⭐', 'estrella'], ['🔥', 'fuego fire'], ['💥', 'explosion boom'],
  ['🎉', 'fiesta celebrar confeti'], ['🎊', 'fiesta bola'], ['🚀', 'cohete lanzamiento'], ['💡', 'idea bombilla'],
  ['✅', 'check ok hecho'], ['❌', 'error cruz no'], ['⚠️', 'aviso advertencia'], ['❓', 'pregunta duda'],
  ['❗', 'exclamacion importante'], ['💯', 'cien perfecto'], ['🔔', 'campana aviso'], ['🔒', 'candado seguridad'],
  ['📌', 'pin chincheta'], ['📎', 'clip adjunto'], ['📂', 'carpeta archivo'], ['📅', 'calendario fecha'],
  ['📈', 'grafico subida crecimiento'], ['📉', 'grafico bajada'], ['💰', 'dinero saco'], ['💳', 'tarjeta pago'],
  ['🎨', 'arte diseño paleta'], ['🖌️', 'pincel pintar'], ['✏️', 'lapiz editar'], ['📝', 'nota escribir'],
  ['📷', 'camara foto'], ['🎥', 'video camara cine'], ['🎵', 'musica nota'], ['🔍', 'buscar lupa'],
  ['💻', 'ordenador portatil'], ['📱', 'movil telefono'], ['🌐', 'web mundo globo'], ['⚙️', 'ajustes engranaje'],
  ['🛠️', 'herramientas'], ['🧩', 'pieza puzzle'], ['📦', 'caja paquete'], ['🏷️', 'etiqueta precio'],
  ['☕', 'cafe taza'], ['🍕', 'pizza comida'], ['🌟', 'estrella brillante'], ['🌈', 'arcoiris'],
  ['☀️', 'sol dia'], ['🌙', 'luna noche'], ['☁️', 'nube'], ['❄️', 'nieve frio copo'],
  ['🐶', 'perro animal'], ['🐱', 'gato animal'], ['🦊', 'zorro'], ['🐢', 'tortuga'],
  ['🌿', 'planta hoja verde'], ['🌸', 'flor primavera'], ['🍂', 'otoño hojas'], ['🎯', 'diana objetivo'],
]

export default function Emojis() {
  const [q, setQ] = useState('')
  const [copied, setCopied] = useState(null)
  const norm = (s) => s.toLowerCase()
  const list = q.trim() ? EMOJIS.filter(([, k]) => norm(k).includes(norm(q))) : EMOJIS

  function copy(e) {
    navigator.clipboard?.writeText(e)
    setCopied(e)
    setTimeout(() => setCopied((c) => (c === e ? null : c)), 900)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3">
        <Search size={16} className="text-ink-faint" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar emoji (fuego, idea, corazón…)"
          className="h-10 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
        />
      </div>
      <Panel bodyClass="p-3">
        {list.length === 0 ? (
          <p className="px-2 py-6 text-center text-sm text-ink-faint">Sin emojis para “{q}”.</p>
        ) : (
          <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-10">
            {list.map(([e]) => (
              <button
                key={e}
                type="button"
                onClick={() => copy(e)}
                title="Copiar"
                className={cn('grid aspect-square place-items-center rounded-md text-2xl transition-colors', copied === e ? 'bg-accent-wash' : 'hover:bg-surface')}
              >
                {e}
              </button>
            ))}
          </div>
        )}
      </Panel>
    </div>
  )
}
