'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { DrumConfigData, DrumKit, DrumTrack } from '@/types'
import { soundEngine } from '@/lib/audio/sound-engine'

const STEPS  = 16
const TRACKS: { id: DrumTrack; label: string }[] = [
  { id: 'kick',    label: 'Bombo' },
  { id: 'snare',   label: 'Caja' },
  { id: 'hihat',   label: 'Hihat' },
  { id: 'openhat', label: 'Open HH' },
]

const GENRE_PATTERNS: Record<DrumKit, Record<DrumTrack, boolean[]>> = {
  rock: {
    kick:    [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0].map(Boolean),
    snare:   [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0].map(Boolean),
    hihat:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0].map(Boolean),
    openhat: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,1,0].map(Boolean),
  },
  funk: {
    kick:    [1,0,0,1, 0,0,1,0, 0,1,0,0, 1,0,0,0].map(Boolean),
    snare:   [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0].map(Boolean),
    hihat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1].map(Boolean),
    openhat: [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0].map(Boolean),
  },
  jazz: {
    kick:    [1,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,0,0].map(Boolean),
    snare:   [0,0,1,0, 0,0,0,0, 0,0,1,0, 0,0,0,1].map(Boolean),
    hihat:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,1].map(Boolean),
    openhat: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0].map(Boolean),
  },
  latin: {
    kick:    [1,0,0,0, 1,0,0,0, 0,0,1,0, 0,0,0,0].map(Boolean),
    snare:   [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,1,0,0].map(Boolean),
    hihat:   [1,0,1,1, 0,1,1,0, 1,0,1,1, 0,1,1,0].map(Boolean),
    openhat: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0].map(Boolean),
  },
  reggae: {
    kick:    [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0].map(Boolean),
    snare:   [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0].map(Boolean),
    hihat:   [1,0,0,1, 0,0,1,0, 1,0,0,1, 0,0,1,0].map(Boolean),
    openhat: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0].map(Boolean),
  },
  metal: {
    kick:    [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,1].map(Boolean),
    snare:   [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0].map(Boolean),
    hihat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1].map(Boolean),
    openhat: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0].map(Boolean),
  },
  pop: {
    kick:    [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0].map(Boolean),
    snare:   [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0].map(Boolean),
    hihat:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0].map(Boolean),
    openhat: [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,1,0].map(Boolean),
  },
}

const KITS: DrumKit[] = ['rock', 'funk', 'jazz', 'latin', 'reggae', 'metal', 'pop']

interface Props {
  initialConfig: DrumConfigData | null
  isAuthenticated: boolean
}

