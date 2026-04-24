'use client'

import Link from 'next/link'
import { useTheme } from '@/components/ui/ThemeProvider'

export function TopBar() {
  const { cycleTheme } = useTheme()

  return (
    <header className="shell-topbar">
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontFamily: 'var(--font-space, sans-serif)', color: 'var(--accent)' }}>
        <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="2"/>
          <path d="M8 14 Q11 8 14 14 Q17 20 20 14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
        Random Music
      </Link>

      <button
        onClick={cycleTheme}
        className="btn-icon"
        style={{ marginLeft: 'auto' }}
        title="Cambiar tema"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
        </svg>
      </button>
    </header>
  )
}
