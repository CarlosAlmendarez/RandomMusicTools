'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signIn, signOut } from 'next-auth/react'
import { useTheme } from '@/components/ui/ThemeProvider'
import { NAV_ITEMS } from './navItems'

export function Sidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()
  const { theme, cycleTheme } = useTheme()

  const stringItems = NAV_ITEMS.filter(n => n.group === 'strings')
  const theoryItems = NAV_ITEMS.filter(n => n.group === 'theory')

  return (
    <aside className="shell-sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="2"/>
          <path d="M8 14 Q11 8 14 14 Q17 20 20 14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
        <span>Random Music</span>
      </div>

      <nav className="sidebar-nav">
        {/* Home */}
        <Link href="/" className={`sidebar-link ${pathname === '/' ? 'active' : ''}`}>
          <HomeIcon /> Inicio
        </Link>

        {/* Instrumentos */}
        <div className="sidebar-section-title">Instrumentos</div>
        {stringItems.map(item => (
          <Link
            key={item.id}
            href={item.href}
            className={`sidebar-link ${pathname === item.href ? 'active' : ''}`}
          >
            <NavIcon id={item.icon} />
            {item.label}
          </Link>
        ))}

        {/* Teoría */}
        <div className="sidebar-section-title">Teoría</div>
        {theoryItems.map(item => (
          <Link
            key={item.id}
            href={item.href}
            className={`sidebar-link ${pathname === item.href ? 'active' : ''}`}
          >
            <NavIcon id={item.icon} />
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <button
          onClick={cycleTheme}
          className="btn-ghost"
          style={{ width: '100%', marginBottom: '0.5rem', fontSize: '0.8rem' }}
          title="Cambiar tema"
        >
          Tema: {theme}
        </button>
        {session ? (
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <div style={{ marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {session.user?.name ?? session.user?.email}
            </div>
            <button className="btn-ghost" style={{ width: '100%', fontSize: '0.8rem' }} onClick={() => signOut()}>
              Cerrar sesión
            </button>
          </div>
        ) : (
          <button className="btn-primary" style={{ width: '100%', fontSize: '0.8rem' }} onClick={() => signIn()}>
            Iniciar sesión
          </button>
        )}
      </div>
    </aside>
  )
}

function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  )
}

function NavIcon({ id }: { id: string }) {
  const icons: Record<string, React.ReactNode> = {
    tuner: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="3" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M12 12 L16 8"/></svg>,
    guitar: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 3h6M12 3v4M8 21l8-18M4 21h16"/></svg>,
    uke: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="15" rx="5" ry="6"/><line x1="12" y1="3" x2="12" y2="9"/></svg>,
    bass: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 21l14-18"/><path d="M5 3l14 18"/></svg>,
    piano: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="1"/><line x1="7" y1="4" x2="7" y2="14"/><line x1="12" y1="4" x2="12" y2="14"/><line x1="17" y1="4" x2="17" y2="14"/></svg>,
    scale: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 18h18M3 12l3-6 3 3 3-6 3 3 3-6"/></svg>,
    metro: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 20 20 4 20"/><line x1="12" y1="7" x2="16" y2="13"/></svg>,
    drum: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="9" rx="9" ry="3"/><path d="M3 9v6c0 1.7 4 3 9 3s9-1.3 9-3V9"/></svg>,
    chord: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M9 9h6M9 12h6M9 15h6"/></svg>,
    circle: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>,
    arrow: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 16l5-5 5 5M7 8l5 5 5-5"/></svg>,
    ear: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 12c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6H9a3 3 0 010-6h3"/></svg>,
    mic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="3" width="6" height="10" rx="3"/><path d="M5 10a7 7 0 0014 0M12 20v-3"/></svg>,
  }
  return <>{icons[id] ?? null}</>
}
