'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const BOTTOM_ITEMS = [
  { href: '/',         label: 'Inicio',       icon: '🏠' },
  { href: '/afinador', label: 'Afinador',      icon: '🎵' },
  { href: '/metronomo',label: 'Metrónomo',     icon: '🥁' },
  { href: '/groove',   label: 'Groove',        icon: '🎛️' },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="shell-bottom-nav">
      {BOTTOM_ITEMS.map(item => {
        const active = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              padding: '0.25rem 1rem',
              fontSize: '0.65rem',
              color: active ? 'var(--accent)' : 'var(--text-muted)',
              fontWeight: active ? 600 : 400,
              transition: 'color 0.15s',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
