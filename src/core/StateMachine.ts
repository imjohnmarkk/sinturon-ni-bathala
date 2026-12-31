export const STATES = [
  'LOADING',
  'IDLE',
  'CHARGING',
  'IGNITING',
  'BARANGAY_SHOW',
  'DIVINE_ESCALATION',
  'ASCENSION',
  'COSMIC_FINALE',
  'RESULTS',
] as const

export type ExperienceState = (typeof STATES)[number]

const NEXT: Record<ExperienceState, readonly ExperienceState[]> = {
  LOADING: ['IDLE'],
  IDLE: ['CHARGING'],
  CHARGING: ['IDLE', 'IGNITING'],
  IGNITING: ['BARANGAY_SHOW'],
  BARANGAY_SHOW: ['DIVINE_ESCALATION'],
  DIVINE_ESCALATION: ['ASCENSION'],
  ASCENSION: ['COSMIC_FINALE'],
  COSMIC_FINALE: ['RESULTS'],
  RESULTS: ['IDLE'],
}

export class IllegalTransition extends Error {
  constructor(from: ExperienceState, to: ExperienceState) {
    super(`illegal ${from} -> ${to}`)
    this.name = 'IllegalTransition'
  }
}

export class StateMachine {
  constructor(private state: ExperienceState = 'LOADING') {}

  current(): ExperienceState {
    return this.state
  }

  can(to: ExperienceState): boolean {
    return NEXT[this.state].includes(to)
  }

  transition(to: ExperienceState): ExperienceState {
    if (!this.can(to)) throw new IllegalTransition(this.state, to)
    this.state = to
    return this.state
  }
}
