export type Theme = 'neon' | 'minimal' | 'amber'

export type Instrument = 'guitar' | 'piano' | 'ukulele' | 'bass'

export type NoteRoot = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B'

export type ChordType = 'major' | 'minor' | '7' | 'm7' | 'maj7' | 'sus2' | 'sus4'

export type DrumKit = 'rock' | 'funk' | 'jazz' | 'latin' | 'reggae' | 'metal' | 'pop'

export type DrumTrack = 'kick' | 'snare' | 'hihat' | 'openhat'

export interface DrumConfigData {
  bpm: number
  kit: DrumKit
  pattern: Record<DrumTrack, boolean[]> | null
}

export interface FavoriteChordData {
  id: string
  instrument: Instrument
  root: NoteRoot
  chordType: ChordType
  createdAt: Date
}

export interface ChordStep {
  root: NoteRoot
  type: ChordType
  duration: number
}

export interface CustomProgressionData {
  id: string
  name: string
  key: string
  chords: ChordStep[]
  tempo: number
}

export interface NavItem {
  id: string
  label: string
  href: string
  icon: string
  group: 'home' | 'strings' | 'theory'
}
