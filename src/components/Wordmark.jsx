import { Link } from 'react-router-dom'

// FILO wordmark. The mark is the "edge" (filo): a clean diagonal cut catching
// the lima light. Display font (Fraunces) appears here and in page titles only,
// never on controls (the Display-that-doesn't-touch-controls rule).
export default function Wordmark({ to = '/' }) {
  return (
    <Link
      to={to}
      className="group flex items-center gap-2.5 rounded-md outline-none focus-visible:outline-2"
      aria-label="FILO, inicio"
    >
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true" className="shrink-0">
        <rect width="32" height="32" rx="7" className="fill-ink" />
        <path d="M9 23 L20 9 H23 L12 23 Z" className="fill-accent" />
        <path d="M9 23 L9 9 H12 L12 23 Z" className="fill-bg" />
      </svg>
      <span className="font-display text-xl font-semibold leading-none tracking-tight text-ink">
        FILO
      </span>
    </Link>
  )
}
