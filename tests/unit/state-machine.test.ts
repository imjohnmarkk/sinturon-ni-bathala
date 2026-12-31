import { describe, expect, it } from 'vitest'
import { IllegalTransition, StateMachine, type ExperienceState } from '../../src/core/StateMachine'

const HAPPY: ExperienceState[] = [
  'IDLE',
  'CHARGING',
  'IGNITING',
  'BARANGAY_SHOW',
  'DIVINE_ESCALATION',
  'ASCENSION',
  'COSMIC_FINALE',
  'RESULTS',
  'IDLE',
]

describe('StateMachine', () => {
  it('walks the legal path, including replay', () => {
    const machine = new StateMachine()
    expect(machine.current()).toBe('LOADING')
    for (const next of HAPPY) {
      expect(machine.can(next)).toBe(true)
      expect(machine.transition(next)).toBe(next)
    }
    expect(machine.current()).toBe('IDLE')
  })

  it('rejects illegal transitions and does not change state', () => {
    const machine = new StateMachine()
    expect(() => machine.transition('IGNITING')).toThrow(IllegalTransition)
    expect(machine.current()).toBe('LOADING')
    machine.transition('IDLE')
    expect(() => machine.transition('RESULTS')).toThrow(IllegalTransition)
    expect(machine.current()).toBe('IDLE')
  })

  it('allows early release back to idle, and not a second ignition from idle', () => {
    const machine = new StateMachine()
    machine.transition('IDLE')
    machine.transition('CHARGING')
    expect(machine.can('IDLE')).toBe(true)
    machine.transition('IDLE')
    expect(machine.can('IGNITING')).toBe(false)
  })
})
