import { CHARGE_MS, DRAIN_PER_SEC } from '../config/experience'

export function chargeProgress(heldMs: number, chargeMs = CHARGE_MS): number {
  if (heldMs <= 0) return 0
  return Math.min(1, heldMs / chargeMs)
}

export function drainProgress(progress: number, dtSec: number, rate = DRAIN_PER_SEC): number {
  if (dtSec <= 0 || progress <= 0) return Math.max(0, progress)
  return Math.max(0, progress - rate * dtSec)
}

export function chargeLabel(progress: number): string {
  if (progress >= 1) return 'ignition'
  if (progress >= 0.85) return 'celestial power unstable'
  if (progress >= 0.6) return 'neighborhood alert'
  if (progress >= 0.3) return 'divine energy awakening'
  return 'dormant'
}

export class ChargeModel {
  progress = 0
  holding = false
  locked = false

  begin(): void {
    if (this.locked) return
    this.holding = true
  }

  end(): void {
    this.holding = false
  }

  reset(): void {
    this.progress = 0
    this.holding = false
    this.locked = false
  }

  /** Returns ignite once, when progress first reaches 1 while held. */
  tick(dtMs: number): 'hold' | 'drain' | 'ignite' | 'idle' {
    if (this.locked) return 'idle'
    if (this.holding) {
      this.progress = Math.min(1, this.progress + dtMs / CHARGE_MS)
      if (this.progress >= 1) {
        this.holding = false
        this.locked = true
        return 'ignite'
      }
      return 'hold'
    }
    if (this.progress > 0) {
      this.progress = drainProgress(this.progress, dtMs / 1000)
      return this.progress === 0 ? 'idle' : 'drain'
    }
    return 'idle'
  }
}
