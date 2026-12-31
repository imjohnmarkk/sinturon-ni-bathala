import { expect, test } from '@playwright/test'

test('the page loads, fits the viewport, and toggles sound', async ({ page }) => {
  await page.goto('./')

  await expect(page).toHaveTitle('Sinturon ni Bathala')
  await expect(page.getByRole('button', { name: /hold to ignite/i })).toBeVisible()

  const widths = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }))
  expect(widths.scrollWidth).toBeLessThanOrEqual(widths.clientWidth + 1)

  const mute = page.getByRole('button', { name: /sound (on|off)/i })
  await mute.click()
  await expect(mute).toHaveText(/sound off/i)
})
