import { CUES } from '../config/show'

/** Original synthesized audio. No samples, no music. */
export class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private chargeOsc: OscillatorNode | null = null
  private chargeGain: GainNode | null = null
  private ambience: AudioBufferSourceNode | null = null
  private nextCue = 0
  private unlocked = false
  muted = false

  unlock(): void {
    if (this.unlocked) return
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const master = ctx.createGain()
    master.gain.value = 0.18
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -18
    comp.knee.value = 8
    comp.ratio.value = 3
    comp.attack.value = 0.003
    comp.release.value = 0.2
    master.connect(comp)
    comp.connect(ctx.destination)
    this.ctx = ctx
    this.master = master
    this.unlocked = true
    void ctx.resume()
    this.startAmbience()
    this.startChargeTone()
  }

  setMuted(muted: boolean): void {
    this.muted = muted
    if (this.master) this.master.gain.value = muted ? 0 : 0.18
  }

  sync(elapsedMs: number, charge: number, holding: boolean): void {
    if (!this.ctx || !this.chargeOsc || !this.chargeGain) return
    const active = holding || charge > 0.02
    this.chargeGain.gain.setTargetAtTime(active && !this.muted ? 0.04 + charge * 0.08 : 0, this.ctx.currentTime, 0.05)
    this.chargeOsc.frequency.setTargetAtTime(90 + charge * 520, this.ctx.currentTime, 0.05)
    while (this.nextCue < CUES.length && CUES[this.nextCue].at <= elapsedMs) {
      this.pop(CUES[this.nextCue].kind === 'nebula' ? 180 : 90 + (this.nextCue % 5) * 40)
      this.nextCue++
    }
  }

  reset(): void {
    this.nextCue = 0
    if (this.chargeGain && this.ctx) this.chargeGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03)
  }

  suspend(): void {
    void this.ctx?.suspend()
  }

  resume(): void {
    if (this.unlocked) void this.ctx?.resume()
  }

  dispose(): void {
    this.ambience?.stop()
    this.chargeOsc?.stop()
    void this.ctx?.close()
    this.ctx = null
    this.master = null
    this.chargeOsc = null
    this.chargeGain = null
    this.ambience = null
    this.unlocked = false
  }

  private startChargeTone(): void {
    if (!this.ctx || !this.master) return
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = 90
    gain.gain.value = 0
    osc.connect(gain)
    gain.connect(this.master)
    osc.start()
    this.chargeOsc = osc
    this.chargeGain = gain
  }

  private startAmbience(): void {
    if (!this.ctx || !this.master) return
    const length = this.ctx.sampleRate * 2
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let brown = 0
    for (let i = 0; i < length; i++) {
      brown = (brown + (Math.random() * 2 - 1) * 0.02) * 0.98
      data[i] = brown * 0.25
    }
    const src = this.ctx.createBufferSource()
    src.buffer = buffer
    src.loop = true
    const filter = this.ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 420
    const gain = this.ctx.createGain()
    gain.gain.value = 0.08
    src.connect(filter)
    filter.connect(gain)
    gain.connect(this.master)
    src.start()
    this.ambience = src
  }

  private pop(freq: number): void {
    if (!this.ctx || !this.master || this.muted) return
    const osc = this.ctx.createOscillator()
    const gain = this.ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18)
    osc.connect(gain)
    gain.connect(this.master)
    osc.start()
    osc.stop(this.ctx.currentTime + 0.2)
  }
}
