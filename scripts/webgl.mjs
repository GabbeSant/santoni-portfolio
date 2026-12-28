import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import { preview } from 'vite'

// O relógio é o do requestAnimationFrame que chegou a renderer.render().
// Quadros saltados pelo limitador da cena não entram nas amostras.
function observe() {
  const stats = (window.glAudit = {
    mounts: 0, releases: [], peakActive: 0, frames: 0, duplicateTimes: 0, times: [],
  })
  window.__santoniGL = (event, info, now) => {
    const resources = { ...info.memory, programs: info.programs.length }
    if (event === 'mount') {
      stats.mounts++
      stats.peakActive = Math.max(stats.peakActive, stats.mounts - stats.releases.length)
    } else if (event === 'dispose') {
      stats.releases.push(resources)
    } else {
      if (stats.times.at(-1) === now) stats.duplicateTimes++
      stats.frames++
      stats.times.push(now)
      stats.current = { ...resources, calls: info.render.calls, triangles: info.render.triangles }
    }
  }
}

const browser = await chromium.launch({
  channel: process.env.PW_CHANNEL || 'chrome',
  args: ['--enable-unsafe-swiftshader'],
})
let server
try {
  if (!process.env.BASE_URL) server = await preview({ preview: { host: '127.0.0.1', port: 4186 } })
  const url = new URL(process.env.BASE_URL || server.resolvedUrls.local[0])
  assert.ok(['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname), 'Use uma prévia local')
  const desktop = { width: 1440, height: 900 }
  const context = await browser.newContext({ viewport: desktop, reducedMotion: 'no-preference' })
  const page = await context.newPage()
  const cdp = await context.newCDPSession(page)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error' || m.text().includes('INVALID_OPERATION')) errors.push(m.text())
  })
  page.setDefaultTimeout(10000)
  await page.addInitScript(observe)
  const hero = page.locator('.hero-art [data-live]')
  const skills = page.locator('.skills [data-live]')
  const cube = page.locator('.skills .crystal')
  const samples = {}
  async function sample(name, exercise = () => page.waitForTimeout(2200)) {
    await page.evaluate(() => (window.glAudit.times.length = 0))
    await exercise()
    const { times, current } = await page.evaluate(() => window.glAudit)
    assert.ok(times.length >= 2, 'Sem quadros em ' + name)
    const intervals = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b)
    const ms = (p) => +intervals[Math.ceil(p * intervals.length) - 1].toFixed(2)
    samples[name] = {
      frames: times.length,
      fps: +(intervals.length * 1000 / (times.at(-1) - times[0])).toFixed(1),
      medianMs: ms(0.5), p95Ms: ms(0.95), maxMs: ms(1), ...current,
    }
  }
  async function checkIdle() {
    await page.locator('[data-live]').waitFor({ state: 'detached' })
    const before = await page.evaluate(() => window.glAudit.frames)
    await page.waitForTimeout(400)
    assert.equal(await page.evaluate(() => window.glAudit.frames), before)
  }
  async function scrollToCube() {
    await cube.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await skills.waitFor()
    await page.waitForFunction(() => window.glAudit.current?.textures === 1)
  }

  await page.goto(url.href, { waitUntil: 'networkidle' })
  assert.equal(await page.locator('canvas').count(), 0)
  await page.mouse.move(740, 337)
  await hero.waitFor()
  const renderer = await hero.locator('canvas').evaluate((canvas) => {
    const gl = canvas.getContext('webgl2')
    const details = gl.getExtension('WEBGL_debug_renderer_info')
    return details ? gl.getParameter(details.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)
  })
  await sample('hero')
  await page.locator('.hero-art .crystal').click()
  await page.waitForFunction(() => window.glAudit.current.calls === 8)
  await page.mouse.wheel(0, 1400)
  await checkIdle()
  await scrollToCube()
  assert.equal(await page.locator('canvas').count(), 1)
  await sample('skills')
  const filters = page.locator('.skill-filters button[aria-pressed]')
  const nextTile = page.locator('.skill-grid button[aria-pressed="false"]').first()
  const count = await filters.count()
  assert.ok(count >= 7)
  const categories = new Set()
  await sample('interactions', async () => {
    for (let i = 1; i <= count * 2; i++) {
      await filters.nth(i % count).click()
      const previous = await cube.getAttribute('data-technology')
      await nextTile.click()
      assert.notEqual(await cube.getAttribute('data-technology'), previous)
      categories.add(await cube.getAttribute('data-category'))
      if (i % count === 0) await page.locator('.theme-button').click()
    }
  })
  assert.equal(categories.size, count - 1)
  await scrollToCube()

  const tab = await context.newPage()
  await tab.bringToFront()
  // No Playwright a emulação de foco pode manter as duas abas visíveis.
  const hidden = await page.evaluate(() => document.hidden)
  if (!hidden) await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await checkIdle()
  await tab.close()
  await page.bringToFront()
  if (!hidden) await page.evaluate(() => {
    delete document.hidden
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await skills.waitFor()
  await page.setViewportSize({ width: 390, height: 844 })
  await scrollToCube()
  await sample('compact')
  await page.setViewportSize(desktop)
  await scrollToCube()

  const memory = []
  const cycles = process.argv.includes('--long') ? 20 : 5
  for (let i = 0; i < cycles; i++) {
    await page.locator('.strip a').nth(i % 3).click()
    await page.locator('.case-page').waitFor()
    await page.locator('canvas').waitFor({ state: 'detached' })
    await page.locator('.header-row .brand').click()
    await page.locator('.hero-art').waitFor()
    await page.mouse.move(700 + i, 335)
    await hero.waitFor()
    await scrollToCube()
    await page.waitForTimeout(650)
    await cdp.send('HeapProfiler.collectGarbage')
    const { usedSize } = await cdp.send('Runtime.getHeapUsage')
    const { jsEventListeners, nodes } = await cdp.send('Memory.getDOMCounters')
    memory.push({ usedSize, jsEventListeners, nodes })
  }
  await page.locator('.playback').click()
  await page.locator('canvas').waitFor({ state: 'detached' })
  const { mounts, releases, peakActive, duplicateTimes } = await page.evaluate(() => window.glAudit)
  const result = {
    date: new Date().toISOString(), chrome: browser.version(), renderer,
    visibility: hidden ? 'tab' : 'simulated', samples, memory,
    mounts, releases, peakActive, duplicateTimes, errors,
  }
  const json = JSON.stringify(result, null, 2)
  console.log(json)
  await mkdir('.qa', { recursive: true })
  await writeFile(cycles === 20 ? '.qa/webgl-long.json' : '.qa/webgl.json', json + '\n')
  assert.equal(peakActive, 1)
  assert.equal(mounts, releases.length)
  assert.ok(releases.every((r) => r.geometries === 0 && r.textures === 0 && r.programs === 0))
  assert.equal(duplicateTimes, 0)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server?.close()
}
