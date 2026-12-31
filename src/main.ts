import { Application, type ExperienceView } from './core/Application'
import type { ExperienceState } from './core/StateMachine'
import { sanitizeName } from './config/show'
import { AudioEngine } from './audio/AudioEngine'
import { ExperienceScene } from './rendering/ExperienceScene'
import { downloadCard, shareOrCopy } from './ui/share'
import './styles/main.css'

const sceneHost = document.querySelector<HTMLElement>('#scene')
const status = document.querySelector<HTMLElement>('#status')
const ignite = document.querySelector<HTMLButtonElement>('#ignite')
const meter = document.querySelector<HTMLElement>('#meter')
const fill = document.querySelector<HTMLElement>('#fill')
const level = document.querySelector<HTMLElement>('#level')
const mute = document.querySelector<HTMLButtonElement>('#mute')
const motion = document.querySelector<HTMLButtonElement>('#motion')
const results = document.querySelector<HTMLElement>('#results')
const replay = document.querySelector<HTMLButtonElement>('#replay')
const caption = document.querySelector<HTMLElement>('#caption')
const finale = document.querySelector<HTMLElement>('#finale')
const skip = document.querySelector<HTMLButtonElement>('#skip')
const caseNo = document.querySelector<HTMLElement>('#case')
const achievement = document.querySelector<HTMLElement>('#achievement')
const power = document.querySelector<HTMLElement>('#power')
const nameInput = document.querySelector<HTMLInputElement>('#name')
const share = document.querySelector<HTMLButtonElement>('#share')
const card = document.querySelector<HTMLButtonElement>('#card')
const shareStatus = document.querySelector<HTMLElement>('#share-status')
const siteUrl = document.querySelector<HTMLElement>('#site-url')
const gossip = document.querySelector<HTMLElement>('#gossip')

if (!sceneHost || !status || !ignite || !meter || !fill || !level || !mute || !motion || !results || !replay || !caption || !finale || !skip || !caseNo || !achievement || !power || !nameInput || !share || !card || !shareStatus || !siteUrl || !gossip) {
  throw new Error('missing required controls')
}

siteUrl.textContent = location.href
const audio = new AudioEngine()
let report = { caseNo: '2027-0001', achievement: 'Bathala Certified', power: 128, name: '' }

const view: ExperienceView = {
  setState(state: ExperienceState) {
    document.body.dataset.state = state
    const show = state !== 'IDLE' && state !== 'CHARGING' && state !== 'LOADING'
    document.body.dataset.show = show ? '1' : '0'
    status.textContent = state === 'IDLE' ? 'Hold the control.' : state === 'CHARGING' ? 'Charging.' : ''
    ignite.hidden = !(state === 'IDLE' || state === 'CHARGING')
    ignite.setAttribute('aria-pressed', state === 'CHARGING' ? 'true' : 'false')
    skip.hidden = !show
    results.hidden = state !== 'RESULTS'
    if (state === 'IDLE') gossip.hidden = true
  },
  setCharge(progress: number, label: string) {
    const pct = Math.round(progress * 100)
    const text = `Power ${pct}%, ${label}`
    fill.style.width = `${pct}%`
    meter.setAttribute('aria-valuenow', String(pct))
    meter.setAttribute('aria-valuetext', text)
    level.textContent = text
  },
  setMuted(muted: boolean) {
    mute.setAttribute('aria-pressed', muted ? 'true' : 'false')
    mute.textContent = muted ? 'Sound off' : 'Sound on'
    audio.setMuted(muted)
  },
  setReducedMotion(on: boolean) {
    motion.setAttribute('aria-pressed', on ? 'true' : 'false')
    motion.textContent = on ? 'Motion off' : 'Motion on'
    document.body.dataset.motion = on ? 'reduced' : 'full'
  },
  setFallback(on: boolean) {
    sceneHost.classList.toggle('fallback', on)
  },
  setCaption(text: string, tone: 'speech' | 'fiction' | 'none') {
    caption.hidden = tone === 'none' || text.length === 0
    caption.dataset.tone = tone
    caption.textContent = text
  },
  setFinale(on: boolean) {
    finale.hidden = !on
  },
  setReport(next) {
    report = next
    caseNo.textContent = `Case No. ${next.caseNo}`
    achievement.textContent = next.achievement
    power.textContent = `Divine power ${next.power}% — fictional entertainment`
  },
}

