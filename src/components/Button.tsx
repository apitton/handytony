import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'white' | 'outline'

const styles: Record<Variant, string> = {
  primary:
    'bg-brand-500 text-white shadow-sm hover:bg-brand-600 focus-visible:outline-brand-600',
  secondary:
    'bg-ink-900 text-white shadow-sm hover:bg-ink-800 focus-visible:outline-ink-900',
  white:
    'bg-white text-ink-900 shadow-sm hover:bg-ink-100 focus-visible:outline-white',
  outline:
    'border border-white/60 text-white hover:bg-white/10 focus-visible:outline-white',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2'

export function Button({
  children,
  href,
  to,
  variant = 'primary',
  className = '',
}: {
  children: ReactNode
  href?: string
  to?: string
  variant?: Variant
  className?: string
}) {
  const cls = `${base} ${styles[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  )
}
