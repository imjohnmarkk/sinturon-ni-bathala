import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Points,
  ShaderMaterial,
} from 'three'
import type { Pattern } from '../config/show'

export interface SpawnSpec {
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

const VERT = `
attribute float aSize;
attribute vec3 aColor;
attribute float aAlpha;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vColor = aColor;
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = clamp(18.0 + aSize * 1.4, 16.0, 72.0);
  gl_Position = projectionMatrix * mv;
}
`

const FRAG = `
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 d = gl_PointCoord - vec2(0.5);
  float r = length(d);
  if (r > 0.5) discard;
  float glow = smoothstep(0.5, 0.05, r);
  float core = smoothstep(0.22, 0.0, r);
  gl_FragColor = vec4(mix(vColor, vec3(1.0), core), (glow * 0.75 + core) * vAlpha);
}
`

export class ParticlePool {
  readonly max: number
  readonly points: Points
  private readonly life: Float32Array
  private readonly maxLife: Float32Array
  private readonly vel: Float32Array
  private readonly gravity: Float32Array
  private readonly positions: Float32Array
  private readonly colors: Float32Array
  private readonly sizes: Float32Array
  private readonly alphas: Float32Array
  private cursor = 0
  private readonly geometry: BufferGeometry

  constructor(max = 6000) {
    this.max = max
    this.life = new Float32Array(max)
    this.maxLife = new Float32Array(max)
    this.vel = new Float32Array(max * 3)
    this.gravity = new Float32Array(max)
    this.positions = new Float32Array(max * 3)
    this.colors = new Float32Array(max * 3)
    this.sizes = new Float32Array(max)
    this.alphas = new Float32Array(max)
    this.geometry = new BufferGeometry()
    this.geometry.setAttribute('position', new BufferAttribute(this.positions, 3))
    this.geometry.setAttribute('aColor', new BufferAttribute(this.colors, 3))
    this.geometry.setAttribute('aSize', new BufferAttribute(this.sizes, 1))
    this.geometry.setAttribute('aAlpha', new BufferAttribute(this.alphas, 1))
    const material = new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: AdditiveBlending,
      toneMapped: false,
    })
    this.points = new Points(this.geometry, material)
    this.points.frustumCulled = false
  }

  spawn(spec: SpawnSpec, rand: () => number, scale = 1): number {
    const count = Math.max(0, Math.floor(spec.count * scale))
    let made = 0
    for (let i = 0; i < count; i++) {
      const slot = this.take()
      if (slot < 0) break
      this.write(slot, spec, i, count, rand)
      made++
    }
    return made
  }

  step(dt: number): void {
    const drag = Math.exp(-0.35 * dt)
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue
      this.life[i] -= dt
      const i3 = i * 3
      this.vel[i3 + 1] -= this.gravity[i] * dt
      this.vel[i3] *= drag
      this.vel[i3 + 1] *= drag
      this.vel[i3 + 2] *= drag
      this.positions[i3] += this.vel[i3] * dt
      this.positions[i3 + 1] += this.vel[i3 + 1] * dt
      this.positions[i3 + 2] += this.vel[i3 + 2] * dt
      const remain = this.maxLife[i] <= 0 ? 0 : Math.max(0, this.life[i] / this.maxLife[i])
      this.alphas[i] = this.life[i] <= 0 ? 0 : remain * remain
      if (this.life[i] <= 0) this.sizes[i] = 0
    }
    this.touch()
  }

  reset(): void {
    this.life.fill(0)
    this.sizes.fill(0)
    this.alphas.fill(0)
    this.cursor = 0
    this.touch()
  }

  dispose(): void {
    this.geometry.dispose()
    ;(this.points.material as ShaderMaterial).dispose()
  }

  private take(): number {
    for (let n = 0; n < this.max; n++) {
      const i = (this.cursor + n) % this.max
      if (this.life[i] <= 0) {
        this.cursor = (i + 1) % this.max
        return i
      }
    }
    return -1
  }

  private write(slot: number, spec: SpawnSpec, index: number, count: number, rand: () => number): void {
    const dir = this.direction(spec.kind, index, count, rand)
    const speed = spec.speed * (0.65 + rand() * 0.7)
    const i3 = slot * 3
    this.positions[i3] = spec.x + dir[0] * 0.02
    this.positions[i3 + 1] = spec.y + dir[1] * 0.02
    this.positions[i3 + 2] = spec.z + dir[2] * 0.02
    this.vel[i3] = dir[0] * speed
    this.vel[i3 + 1] = dir[1] * speed
    this.vel[i3 + 2] = dir[2] * speed
    const life = spec.life * (0.75 + rand() * 0.4)
    this.life[slot] = life
    this.maxLife[slot] = life
    this.gravity[slot] = spec.gravity
    this.sizes[slot] = spec.size * (0.7 + rand() * 0.6)
    this.alphas[slot] = 1
    this.colors[i3] = ((spec.color >> 16) & 255) / 255
    this.colors[i3 + 1] = ((spec.color >> 8) & 255) / 255
    this.colors[i3 + 2] = (spec.color & 255) / 255
  }

  private direction(kind: Pattern, index: number, count: number, rand: () => number): [number, number, number] {
    if (kind === 'ring' || kind === 'halo') {
      const a = (index / Math.max(1, count)) * Math.PI * 2
      const tilt = kind === 'halo' ? 0.35 : 1
      return [Math.cos(a), Math.sin(a) * tilt, Math.sin(a) * 0.25]
    }
    if (kind === 'spiral') {
      const a = index * 0.45
      return [Math.cos(a), 0.35 + rand() * 0.4, Math.sin(a)]
    }
    if (kind === 'heart') {
      const t = (index / Math.max(1, count)) * Math.PI * 2
      const x = 16 * Math.sin(t) ** 3
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
      const len = Math.hypot(x, y) || 1
      return [x / len, y / len, (rand() - 0.5) * 0.3]
    }
    if (kind === 'willow') {
      const a = rand() * Math.PI * 2
      const up = 0.55 + rand() * 0.45
      const flat = Math.sqrt(Math.max(0, 1 - up * up))
      return [Math.cos(a) * flat, up, Math.sin(a) * flat * 0.4]
    }
    if (kind === 'nebula') {
      return [(rand() - 0.5) * 2, (rand() - 0.5) * 1.2, (rand() - 0.5) * 0.6]
    }
    const a = rand() * Math.PI * 2
    const z = rand() * 2 - 1
    const ring = Math.sqrt(Math.max(0, 1 - z * z))
    return [Math.cos(a) * ring, z, Math.sin(a) * ring * 0.55]
  }

  private touch(): void {
    const position = this.geometry.getAttribute('position') as BufferAttribute
    const color = this.geometry.getAttribute('aColor') as BufferAttribute
    const size = this.geometry.getAttribute('aSize') as BufferAttribute
    const alpha = this.geometry.getAttribute('aAlpha') as BufferAttribute
    position.needsUpdate = true
    color.needsUpdate = true
    size.needsUpdate = true
    alpha.needsUpdate = true
  }
}
