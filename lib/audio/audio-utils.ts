export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const

export type NoteName = typeof NOTE_NAMES[number]

/** Genera array de notas con octavas: ['C2','C#2',...,'B5'] */
export function getAllNotes(octaveMin = 2, octaveMax = 5): string[] {
  const notes: string[] = []
  for (let oct = octaveMin; oct <= octaveMax; oct++) {
    for (const name of NOTE_NAMES) {
      notes.push(`${name}${oct}`)
    }
  }
  return notes
}

/** MIDI note index → frecuencia en Hz (A4 = 440 Hz) */
export function noteIndexToFreq(index: number): number {
  return 440 * Math.pow(2, (index - 69) / 12)
}

/** 'C#4' → 'C#' */
export function noteBaseName(noteStr: string): string {
  return noteStr.replace(/\d+$/, '')
}

/** 'C#4' → índice MIDI */
export function noteToMidi(noteStr: string): number {
  const name = noteBaseName(noteStr)
  const octave = parseInt(noteStr.slice(name.length), 10)
  const idx = NOTE_NAMES.indexOf(name as NoteName)
  return (octave + 1) * 12 + idx
}

/** Frecuencia → nota más cercana + cents de desafinación */
export function freqToNote(freq: number): { note: string; cents: number } {
  const midi = 69 + 12 * Math.log2(freq / 440)
  const rounded = Math.round(midi)
  const cents = (midi - rounded) * 100

  const octave = Math.floor(rounded / 12) - 1
  const name = NOTE_NAMES[rounded % 12]
  return { note: `${name}${octave}`, cents }
}

/** Construye una escala a partir de una raíz y un patrón de intervalos */
export function buildScale(root: NoteName, intervals: number[]): NoteName[] {
  const rootIdx = NOTE_NAMES.indexOf(root)
  return intervals.map(i => NOTE_NAMES[(rootIdx + i) % 12])
}

export const SCALE_INTERVALS = {
  mayor:           [0, 2, 4, 5, 7, 9, 11],
  menor:           [0, 2, 3, 5, 7, 8, 10],
  pentatonica_may: [0, 2, 4, 7, 9],
  pentatonica_men: [0, 3, 5, 7, 10],
  blues:           [0, 3, 5, 6, 7, 10],
  dorico:          [0, 2, 3, 5, 7, 9, 10],
  frigio:          [0, 1, 3, 5, 7, 8, 10],
  lidio:           [0, 2, 4, 6, 7, 9, 11],
  mixolidio:       [0, 2, 4, 5, 7, 9, 10],
} as const