export function GrooveClient({ initialConfig, isAuthenticated }: Props) {
  const [kit, setKit]       = useState<DrumKit>(initialConfig?.kit ?? 'rock')
  const [bpm, setBpm]       = useState(initialConfig?.bpm ?? 120)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep]  = useState(-1)
  const [saveStatus, setSaveStatus]    = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [pattern, setPattern]          = useState<Record<DrumTrack, boolean[]>>(
    (initialConfig?.pattern as Record<DrumTrack, boolean[]>) ?? GENRE_PATTERNS['rock']
  )

  const audioCtxRef  = useRef<AudioContext | null>(null)
  const stepRef      = useRef(0)
  const nextTimeRef  = useRef(0)
  const timerRef     = useRef<ReturnType<typeof setInterval> | null>(null)
  const bpmRef       = useRef(bpm)
  const patternRef   = useRef(pattern)

  useEffect(() => { bpmRef.current    = bpm },     [bpm])
  useEffect(() => { patternRef.current = pattern }, [pattern])
  useEffect(() => () => { stop() }, [])

  const scheduleStep = useCallback((step: number, time: number) => {
    const pat = patternRef.current
    if (pat.kick[step])    soundEngine.kick(time)
    if (pat.snare[step])   soundEngine.snare(time)
    if (pat.hihat[step])   soundEngine.hihat(time, false)
    if (pat.openhat[step]) soundEngine.hihat(time, true)

    const delayMs = Math.max(0, (time - (audioCtxRef.current?.currentTime ?? 0)) * 1000)
    setTimeout(() => setCurrentStep(step), delayMs)
  }, [])

  const schedule = useCallback(() => {
    const ctx  = audioCtxRef.current!
    const step = 60 / (bpmRef.current * 4) // 16th note duration

    while (nextTimeRef.current < ctx.currentTime + 0.1) {
      scheduleStep(stepRef.current, nextTimeRef.current)
      nextTimeRef.current += step
      stepRef.current      = (stepRef.current + 1) % STEPS
    }
  }, [scheduleStep])

  const start = useCallback(async () => {
    await soundEngine.start()
    audioCtxRef.current = soundEngine.audioContext!
    stepRef.current     = 0
    nextTimeRef.current = audioCtxRef.current.currentTime + 0.05
    timerRef.current    = setInterval(schedule, 25)
    setIsPlaying(true)
  }, [schedule])

  const stop = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = null
    setIsPlaying(false)
    setCurrentStep(-1)
  }, [])

  const loadKit = (newKit: DrumKit) => {
    setKit(newKit)
    setPattern(GENRE_PATTERNS[newKit])
  }

  const toggleStep = (track: DrumTrack, step: number) => {
    setPattern(prev => ({
      ...prev,
      [track]: prev[track].map((v, i) => (i === step ? !v : v)),
    }))
  }

  const saveConfig = async () => {
    if (!isAuthenticated) return
    setSaveStatus('saving')
    try {
      const res = await fetch('/api/drum-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bpm, kit, pattern }),
      })
      setSaveStatus(res.ok ? 'saved' : 'error')
      setTimeout(() => setSaveStatus('idle'), 2500)
    } catch {
      setSaveStatus('error')
      setTimeout(() => setSaveStatus('idle'), 2500)
    }
  }

  return (
    <div className="fade-in" style={{ maxWidth: 680, margin: '0 auto', padding: '0 0.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.75rem', flexWrap: 'wrap' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>🥁 Groove / Drum Machine</h1>
        {isAuthenticated ? (
          <button
            className="btn-ghost"
            style={{ marginLeft: 'auto', fontSize: '0.8rem' }}
            onClick={saveConfig}
            disabled={saveStatus === 'saving'}
          >
            {saveStatus === 'saving' ? 'Guardando…' : saveStatus === 'saved' ? '✓ Guardado' : saveStatus === 'error' ? '✗ Error' : 'Guardar config'}
          </button>
        ) : (
          <span className="badge badge-warning" style={{ marginLeft: 'auto' }}>
            Inicia sesión para guardar
          </span>
        )}
      </div>

      {/* Genre / Kit selector */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {KITS.map(k => (
          <button
            key={k}
            className={`instrument-pill ${k === kit ? 'active' : ''}`}
            onClick={() => loadKit(k)}
            style={{ textTransform: 'capitalize' }}
          >
            {k}
          </button>
        ))}
      </div>

      {/* BPM control */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', minWidth: 60 }}>BPM</span>
        <input
          type="range" min={40} max={220} value={bpm}
          onChange={e => setBpm(Number(e.target.value))}
          style={{ flex: 1 }}
        />
        <span style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-space, sans-serif)', minWidth: 48, textAlign: 'right' }}>
          {bpm}
        </span>
      </div>

      {/* Step sequencer */}
      <div className="step-grid glass" style={{ padding: '1rem', marginBottom: '1.5rem' }}>
        {TRACKS.map(track => (
          <div key={track.id} className="step-row">
            <span className="step-label">{track.label}</span>
            {Array.from({ length: STEPS }, (_, s) => (
              <>
                {s === 8 && <div key={`div-${s}`} className="step-divider" />}
                <button
                  key={s}
                  className={`step-btn ${pattern[track.id][s] ? 'on' : ''} ${currentStep === s && isPlaying ? 'playing' : ''}`}
                  onClick={() => toggleStep(track.id, s)}
                  title={`${track.label} paso ${s + 1}`}
                />
              </>
            ))}
          </div>
        ))}
      </div>

      {/* Transport */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button
          className={`btn-primary ${isPlaying ? 'playing' : ''}`}
          style={{ minWidth: 130 }}
          onClick={isPlaying ? stop : start}
        >
          {isPlaying ? '⏹ Detener' : '▶ Reproducir'}
        </button>
        <button
          className="btn-ghost"
          onClick={() => setPattern(GENRE_PATTERNS[kit])}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
