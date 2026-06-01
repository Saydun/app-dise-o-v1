import { Link } from 'react-router-dom'
import { cn } from '../lib/cn.js'

const VARIANTS = {
  // Primary: the bright lima fill with dark ink on top. Reserved for the one
  // main action of a view (accent stays scarce).
  primary:
    'bg-accent text-on-accent hover:brightness-[0.96] active:brightness-90',
  secondary:
    'border border-line-strong bg-surface text-ink hover:bg-surface-2 active:bg-surface-2',
  ghost: 'text-ink-soft hover:bg-surface hover:text-ink',
}

const SIZES = {
  sm: 'h-8 gap-1.5 px-3 text-sm',
  md: 'h-9 gap-2 px-4 text-sm',
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  to,
  href,
  className = '',
  children,
  ...props
}) {
  const cls = cn(
    'inline-flex select-none items-center justify-center rounded-md font-medium transition-[filter,background-color,transform] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className
  )

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
