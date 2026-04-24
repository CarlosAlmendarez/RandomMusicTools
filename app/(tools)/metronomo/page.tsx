'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { Metadata } from 'next'

// metadata no funciona en 'use client', se exporta desde un generateMetadata en page separada si se necesita.
// Por ahora el título viene del layout raíz.

const SCHEDULE_AHEAD = 0.1   // segundos de lookahead
const LOOK_AHEAD_MS  = 25    // intervalo del scheduler en ms

const TIME_SIGNATURES = [
  { label: '2/4', beats: 2 },
  { label: '3/4', beats: 3 },
  { label: '4/4', beats: 4 },
  { label: '5/4', beats: 5 },
  { label: '6/8', beats: 6 },
  { label: '7/8', beats: 7 },
]

const BPM_PRESETS = [
  { label: 'Larghissimo', bpm: 24 },
  { label: 'Largo',       bpm: 56 },
  { label: 'Adagio',      bpm: 72 },
  { label: 'Andante',     bpm: 92 },
  { label: 'Moderato',    bpm: 108 },
  { label: 'Allegro',     bpm: 140 },
  { label: 'Presto',      bpm: 184 },
  { label: 'Prestissimo', bpm: 220 },
]

export default function MetronomoPage() {
  const [bpm, setBpm]         = useState(120)
  const [sigIdx, setSigIdx]   = useState(2)   // 4/4
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentBeat, setCurrentBeat] = useState(-1)

  const audioCtxRef   = useRef<AudioContext | null>(null)
  const nextNoteRef   = useRef(0)
  const beatRef       = useRef(0)
  const timerRef      = useRef<ReturnType<typeof setInterval> | null>(null)
  const bpmRef        = useRef(bpm)
  const beatsRef      = useRef(TIME_SIGNATURES[sigIdx].beats)
  const tapTimesRef   = useRef<number[]>([])

  useEffect(() => { bpmRef.current  = bpm },                        [bpm])
  useEffect(() => { beatsRef.current = TIME_SIGNATURES[sigIdx].beats }, [sigIdx])

  // Detener si se desmonta
  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current) }, [])

  const click = useCallback((time: number, isAccent: boolean) => {
    const ctx = audioCtxRef.current!
    const osc  = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.frequency.value = isAccent ? 1000 : 600
    gain.gain.setValueAtTime(isAccent ? 1.0 : 0.6, time)
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04)
    osc.start(time)
    osc.stop(time + 0.05)
  }, [])

  const schedule = useCallback(() => {
    const ctx = audioCtxRef.current!
    while (nextNoteRef.current < ctx.currentTime + SCHEDULE_AHEAD) {
      const beat = beatRef.current
      click(nextNoteRef.current, beat === 0)

      // Sincronizar visual con el audio (delay aproximado)
      const delayMs = Math.max(0, (nextNoteRef.current - ctx.currentTime) * 1000)
      setTimeout(() => setCurrentBeat(beat), delayMs)

      nextNoteRef.current += 60 / bpmRef.current
      beatRef.current      = (beat + 1) % beatsRef.current
    }
  }, [click])

  const start = useCallback(async () => {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!audioCtxRef.current) audioCtxRef.current = new Ctx()
    await audioCtxRef.current.resume()

    beatRef.current     = 0
    nextNoteRef.current = audioCtxRef.current.currentTime + 0.05
    timerRef.current    = setInterval(schedule, LOOK_AHEAD_MS)
    setIsPlaying(true)
  }, [schedule])

  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = null
    setIsPlaying(false)
    setCurrentBeat(-1)
  }, [])

  const tap = () => {
    const now = Date.now()
    tapTimesRef.current = [...tapTimesRef.current, now].slice(-5)
    if (tapTimesRef.current.length >= 2) {
      const diffs = tapTimesRef.current.slice(1).map((t, i) => t - tapTimesRef.current[i])
      const avg   = diffs.reduce((a, b) => a + b) / diffs.length
      setBpm(Math.min(240, Math.max(40, Math.round(60000 / avg))))
    }
  }

  const sig   = TIME_SIGNATURES[sigIdx]
  const beats = Array.from({ length: sig.beats }, (_, i) => i)

  return (
    <div className="fade-in" style={{ maxWidth: 520, margin: '0 auto', padding: '0 0.5rem' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem' }}>⏱️ Metrónomo</h1>

      {/* Beat indicator */}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: '2rem' }}>
        {beats.map(i => (
          <div
            key={i}
            className={`beat-dot ${currentBeat === i ? 'active' : ''} ${i === 0 ? 'accent' : ''}`}
          />
        ))}
      </div>

      {/* BPM display */}
      <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
        <div style={{ fontSize: '5rem', fontWeight: 900, fontFamily: 'var(--font-space, sans-serif)', lineHeight: 1 }}>
          {bpm}
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: 4 }}>BPM</div>
      </div>

      {/* Slider */}
      <input
        type="range"
        min={40} max={240}
        value={bpm}
        onChange={e => setBpm(Number(e.target.value))}
        style={{ width: '100%', marginBottom: '1.25rem' }}
      />

      {/* Stepper */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: '1.5rem' }}>
        {([-10, -1, +1, +10] as const).map(delta => (
          <button
            key={delta}
            className="btn-ghost"
            style={{ minWidth: 52 }}
            onClick={() => setBpm(v => Math.min(240, Math.max(40, v + delta)))}
          >
            {delta > 0 ? `+${delta}` : delta}
          </button>
        ))}
      </div>

      {/* Time signature */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {TIME_SIGNATURES.map((s, i) => (
          <button
            key={s.label}
            className={`instrument-pill ${i === sigIdx ? 'active' : ''}`}
            onClick={() => { setSigIdx(i); if (isPlaying) stop() }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: '2rem' }}>
        <button
          className={`btn-primary ${isPlaying ? 'playing' : ''}`}
          style={{ minWidth: 130 }}
          onClick={isPlaying ? stop : start}
        >
          {isPlaying ? '⏹ Detener' : '▶ Iniciar'}
        </button>
        <button className="btn-ghost" onClick={tap}>
          Tap tempo
        </button>
      </div>

      {/* BPM Presets */}
      <div style={{ marginBottom: '0.5rem', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
        Presets
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
        {BPM_PRESETS.map(p => (
          <button
            key={p.label}
            className="glass"
            style={{ padding: '0.6rem 0.5rem', textAlign: 'center', cursor: 'pointer', borderRadius: 'var(--radius-sm)', transition: 'background 0.15s' }}
            onClick={() => setBpm(p.bpm)}
          >
            <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: 2 }}>{p.label}</div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700 }}>{p.bpm}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
