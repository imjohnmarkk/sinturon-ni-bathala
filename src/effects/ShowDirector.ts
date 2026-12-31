import { CUES } from '../config/show'
import { mulberry32 } from '../config/show'
import { ParticlePool } from './ParticlePool'

export class ShowDirector {
  private next = 0
  pops = 0

  reset(): void {
    this.next = 0
    this.pops = 0
  }

  tick(elapsedMs: number, pool: ParticlePool, reduced: boolean, seed: number): number {
    let spawned = 0
    const scale = reduced ? 0.35 : 1
    while (this.next < CUES.length && CUES[this.next].at <= elapsedMs) {
      const cue = CUES[this.next]
      const skipHeart = seed % 2 === 1 && cue.kind === 'heart'
      if (!skipHeart) {
        spawned += pool.spawn(cue, mulberry32(seed + cue.at + this.next), scale)
        this.pops++
      }
      this.next++
    }
    return spawned
  }
}
