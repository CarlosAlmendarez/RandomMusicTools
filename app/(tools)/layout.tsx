import Link from 'next/link'

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div style={{ marginBottom: '0.5rem' }}>
        <Link href="/" className="page-back">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
          Todas las herramientas
        </Link>
      </div>
      {children}
    </div>
  )
}
