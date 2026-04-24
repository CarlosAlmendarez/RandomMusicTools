import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Herramientas Musicales' }

const STRING_TOOLS = [
  { id: 'afinador',         label: 'Afinador',         href: '/afinador',         emoji: '🎵', desc: 'Afina con precisión' },
  { id: 'acordes-guitarra', label: 'Acordes Guitarra',  href: '/acordes-guitarra', emoji: '🎸', desc: 'Diagramas + audio' },
  { id: 'acordes-ukulele',  label: 'Acordes Ukulele',   href: '/acordes-ukulele',  emoji: '🪕', desc: 'Los 4 trastes' },
  { id: 'acordes-bajo',     label: 'Acordes Bajo',      href: '/acordes-bajo',     emoji: '🎵', desc: 'Bajo eléctrico' },
  { id: 'acordes-piano',    label: 'Acordes Piano',     href: '/acordes-piano',    emoji: '🎹', desc: 'Teclado interactivo' },
]

const THEORY_TOOLS = [
  { id: 'escalas',           label: 'Escalas',            href: '/escalas',               emoji: '📐', desc: '9 modos + piano' },
  { id: 'metronomo',         label: 'Metrónomo',           href: '/metronomo',             emoji: '⏱️', desc: 'Tap tempo + compases' },
  { id: 'groove',            label: 'Groove / Drum',       href: '/groove',                emoji: '🥁', desc: '7 géneros + secuenciador' },
  { id: 'progresiones',      label: 'Progresiones',        href: '/progresiones',          emoji: '🎼', desc: '50+ progresiones' },
  { id: 'quinta',            label: 'Círculo de Quintas',  href: '/quinta',                emoji: '⭕', desc: 'Tonalidades y relativos' },
  { id: 'transponer',        label: 'Transponer',          href: '/transponer',            emoji: '🔀', desc: 'Cambia de tonalidad' },
  { id: 'entrenamiento',     label: 'Entrenamiento',       href: '/entrenamiento-auditivo',emoji: '👂', desc: 'Nota, intervalo, acorde' },
  { id: 'vocalizer',         label: 'Vocalizer',           href: '/vocalizer',             emoji: '🎤', desc: 'Ejercicios vocales' },
]

export default function HomePage() {
  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.35rem' }}>
          Herramientas Musicales
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          13 herramientas para aprender, practicar y crear música.
        </p>
      </div>

      {/* Featured — Vocalizer */}
      <Link href="/vocalizer" className="featured-card" style={{ display: 'block', marginBottom: '2.5rem' }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent)', display: 'block', marginBottom: 8 }}>
            Destacado
          </span>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 900, marginBottom: '0.5rem' }}>
            🎤 Vocalizer
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 400 }}>
            Ejercicios vocales con 6 rangos de voz, 5 patrones de ejercicio y BPM configurable. El entrenador vocal en tu navegador.
          </p>
          <span className="btn-primary" style={{ display: 'inline-flex', marginTop: '1.25rem' }}>
            Abrir herramienta →
          </span>
        </div>
      </Link>

      {/* Instrumentos de cuerda */}
      <section className="home-section">
        <div className="home-section-title">Instrumentos de cuerda</div>
        <div className="tools-grid">
          {STRING_TOOLS.map(tool => (
            <Link key={tool.id} href={tool.href} className="tool-card">
              <div className="tool-card-icon" style={{ fontSize: '1.25rem' }}>{tool.emoji}</div>
              <div className="tool-card-title">{tool.label}</div>
              <div className="tool-card-desc">{tool.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Teoría musical */}
      <section className="home-section">
        <div className="home-section-title">Teoría musical</div>
        <div className="tools-grid">
          {THEORY_TOOLS.map(tool => (
            <Link key={tool.id} href={tool.href} className="tool-card">
              <div className="tool-card-icon" style={{ fontSize: '1.25rem' }}>{tool.emoji}</div>
              <div className="tool-card-title">{tool.label}</div>
              <div className="tool-card-desc">{tool.desc}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
