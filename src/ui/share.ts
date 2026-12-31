export type ShareResult = 'shared' | 'copied' | 'unavailable'

function isAbortError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false
  return (error as { name?: string }).name === 'AbortError'
}

export async function shareOrCopy(url: string, text: string): Promise<ShareResult> {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: 'Sinturon ni Bathala', text, url })
      return 'shared'
    } catch (error) {
      if (isAbortError(error)) return 'unavailable'
      // Any other share failure falls through to the copy fallback.
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    return 'copied'
  } catch {
    return 'unavailable'
  }
}

export function downloadCard(input: {
  name: string
  achievement: string
  power: number
  url: string
}): void {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const g = canvas.getContext('2d')
  if (!g) return
  g.fillStyle = '#0b1026'
  g.fillRect(0, 0, canvas.width, canvas.height)
  g.strokeStyle = '#e2c16b'
  g.lineWidth = 4
  g.strokeRect(48, 48, canvas.width - 96, canvas.height - 96)
  g.fillStyle = '#f4efe4'
  g.font = '64px Palatino, Georgia, serif'
  g.fillText('SINTURON NI BATHALA', 96, 220)
  g.fillStyle = '#e2c16b'
  g.font = '36px Palatino, Georgia, serif'
  g.fillText('HAPPY NEW YEAR 2027', 96, 300)
  g.fillStyle = '#f4efe4'
  g.font = '42px Palatino, Georgia, serif'
  const who = input.name || 'Isang kapitbahay'
  g.fillText(who, 96, 520)
  g.font = '34px ui-sans-serif, system-ui, sans-serif'
  g.fillText(input.achievement, 96, 600)
  g.fillText(`Divine power ${input.power}%  ·  fiction`, 96, 670)
  g.fillStyle = '#c8bfb0'
  g.font = '28px ui-sans-serif, system-ui, sans-serif'
  g.fillText(input.url, 96, 1180)
  const a = document.createElement('a')
  a.href = canvas.toDataURL('image/webp', 0.9)
  a.download = 'sinturon-ni-bathala.webp'
  a.click()
}
