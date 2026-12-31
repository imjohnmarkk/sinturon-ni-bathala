import {
  BoxGeometry,
  Color,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  WebGLRenderer,
} from 'three'

/** Night color and a red-and-gold box. `02_spectacle` replaces this file's contents. */
export class StandInScene {
  readonly renderer: WebGLRenderer
  readonly scene = new Scene()
  readonly camera: PerspectiveCamera
  private readonly artifact: Mesh
  private readonly geometry: BoxGeometry
  private readonly material: MeshStandardMaterial
  private disposed = false

  constructor(host: HTMLElement) {
    this.renderer = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    this.renderer.setSize(host.clientWidth, host.clientHeight)
    host.appendChild(this.renderer.domElement)

    this.scene.background = new Color('#0b1026')
    this.camera = new PerspectiveCamera(42, this.aspect(host), 0.1, 20)
    this.camera.position.set(0, 0.2, 3.2)

    this.geometry = new BoxGeometry(0.7, 1.1, 0.7)
    this.material = new MeshStandardMaterial({ color: '#8c1c1c', emissive: '#c9a227', emissiveIntensity: 0.35, roughness: 0.45 })
    this.artifact = new Mesh(this.geometry, this.material)
    this.artifact.position.y = 0.55
    this.artifact.scale.setScalar(0.72)
    this.scene.add(this.artifact)
    this.scene.add(new PointLight('#ffb15a', 18, 8))
  }

  resize(host: HTMLElement): void {
    if (this.disposed) return
    this.camera.aspect = this.aspect(host)
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(host.clientWidth, host.clientHeight)
  }

  render(charging: boolean, reducedMotion: boolean): void {
    if (this.disposed) return
    const glow = charging ? 1.4 : 0.35
    this.material.emissiveIntensity = glow
    if (!reducedMotion) this.artifact.rotation.y += charging ? 0.02 : 0.004
    this.renderer.render(this.scene, this.camera)
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    this.geometry.dispose()
    this.material.dispose()
    this.renderer.dispose()
    this.renderer.domElement.remove()
  }

  private aspect(host: HTMLElement): number {
    return Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1)
  }
}
