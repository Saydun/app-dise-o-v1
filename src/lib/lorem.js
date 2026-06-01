const LATIN = `lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum`.split(' ')

const SPANISH = `el diseño no es solo cómo se ve sino cómo funciona la tipografía da voz al texto y el color organiza la mirada cada espacio en blanco respira y guía al lector una buena retícula sostiene la composición sin que se note el contraste decide qué se lee primero la jerarquía ordena las ideas y el ritmo marca el paso la coherencia genera confianza y el detalle define la calidad`.split(' ')

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function sentence(words, len) {
  const out = []
  for (let i = 0; i < len; i++) out.push(words[Math.floor(Math.random() * words.length)])
  return cap(out.join(' ')) + '.'
}

function paragraph(words, sentences = 4) {
  const out = []
  for (let i = 0; i < sentences; i++) out.push(sentence(words, 6 + Math.floor(Math.random() * 9)))
  return out.join(' ')
}

export function generateLorem({ lang = 'latin', mode = 'paragraphs', count = 3 }) {
  const words = lang === 'es' ? SPANISH : LATIN
  if (mode === 'words') {
    const out = []
    for (let i = 0; i < count; i++) out.push(words[Math.floor(Math.random() * words.length)])
    return cap(out.join(' ')) + '.'
  }
  if (mode === 'list') {
    return Array.from({ length: count }, () => '• ' + sentence(words, 4 + Math.floor(Math.random() * 4))).join('\n')
  }
  const first = lang === 'es' ? paragraph(words) : 'Lorem ipsum dolor sit amet, ' + paragraph(words)
  const rest = Array.from({ length: Math.max(0, count - 1) }, () => paragraph(words))
  return [first, ...rest].join('\n\n')
}
