import { beatAt, SHOW_MS } from '../config/experience'
import { captionAt, reportFromSeed } from '../config/show'
import { ChargeModel, chargeLabel } from './Charge'
import { StateMachine, type ExperienceState } from './StateMachine'

export interface ExperienceView {
  setState(state: ExperienceState): void
  setCharge(progress: number, label: string): void
  setMuted(muted: boolean): void
  setReducedMotion(on: boolean): void
  setFallback(on: boolean): void
  setCaption(text: string, tone: 'speech' | 'fiction' | 'none'): void
  setFinale(on: boolean): void
  setReport(report: { caseNo: string; achievement: string; power: number; name: string }): void
}

const FORWARD: ExperienceState[] = [
  'IGNITING',
  'BARANGAY_SHOW',
  'DIVINE_ESCALATION',
  'ASCENSION',
  'COSMIC_FINALE',
  'RESULTS',
]

export class Application {
  readonly machine = new StateMachine()
  readonly charge = new ChargeModel()
  reducedMotion: boolean
  muted = false
  seed = 1
  private beatElapsed = 0
  private last = 0
  private visible = true

  constructor(private readonly view: ExperienceView) {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  elapsed(): number {
    return this.beatElapsed
  }

  ready(webgl: boolean): void {
    this.view.setFallback(!webgl)
    this.view.setReducedMotion(this.reducedMotion)
    this.view.setMuted(this.muted)
    this.machine.transition('IDLE')
    this.publish()
  }

  holdStart(): void {
    if (this.machine.current() === 'IDLE') this.machine.transition('CHARGING')
    if (this.machine.current() !== 'CHARGING') return
    this.charge.begin()
    this.publish()
  }

  holdEnd(): void {
    this.charge.end()
  }

  setVisible(visible: boolean): void {
    this.visible = visible
    if (!visible) this.holdEnd()
  }

  toggleMute(): void {
    this.muted = !this.muted
    this.view.setMuted(this.muted)
  }

  toggleReducedMotion(): void {
    this.reducedMotion = !this.reducedMotion
    this.view.setReducedMotion(this.reducedMotion)
  }

  skip(): void {
    const state = this.machine.current()
    if (state === 'LOADING' || state === 'IDLE' || state === 'RESULTS') return
    if (state === 'CHARGING') {
      this.charge.reset()
      this.machine.transition('IDLE')
      this.publish()
      return
    }
    this.beatElapsed = SHOW_MS
    let guard = 0
    while (this.machine.current() !== 'RESULTS' && guard++ < 8) {
      const next = FORWARD.find((item) => this.machine.can(item))
      if (!next) break
      this.machine.transition(next)
    }
    this.publish()
  }

  replay(): void {
    if (this.machine.current() !== 'RESULTS') return
    this.charge.reset()
    this.beatElapsed = 0
    this.machine.transition('IDLE')
    this.publish()
  }

  frame(now: number): void {
    const dt = this.last === 0 ? 0 : Math.min(50, now - this.last)
    this.last = now
    if (!this.visible || dt === 0) return

    const state = this.machine.current()
    if (state === 'CHARGING' || state === 'IDLE') {
      const signal = this.charge.tick(dt)
      if (signal === 'ignite' && this.machine.can('IGNITING')) {
        this.seed = (Date.now() ^ Math.floor(Math.random() * 1_000_000)) >>> 0
        this.machine.transition('IGNITING')
        this.beatElapsed = 0
      } else if (signal === 'idle' && state === 'CHARGING' && this.machine.can('IDLE')) {
        this.machine.transition('IDLE')
      }
    } else if (state !== 'LOADING' && state !== 'RESULTS') {
      this.beatElapsed += this.reducedMotion ? dt * 1.15 : dt
      const next = beatAt(this.beatElapsed)
      if (next !== state && this.machine.can(next)) this.machine.transition(next)
    }
    this.publish()
  }

  private publish(): void {
    const state = this.machine.current()
    this.view.setState(state)
    this.view.setCharge(this.charge.progress, chargeLabel(this.charge.progress))
    const cue = state === 'IDLE' || state === 'CHARGING' || state === 'RESULTS' ? null : captionAt(this.beatElapsed)
    this.view.setCaption(cue?.text ?? '', cue?.tone ?? 'none')
    this.view.setFinale(state === 'COSMIC_FINALE' && this.beatElapsed >= 21000)
    if (state === 'RESULTS') this.view.setReport(reportFromSeed(this.seed, ''))
  }
}
