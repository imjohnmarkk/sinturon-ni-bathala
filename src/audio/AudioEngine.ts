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
    master.gain.value = 0.42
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
    if (this.master) this.master.gain.value = muted ? 0 : 0.42
  }

  sync(elapsedMs: number, charge: number, holding: boolean): void {
    if (!this.ctx || !this.chargeOsc || !this.chargeGain) return
    const charging = holding && charge < 0.999
    this.chargeGain.gain.setTargetAtTime(charging && !this.muted ? 0.04 + charge * 0.08 : 0, this.ctx.currentTime, 0.04)
    this.chargeOsc.frequency.setTargetAtTime(90 + charge * 420, this.ctx.currentTime, 0.05)
    while (this.nextCue < CUES.length && CUES[this.nextCue].at <= elapsedMs) {
      const cue = CUES[this.nextCue]
      this.bang(cue.at >= 2500, cue.kind === 'willow' || cue.kind === 'chrysanthemum')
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

  private noiseBuffer(): AudioBuffer | null {
    if (!this.ctx) return null
    const length = Math.floor(this.ctx.sampleRate * 0.6)
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1
    return buffer
  }

  /** Crack plus a short boom. Synthesized. Not a recording. */
  private bang(sky: boolean, heavy: boolean): void {
    if (!this.ctx || !this.master || this.muted) return
    const now = this.ctx.currentTime
    const noise = this.noiseBuffer()
    if (!noise) return

    const boom = this.ctx.createOscillator()
    const boomGain = this.ctx.createGain()
    boom.type = 'sine'
    boom.frequency.setValueAtTime(sky ? 78 : 140, now)
    boom.frequency.exponentialRampToValueAtTime(36, now + 0.28)
    boomGain.gain.setValueAtTime(sky ? 0.62 : 0.22, now)
    boomGain.gain.exponentialRampToValueAtTime(0.001, now + (sky ? 0.42 : 0.18))
    boom.connect(boomGain)
    boomGain.connect(this.master)
    boom.start(now)
    boom.stop(now + 0.5)

    const crack = this.ctx.createBufferSource()
    crack.buffer = noise
    const band = this.ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.setValueAtTime(heavy ? 1400 : 2800, now)
    band.frequency.exponentialRampToValueAtTime(320, now + 0.1)
    band.Q.value = 0.6
    const crackGain = this.ctx.createGain()
    crackGain.gain.setValueAtTime(sky ? 0.85 : 0.35, now)
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14)
    crack.connect(band)
    band.connect(crackGain)
    crackGain.connect(this.master)
    crack.start(now)
    crack.stop(now + 0.16)

    if (!sky) return
    const tail = this.ctx.createBufferSource()
    tail.buffer = noise
    const high = this.ctx.createBiquadFilter()
    high.type = 'highpass'
    high.frequency.value = 3500
    const tailGain = this.ctx.createGain()
    tailGain.gain.setValueAtTime(0.16, now + 0.05)
    tailGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5)
    tail.connect(high)
    high.connect(tailGain)
    tailGain.connect(this.master)
    tail.start(now + 0.04)
    tail.stop(now + 0.55)
  }
}
