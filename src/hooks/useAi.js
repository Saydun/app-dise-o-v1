import { useState } from 'react'

// Wraps an async AI call with loading + friendly error state.
export function useAi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function run(fn) {
    setLoading(true)
    setError('')
    try {
      return await fn()
    } catch (e) {
      setError(e?.code === 'no-key' ? 'Configura tu API key de Claude en Ajustes.' : e?.message || 'Algo falló')
      return null
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, run }
}
