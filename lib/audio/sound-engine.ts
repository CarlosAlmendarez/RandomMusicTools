'use client'

// Web Audio API singleton — mismo patrón que el sound-engine.js original pero en TypeScript.
// Se inicializa en la primera interacción del usuario (requisito de Chrome/Safari/iOS).

type InstrumentCache = Record<string, AudioBuffer[]>

class SoundEngine {
  private ctx: AudioContext | null = null
  private instrumentCache: InstrumentCache = {}

  /** Inicializa / reanuda el AudioContext. Llamar en un evento de usuario. */
  async start(): Promise<AudioContext> {
    if (!this.ctx) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new Ctx()
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume()
    return this.ctx
  }

  get audioContext(): AudioContext | null {
    return this.ctx
  }

  /** Reproduce un buffer de audio en el tiempo dado (default: ahora). */
  playBuffer(buffer: AudioBuffer, when = 0, options?: { gain?: number }) {
    if (!this.ctx) return
    const src = this.ctx.createBufferSource()
    src.buffer = buffer
    if (options?.gain !== undefined) {
      const g = this.ctx.createGain()
      g.gain.value = options.gain
      src.connect(g).connect(this.ctx.destination)
    } else {
      src.connect(this.ctx.destination)
    }
    src.start(when)
  }

  /** Click de metrónomo usando oscilador nativo (baja latencia). */
  click(delaySeconds = 0, isAccent = false) {
    if (!this.ctx) return
    const t = this.ctx.currentTime + delaySeconds
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.frequency.value = isAccent ? 1000 : 600
    gain.gain.setValueAtTime(isAccent ? 1.0 : 0.6, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04)
    osc.start(t)
    osc.stop(t + 0.05)
  }

  /** Síntesis de bombo (kick) sin samples externos. */
  kick(when: number) {
    if (!this.ctx) return
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.connect(gain)
    gain.connect(this.ctx.destination)
    osc.frequency.setValueAtTime(160, when)
    osc.frequency.exponentialRampToValueAtTime(0.001, when + 0.45)
    gain.gain.setValueAtTime(1.2, when)
    gain.gain.exponentialRampToValueAtTime(0.001, when + 0.45)
    osc.start(when)
    osc.stop(when + 0.5)
  }

  /** Síntesis de caja (snare) con ruido blanco filtrado. */
  snare(when: number) {
    if (!this.ctx) return
    const bufLen = Math.floor(this.ctx.sampleRate * 0.18)
    const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1

    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 4000
    const gain = this.ctx.createGain()
    src.connect(filter).connect(gain).connect(this.ctx.destination)
    gain.gain.setValueAtTime(0.85, when)
    gain.gain.exponentialRampToValueAtTime(0.001, when + 0.18)
    src.start(when)
    src.stop(when + 0.2)
  }

  /** Hi-hat cerrado / abierto. */
  hihat(when: number, open = false) {
    if (!this.ctx) return
    const dur = open ? 0.45 : 0.045
    const bufLen = Math.floor(this.ctx.sampleRate * dur)
    const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1

    const src = this.ctx.createBufferSource()
    src.buffer = buf
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.value = 9000
    const gain = this.ctx.createGain()
    src.connect(filter).connect(gain).connect(this.ctx.destination)
    gain.gain.setValueAtTime(open ? 0.45 : 0.55, when)
    gain.gain.exponentialRampToValueAtTime(0.001, when + dur)
    src.start(when)
    src.stop(when + dur + 0.01)
  }
}

// Exportar la instancia singleton
export const soundEngine = new SoundEngine()