const app = new Application(view)
let picture: ExperienceScene | null = null
try {
  picture = new ExperienceScene(sceneHost)
  app.ready(true)
} catch (error) {
  console.error(error)
  app.ready(false)
}

function armAudio() {
  audio.unlock()
  audio.setMuted(app.muted)
}

window.addEventListener('resize', () => picture?.resize(sceneHost))
document.addEventListener('visibilitychange', () => {
  const visible = document.visibilityState === 'visible'
  app.setVisible(visible)
  if (visible) audio.resume()
  else audio.suspend()
})

ignite.addEventListener('pointerdown', (event) => {
  event.preventDefault()
  armAudio()
  try { ignite.setPointerCapture(event.pointerId) } catch { /* synthetic pointer */ }
  app.holdStart()
})
ignite.addEventListener('pointerup', () => app.holdEnd())
ignite.addEventListener('pointercancel', () => app.holdEnd())
ignite.addEventListener('keydown', (event) => {
  if (event.repeat) return
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault()
    armAudio()
    app.holdStart()
  }
})
ignite.addEventListener('keyup', (event) => {
  if (event.key === ' ' || event.key === 'Enter') app.holdEnd()
})
ignite.addEventListener('blur', () => app.holdEnd())
mute.addEventListener('click', () => { armAudio(); app.toggleMute() })
motion.addEventListener('click', () => app.toggleReducedMotion())
replay.addEventListener('click', () => { picture?.reset(); audio.reset(); app.replay() })
skip.addEventListener('click', () => app.skip())
const storeLines = [
  'Sari-sari: Utang muna. Divine power, cash only.',
  "Sari-sari: Tingi muna, bayad mamaya. 'Yung sindi mo, nakalista na.",
  'Sari-sari: Yelo? Ubos na. Load? Meron. Chismis? Libre.',
]
let storeClicks = 0
sceneHost.addEventListener('click', (event) => {
  if (app.machine.current() !== 'IDLE') return
  const rect = sceneHost.getBoundingClientRect()
  if ((event.clientX - rect.left) / rect.width > 0.62) {
    gossip.hidden = false
    gossip.textContent = storeLines[storeClicks % storeLines.length]
    storeClicks += 1
  }
})
share.addEventListener('click', async () => {
  const url = location.href
  const result = await shareOrCopy(url, 'Isang sindi. Buong barangay, damay.')
  if (result === 'shared') shareStatus.textContent = 'Shared.'
  else if (result === 'copied') shareStatus.textContent = 'Link copied.'
  else shareStatus.textContent = `Hindi na-share. Ito ang link: ${url}`
})
card.addEventListener('click', () => {
  downloadCard({
    name: sanitizeName(nameInput.value),
    achievement: report.achievement,
    power: report.power,
    url: location.href,
  })
})

let last = 0
function frame(now: number) {
  const dt = last === 0 ? 0 : Math.min(0.05, (now - last) / 1000)
  last = now
  app.frame(now)
  audio.sync(app.elapsed(), app.charge.progress, app.charge.holding)
  picture?.render({
    state: app.machine.current(),
    elapsed: app.elapsed(),
    charge: app.charge.progress,
    reduced: app.reducedMotion,
    dt,
    seed: app.seed,
    holding: app.charge.holding,
  })
  const flash = document.querySelector<HTMLElement>('#flash')
  if (flash) flash.style.opacity = String(picture?.flash ?? 0)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
window.addEventListener('pagehide', () => { picture?.dispose(); audio.dispose() })
