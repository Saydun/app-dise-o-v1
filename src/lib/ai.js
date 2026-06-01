import { useUIStore } from '../store/useUIStore.js'

const ENDPOINT = 'https://api.anthropic.com/v1/messages'

export class NoKeyError extends Error {
  constructor() {
    super('Falta la API key')
    this.code = 'no-key'
  }
}

function getConfig() {
  const { apiKey, aiModel } = useUIStore.getState()
  if (!apiKey) throw new NoKeyError()
  return { apiKey, model: aiModel }
}

// Low-level call. `content` is an Anthropic content array (text and/or image
// blocks). Returns the concatenated text of the response.
async function call({ system, content, maxTokens = 1024 }) {
  const { apiKey, model } = getConfig()
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      // Required to call the API directly from a browser.
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model,
      max_tokens: maxTokens,
      ...(system ? { system } : {}),
      messages: [{ role: 'user', content }],
    }),
  })
  if (!res.ok) {
    let detail = ''
    try {
      const j = await res.json()
      detail = j?.error?.message || ''
    } catch {
      /* ignore */
    }
    throw new Error(detail || `Error ${res.status} de la API`)
  }
  const data = await res.json()
  return (data.content || [])
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .trim()
}

export function askText({ system, prompt, maxTokens }) {
  return call({ system, content: [{ type: 'text', text: prompt }], maxTokens })
}

// dataUrl like "data:image/png;base64,...."
export function askWithImage({ system, prompt, dataUrl, maxTokens }) {
  const m = /^data:(image\/[a-z+]+);base64,(.*)$/i.exec(dataUrl || '')
  const blocks = [{ type: 'text', text: prompt }]
  if (m) {
    blocks.unshift({
      type: 'image',
      source: { type: 'base64', media_type: m[1], data: m[2] },
    })
  }
  return call({ system, content: blocks, maxTokens })
}

// Pull the first JSON value out of a model response (handles ```json fences).
export function extractJson(text) {
  if (!text) return null
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const body = fence ? fence[1] : text
  const start = body.search(/[[{]/)
  if (start === -1) return null
  const slice = body.slice(start)
  try {
    return JSON.parse(slice)
  } catch {
    // Try trimming to the last bracket.
    const end = Math.max(slice.lastIndexOf(']'), slice.lastIndexOf('}'))
    if (end > 0) {
      try {
        return JSON.parse(slice.slice(0, end + 1))
      } catch {
        return null
      }
    }
    return null
  }
}

export function hasKey() {
  return Boolean(useUIStore.getState().apiKey)
}
