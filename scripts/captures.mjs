import { mkdir } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { preview } from 'vite'

const out = 'docs/screenshots'
await mkdir(out, { recursive: true })
const server = await preview({ preview: { host: '127.0.0.1', port: 4175 } })
const url = server.resolvedUrls.local[0]
const browser = await chromium.launch({
  channel: process.env.PW_CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
try {
  const page = await browser.newPage({ locale: 'pt-BR' })
  page.setDefaultTimeout(15000)
  const save = (name, fullPage = false) =>
    page.screenshot({
      path: `${out}/${name}.jpg`,
      fullPage,
      type: 'jpeg',
      quality: 90,
    })
  async function ready() {
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = 'eager'
          return img.decode()
        }),
      )
    })
  }
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [1200, 795],
  ]) {
    await page.setViewportSize({ width, height })
    await page.goto(url)
    await ready()
    await page.mouse.move(width * 0.54, height * 0.45)
    await page.locator('.hero-art [data-live]').waitFor()
    await page.waitForTimeout(1000)
    if (width === 1200) {
      await page.screenshot({
        path: 'public/social.jpg',
        type: 'jpeg',
        quality: 91,
        clip: { x: 0, y: 70, width: 1200, height: 630 },
      })
    } else await save(width === 1440 ? 'desktop' : 'mobile')
  }

  async function section(selector, name) {
    await page.locator(selector).evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }))
    if (selector === '#skills') await page.locator('.skills [data-live]').waitFor()
    await page.waitForTimeout(900)
    await save(name)
  }
  await page.setViewportSize({ width: 1440, height: 900 })
  await section('#skills', 'skills')
  await page.locator('.skill-filters button').nth(2).click()
  await section('#skills', 'skills-backend')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('.skill-filters button').first().click()
  await page.locator('.skill-grid button').nth(4).click()
  await page.locator('.language').click()
  await page.locator('.theme-button').click()
  await section('#skills', 'skills-mobile')
  await page.locator('.language').click()
  await page.locator('.theme-button').click()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto(url)
  await ready()
  await save('home', true)
  await page.locator('#archive').screenshot({ path: out + '/archive.jpg', quality: 90 })
  await page.locator('#archive [data-slug=etegames] .card-action').click()
  await page.locator('.project-dialog[open]').waitFor()
  await ready()
  await save('project-detail')
  await page.keyboard.press('Escape')
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.locator('.theme-button').click()
  await page.locator('.language').click()
  await save('light-en')
  await page.locator('.language').click()
  await page.locator('.theme-button').click()
  for (const path of [
    'projects',
    'projects/aura',
    'projects/hemec',
    'projects/cafeserra',
    'artwork',
    '404',
  ]) {
    await page.goto(url + path)
    await ready()
    await save(path.split('/').pop(), true)
    if (path === 'projects') {
      await page.locator('.language').click()
      await page.locator('.theme-button').click()
      await page.locator('button[data-view=list]').click()
      await page.locator('select[name=tech]').selectOption('java')
      await page.locator('.catalog-results[data-view=list]').waitFor()
      await save('projects-list')
      await page.locator('.language').click()
      await page.locator('.theme-button').click()
    }
  }
} finally {
  await browser.close()
  await server.close()
}
