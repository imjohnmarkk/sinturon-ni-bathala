import type { ExperienceState } from '../core/StateMachine'

export const BEATS: ReadonlyArray<{ state: ExperienceState; ms: number }> = [
  { state: 'IGNITING', ms: 3000 },
  { state: 'BARANGAY_SHOW', ms: 7000 },
  { state: 'DIVINE_ESCALATION', ms: 5000 },
  { state: 'ASCENSION', ms: 5000 },
  { state: 'COSMIC_FINALE', ms: 6000 },
]

export const SHOW_MS = BEATS.reduce((sum, beat) => sum + beat.ms, 0)

export function beatAt(elapsedMs: number): ExperienceState {
  let cursor = 0
  for (const beat of BEATS) {
    cursor += beat.ms
    if (elapsedMs < cursor) return beat.state
  }
  return 'RESULTS'
}

export interface Caption {
  at: number
  until: number
  text: string
  tone: 'speech' | 'fiction'
}

export const CAPTIONS: readonly Caption[] = [
  { at: 400, until: 2800, text: "Kapitbahay: HOY! ANO 'YON?!", tone: 'speech' },
  { at: 3600, until: 5600, text: "Barangay Captain: Sino na naman 'yan?", tone: 'speech' },
  { at: 5800, until: 7600, text: 'Marites network: Connected.', tone: 'speech' },
  { at: 7800, until: 9600, text: 'Gising na ang buong barangay!', tone: 'speech' },
  { at: 10400, until: 11800, text: 'WARNING: Divine power exceeded.', tone: 'fiction' },
  { at: 12000, until: 13200, text: 'Production environment detected.', tone: 'fiction' },
  { at: 13400, until: 14600, text: 'Rollback unavailable.', tone: 'fiction' },
  { at: 14800, until: 16000, text: 'Error 500: Reality overloaded.', tone: 'fiction' },
  { at: 16200, until: 18800, text: 'Lola: Upo ka muna. Media Noche muna bago ang rebolusyon.', tone: 'speech' },
]

export function captionAt(elapsedMs: number): Caption | null {
  for (let i = CAPTIONS.length - 1; i >= 0; i--) {
    const cue = CAPTIONS[i]
    if (elapsedMs >= cue.at && elapsedMs < cue.until) return cue
  }
  return null
}

export type Pattern = 'sphere' | 'chrysanthemum' | 'willow' | 'ring' | 'spiral' | 'heart' | 'halo' | 'multi' | 'nebula'

export interface Cue {
  at: number
  kind: Pattern
  x: number
  y: number
  z: number
  count: number
  speed: number
  life: number
  size: number
  color: number
  gravity: number
}

const gold = 0xe2c16b
const red = 0xff5a3c
const white = 0xfff6e8
const violet = 0xb388ff
const blue = 0x7ec8ff

export const CUES: readonly Cue[] = [
  { at: 200, kind: 'sphere', x: 0, y: -0.2, z: 1.6, count: 80, speed: 1.4, life: 0.8, size: 18, color: gold, gravity: 0.4 },
  { at: 1200, kind: 'sphere', x: 0, y: 0.1, z: 1.5, count: 140, speed: 2.2, life: 1.1, size: 22, color: gold, gravity: 0.2 },
  { at: 3200, kind: 'sphere', x: -0.8, y: 0.72, z: 0.4, count: 160, speed: 2.6, life: 1.6, size: 16, color: red, gravity: 0.45 },
  { at: 4600, kind: 'willow', x: 0.7, y: 0.82, z: 0.35, count: 140, speed: 1.8, life: 2.2, size: 14, color: gold, gravity: 0.9 },
  { at: 6200, kind: 'chrysanthemum', x: 0.1, y: 0.9, z: 0.2, count: 180, speed: 2.8, life: 1.8, size: 16, color: white, gravity: 0.2 },
  { at: 7800, kind: 'ring', x: -0.3, y: 0.78, z: 0.3, count: 120, speed: 1.6, life: 1.6, size: 14, color: 0xff8a3d, gravity: 0.12 },
  { at: 9000, kind: 'multi', x: 0.35, y: 0.86, z: 0.25, count: 160, speed: 2.4, life: 1.8, size: 16, color: gold, gravity: 0.3 },
  { at: 10800, kind: 'halo', x: 0, y: 0.95, z: 0.15, count: 140, speed: 1.2, life: 2, size: 18, color: gold, gravity: 0.04 },
  { at: 12400, kind: 'spiral', x: 0, y: 0.88, z: 0.2, count: 130, speed: 1.8, life: 2, size: 14, color: violet, gravity: 0.08 },
  { at: 13800, kind: 'heart', x: 0.05, y: 0.8, z: 0.3, count: 100, speed: 0.9, life: 2.2, size: 14, color: 0xff6b8a, gravity: 0.15 },
  { at: 16200, kind: 'willow', x: -0.4, y: 1.05, z: 0.1, count: 120, speed: 1.5, life: 2.2, size: 16, color: blue, gravity: 0.55 },
  { at: 17600, kind: 'nebula', x: 0, y: 0.7, z: 0, count: 36, speed: 0.3, life: 2.2, size: 10, color: violet, gravity: 0.02 },
  { at: 20500, kind: 'chrysanthemum', x: 0, y: 0.35, z: 0.2, count: 64, speed: 1.1, life: 1.6, size: 9, color: gold, gravity: 0.12 },
  { at: 21800, kind: 'ring', x: 0, y: 0.25, z: 0.3, count: 40, speed: 0.8, life: 1.4, size: 7, color: white, gravity: 0.04 },
  { at: 23200, kind: 'multi', x: 0, y: 0.4, z: 0.15, count: 56, speed: 1.0, life: 1.4, size: 8, color: gold, gravity: 0.18 },
  { at: 24600, kind: 'nebula', x: 0, y: 0.15, z: 0, count: 16, speed: 0.15, life: 1.8, size: 8, color: 0x9eb6ff, gravity: 0 },
]

export const ACHIEVEMENTS = [
  'Bathala Certified',
  'Barangay Menace',
  'Certified Production Destroyer',
  'Cosmic Tambay',
  'Marites Network Administrator',
  'Divine Debugger',
] as const

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function sanitizeName(raw: string): string {
  return raw.replace(/[<>&"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24)
}

export function reportFromSeed(seed: number, name: string): {
  caseNo: string
  achievement: string
  power: number
  name: string
} {
  const safe = sanitizeName(name)
  const n = Math.abs(seed) % 9000
  return {
    caseNo: `2027-${String(n + 1).padStart(4, '0')}`,
    achievement: ACHIEVEMENTS[n % ACHIEVEMENTS.length],
    power: 128 + (n % 8700),
    name: safe,
  }
}
