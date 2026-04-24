export default function Loading() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '40vh', color: 'var(--text-muted)' }}>
      <div className="pulse-glow" style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--accent-glow)', border: '2px solid var(--accent)' }} />
    </div>
  )
}
