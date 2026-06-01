// Lightweight fuzzy matcher for the command palette. Subsequence match with
// a score that rewards contiguous runs, word-boundary hits, and early matches.
// No dependency; fast enough for a few hundred entries on every keystroke.

const COMBINING_MARKS = /[̀-ͯ]/g

function normalize(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(COMBINING_MARKS, '') // strip accents: "tipografia" matches "tipografía"
}

export function fuzzyScore(query, text) {
  const q = normalize(query)
  const t = normalize(text)
  if (!q) return 0
  if (q === t) return 1000
  if (t.startsWith(q)) return 800 - t.length
  const idx = t.indexOf(q)
  if (idx >= 0) return 600 - idx - t.length * 0.1

  // Subsequence scan.
  let score = 0
  let ti = 0
  let run = 0
  let matched = 0
  for (let qi = 0; qi < q.length; qi++) {
    const ch = q[qi]
    let found = -1
    for (let j = ti; j < t.length; j++) {
      if (t[j] === ch) {
        found = j
        break
      }
    }
    if (found === -1) return -1 // a query char is missing: no match
    matched++
    // bonus for matching at a word boundary
    if (found === 0 || t[found - 1] === ' ' || t[found - 1] === '-' || t[found - 1] === '/') {
      score += 10
    }
    run = found === ti ? run + 1 : 0
    score += run * 4 // contiguous run bonus
    score += Math.max(0, 6 - found * 0.05) // earlier is better
    ti = found + 1
  }
  return matched === q.length ? score : -1
}

// Rank items by best score across the provided fields. Returns matches sorted
// high-to-low. With an empty query, returns items in their original order.
export function fuzzySearch(query, items, fields) {
  if (!query.trim()) return items.map((item) => ({ item, score: 0 }))
  const out = []
  for (const item of items) {
    let best = -1
    for (const f of fields) {
      const v = item[f]
      if (!v) continue
      const s = fuzzyScore(query, String(v))
      if (s > best) best = s
    }
    if (best >= 0) out.push({ item, score: best })
  }
  out.sort((a, b) => b.score - a.score)
  return out
}
