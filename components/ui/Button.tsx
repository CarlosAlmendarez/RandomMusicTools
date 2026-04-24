import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'ghost' | 'icon'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: React.ReactNode
}

export function Button({ variant = 'ghost', children, className = '', ...rest }: Props) {
  const cls = variant === 'primary' ? 'btn-primary' : variant === 'icon' ? 'btn-icon' : 'btn-ghost'
  return (
    <button className={`${cls} ${className}`} {...rest}>
      {children}
    </button>
  )
}
