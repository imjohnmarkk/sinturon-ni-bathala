import { afterEach, describe, expect, it, vi } from 'vitest'
import { shareOrCopy } from '../../src/ui/share'

const url = 'https://example.test/sinturon'

function installNavigator(share: unknown, writeText: unknown) {
  vi.stubGlobal('navigator', { share, clipboard: { writeText } })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('shareOrCopy', () => {
  it('reports shared only after the share sheet resolves', async () => {
    const writeText = vi.fn()
    installNavigator(vi.fn(async () => undefined), writeText)
    await expect(shareOrCopy(url, 'hello')).resolves.toBe('shared')
    expect(writeText).not.toHaveBeenCalled()
  })

  it('stops after the visitor cancels the share sheet', async () => {
    const writeText = vi.fn()
    installNavigator(vi.fn(async () => {
      throw Object.assign(new Error('abort'), { name: 'AbortError' })
    }), writeText)
    await expect(shareOrCopy(url, 'hello')).resolves.toBe('unavailable')
    expect(writeText).not.toHaveBeenCalled()
  })

  it('copies when sharing is unavailable', async () => {
    const writeText = vi.fn(async () => undefined)
    installNavigator(undefined, writeText)
    await expect(shareOrCopy(url, 'hello')).resolves.toBe('copied')
    expect(writeText).toHaveBeenCalledWith(url)
  })

  it('returns the url when sharing and copying both fail', async () => {
    installNavigator(undefined, vi.fn(async () => {
      throw new Error('denied')
    }))
    await expect(shareOrCopy(url, 'hello')).resolves.toBe('unavailable')
  })
})
