import { describe, expect, it } from 'vitest'
import { ChargeModel, chargeLabel, chargeProgress, drainProgress } from '../../src/core/Charge'
import { CHARGE_MS } from '../../src/config/experience'

describe('charge', () => {
  it('reaches full at the charge duration and clamps past it', () => {
    expect(chargeProgress(0)).toBe(0)
    expect(chargeProgress(CHARGE_MS / 2)).toBeCloseTo(0.5)
    expect(chargeProgress(CHARGE_MS)).toBe(1)
    expect(chargeProgress(CHARGE_MS * 3)).toBe(1)
  })

  it('drains stored power on early release', () => {
    expect(drainProgress(0.5, 0.2)).toBeCloseTo(0.33)
    expect(drainProgress(0.1, 2)).toBe(0)
    const model = new ChargeModel()
    model.begin()
    model.tick(CHARGE_MS / 2)
    model.end()
    const left = model.tick(1000)
    expect(left === 'drain' || left === 'idle').toBe(true)
    expect(model.progress).toBeLessThan(0.5)
    expect(model.locked).toBe(false)
  })

  it('ignites once at full charge and ignores a second hold', () => {
    const model = new ChargeModel()
    model.begin()
    expect(model.tick(CHARGE_MS)).toBe('ignite')
    expect(model.progress).toBe(1)
    model.begin()
    expect(model.tick(500)).toBe('idle')
    expect(model.holding).toBe(false)
  })

  it('names the stage without relying on color', () => {
    expect(chargeLabel(0)).toBe('dormant')
    expect(chargeLabel(0.3)).toBe('divine energy awakening')
    expect(chargeLabel(0.6)).toBe('neighborhood alert')
    expect(chargeLabel(0.85)).toBe('celestial power unstable')
    expect(chargeLabel(1)).toBe('ignition')
  })
})