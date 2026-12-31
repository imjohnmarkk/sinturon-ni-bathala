import { describe, expect, it } from 'vitest'
import {
  SHOW_MS,
  beatAt,
  captionAt,
  mulberry32,
  reportFromSeed,
  sanitizeName,
} from '../../src/config/show'

describe('show config', () => {
  it('maps elapsed time to the right beat, including exact boundaries', () => {
    expect(beatAt(0)).toBe('IGNITING')
    expect(beatAt(2999)).toBe('IGNITING')
    expect(beatAt(3000)).toBe('BARANGAY_SHOW')
    expect(beatAt(9999)).toBe('BARANGAY_SHOW')
    expect(beatAt(10000)).toBe('DIVINE_ESCALATION')
    expect(beatAt(15000)).toBe('ASCENSION')
    expect(beatAt(20000)).toBe('COSMIC_FINALE')
    expect(beatAt(SHOW_MS)).toBe('RESULTS')
  })

  it('returns the caption active at the given time', () => {
    const opening = captionAt(500)
    expect(opening).not.toBeNull()
    expect(opening?.text).toContain('HOY')

    expect(captionAt(11000)?.tone).toBe('fiction')
    expect(captionAt(0)).toBeNull()
  })

  it('sanitizes names by stripping unsafe characters and limiting to 24 characters', () => {
    expect(sanitizeName(`  <b>Juan & "Maria" 'Pedro' \`dela\`  `)).toBe('bJuan Maria Pedro dela')
    expect(sanitizeName('a'.repeat(30))).toHaveLength(24)
    expect(sanitizeName('a'.repeat(30))).toBe('a'.repeat(24))
  })

  it('builds a deterministic report from a seed', () => {
    const first = reportFromSeed(42, 'Juan')
    const second = reportFromSeed(42, 'Juan')

    expect(first).toEqual(second)
    expect(typeof first.power).toBe('number')
    expect(Number.isNaN(first.power)).toBe(false)
    expect(typeof first.achievement).toBe('string')
    expect(first.achievement.length).toBeGreaterThan(0)
    expect(first.caseNo.startsWith('2027-')).toBe(true)
  })

  it('produces the same first value for two generators with seed 1', () => {
    const first = mulberry32(1)()
    const second = mulberry32(1)()

    expect(first).toBe(second)
  })
})
