import {
  AmbientLight,
  Color,
  ConeGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  TorusGeometry,
  WebGLRenderer,
  type Texture,
} from 'three'
import type { ExperienceState } from '../core/StateMachine'
import { ParticlePool } from '../effects/ParticlePool'
import { ShowDirector } from '../effects/ShowDirector'
import { mulberry32 } from '../config/show'

export interface FrameInput {
  state: ExperienceState
  elapsed: number
  charge: number
  reduced: boolean
  dt: number
  seed: number
  holding: boolean
}

export class ExperienceScene {
  readonly renderer: WebGLRenderer
  private readonly scene = new Scene()
  private readonly camera: PerspectiveCamera
  private readonly barangay: Mesh
  private readonly cosmos: Mesh
  private readonly artifact: Group
  private readonly body: MeshStandardMaterial
  private readonly gold: MeshStandardMaterial
  private readonly glow: PointLight
  private readonly pool: ParticlePool
  private readonly show = new ShowDirector()
  private readonly loader = new TextureLoader()
  private ember = 0
  flash = 0
  private disposed = false

  constructor(host: HTMLElement) {
    this.renderer = new WebGLRenderer({ antialias: false, powerPreference: 'high-performance' })
    this.renderer.outputColorSpace = SRGBColorSpace
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    this.renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(this.renderer.domElement)

    this.scene.background = new Color('#0b1026')
    this.scene.add(new AmbientLight('#8ea0c8', 0.55))
    this.camera = new PerspectiveCamera(38, this.aspect(host), 0.1, 40)
    this.camera.position.set(0, 0.05, 4.8)

    const geo = new PlaneGeometry(16 / 9, 1)
    this.barangay = new Mesh(geo, new MeshBasicMaterial({ color: '#1a140f' }))
    this.cosmos = new Mesh(geo, new MeshBasicMaterial({ color: '#12082a', transparent: true, opacity: 0 }))
    this.cosmos.position.z = -0.35
    this.barangay.position.z = 0
    this.scene.add(this.cosmos, this.barangay)
    this.load(`${import.meta.env.BASE_URL}assets/environments/barangay.jpg`, this.barangay)
    this.load(`${import.meta.env.BASE_URL}assets/environments/cosmos.jpg`, this.cosmos)

    this.body = new MeshStandardMaterial({ color: '#8c1c1c', roughness: 0.42, metalness: 0.18, emissive: '#ff6a2a', emissiveIntensity: 0.15 })
    this.gold = new MeshStandardMaterial({ color: '#e2c16b', roughness: 0.28, metalness: 0.72, emissive: '#c9a227', emissiveIntensity: 0.35 })
    this.artifact = new Group()
    const shell = new Mesh(new CylinderGeometry(0.16, 0.2, 0.72, 20), this.body)
    const bandA = new Mesh(new TorusGeometry(0.18, 0.025, 8, 20), this.gold)
    const bandB = new Mesh(new TorusGeometry(0.17, 0.02, 8, 20), this.gold)
    bandA.rotation.x = Math.PI / 2
    bandB.rotation.x = Math.PI / 2
    bandA.position.y = 0.22
    bandB.position.y = -0.18
    const cap = new Mesh(new ConeGeometry(0.16, 0.22, 16), this.gold)
    cap.position.y = 0.46
    const finial = new Mesh(new SphereGeometry(0.045, 12, 12), this.gold)
    finial.position.y = 0.6
    this.artifact.add(shell, bandA, bandB, cap, finial)
    this.artifact.scale.setScalar(0.42)
    this.artifact.position.set(0, -0.15, 1.15)
    this.scene.add(this.artifact)
    this.glow = new PointLight('#ffb15a', 2, 6)
    this.glow.position.set(0, -0.4, 2.1)
    this.scene.add(this.glow)

    this.pool = new ParticlePool(host.clientWidth < 800 ? 2000 : 6000)
    this.pool.points.renderOrder = 20
    this.barangay.renderOrder = 1
    this.cosmos.renderOrder = 0
    this.scene.add(this.pool.points)
    this.fit(host)
  }

