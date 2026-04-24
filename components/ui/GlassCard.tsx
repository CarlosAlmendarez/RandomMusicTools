import type { HTMLAttributes } from 'react'

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function GlassCard({ children, className = '', style, ...rest }: Props) {
  return (
    <div className={`glass ${className}`} style={style} {...rest}>
      {children}
    </div>
  )
}
