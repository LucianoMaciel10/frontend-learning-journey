// @ts-check
import { test, expect } from '@playwright/test'

const LOCALHOST_URL = 'http://localhost:5173/'

test('comprobar si cuando se toca el boton, cambia la imagen', async ({ page }) => {
  await page.goto(LOCALHOST_URL)

  const button = page.getByRole('button')

  const initialSrcImg = await page.getAttribute('#img', 'src')

  await button.click()

  const newSrcImg = await page.getAttribute('#img', 'src')

  expect(newSrcImg).not.toBe(initialSrcImg)
})