  resize(host: HTMLElement): void {
    if (this.disposed) return
    this.camera.aspect = this.aspect(host)
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(host.clientWidth, host.clientHeight)
    this.fit(host)
  }

  render(frame: FrameInput): void {
    if (this.disposed) return
    const flare = frame.state === 'CHARGING' ? frame.charge : frame.state === 'IGNITING' ? 1 : 0.22
    const show = frame.state !== 'IDLE' && frame.state !== 'CHARGING' && frame.state !== 'LOADING'
    const ascend = frame.state === 'ASCENSION' || frame.state === 'COSMIC_FINALE' || frame.state === 'RESULTS'
    const t = frame.state === 'ASCENSION' ? Math.min(1, frame.elapsed < 15000 ? 0 : (frame.elapsed - 15000) / 5000) : ascend ? 1 : 0
    const ease = t * t * (3 - 2 * t)
    this.camera.position.y = 0.05 + ease * 1.35
    this.camera.position.z = 4.8 - (frame.state === 'IGNITING' ? Math.min(1, frame.elapsed / 3000) * 0.45 : 0)
    if (!frame.reduced && (frame.state === 'IDLE' || frame.state === 'CHARGING')) {
      this.camera.position.x = Math.sin(performance.now() / 4000) * 0.06
    }
    this.camera.lookAt(0, 0.05 + ease * 0.4, 0)
    ;(this.barangay.material as MeshBasicMaterial).opacity = 1 - ease
    ;(this.barangay.material as MeshBasicMaterial).transparent = true
    const sky = this.cosmos.material as MeshBasicMaterial
    sky.opacity = ease
    sky.color.set(frame.state === 'COSMIC_FINALE' ? '#5c5868' : '#ffffff')
    this.artifact.visible = ease < 0.85
    this.body.emissiveIntensity = 0.12 + flare * 1.1
    this.gold.emissiveIntensity = 0.28 + flare * 0.8
    this.glow.intensity = 1.2 + flare * 6
    if (!frame.reduced) this.artifact.rotation.y += 0.004 + frame.charge * 0.02

    if (frame.holding && frame.charge > 0.05) {
      this.ember += frame.dt
      if (this.ember > 0.08) {
        this.ember = 0
        this.pool.spawn(
          { kind: 'sphere', x: 0, y: -0.2, z: 1.7, count: 12, speed: 0.8, life: 0.5, size: 14, color: 0xe2c16b, gravity: -0.2 },
          mulberry32((frame.seed + Math.floor(frame.elapsed)) >>> 0),
          frame.reduced ? 0.3 : 1,
        )
      }
    }
    const spawned = show ? this.show.tick(frame.elapsed, this.pool, frame.reduced, frame.seed) : 0
    if (spawned > 30) this.flash = 1
    this.flash = Math.max(0, this.flash - frame.dt * 1.4)
    this.glow.intensity = 1.4 + this.flash * 22
    this.pool.step(frame.dt)
    this.renderer.render(this.scene, this.camera)
  }

  reset(): void {
    this.show.reset()
    this.pool.reset()
    this.ember = 0
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    this.pool.dispose()
    this.body.dispose()
    this.gold.dispose()
    this.renderer.dispose()
    this.renderer.domElement.remove()
  }

  private load(url: string, mesh: Mesh): void {
    this.loader.load(url, (texture: Texture) => {
      texture.colorSpace = SRGBColorSpace
      const material = mesh.material as MeshBasicMaterial
      material.map = texture
      material.color.set('#ffffff')
      material.needsUpdate = true
    })
  }

  private fit(host: HTMLElement): void {
    const distance = 4.8
    const vFov = (this.camera.fov * Math.PI) / 180
    const visibleH = 2 * Math.tan(vFov / 2) * distance
    const visibleW = visibleH * this.aspect(host)
    const scale = Math.max(visibleW / (16 / 9), visibleH)
    this.barangay.scale.set(scale, scale, 1)
    this.cosmos.scale.set(scale * 1.08, scale * 1.08, 1)
  }

  private aspect(host: HTMLElement): number {
    return Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1)
  }
}
