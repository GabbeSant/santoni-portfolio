import { test, expect, type Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const paths = [
  '/',
  '/projects',
  '/projects/aura',
  '/projects/hemec',
  '/projects/cafeserra',
  '/artwork',
  '/404',
]
const sizes = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
]

async function loaded(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      [...document.images].map((image) => {
        image.loading = 'eager'
        return image.decode()
      }),
    )
  })
}
async function noOverflow(page: Page) {
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(1)
}

for (const [width, height] of sizes) {
  test(`capa, imagens e limites em ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await loaded(page)
    await noOverflow(page)
    await expect(page.locator('.hero-title')).toBeInViewport()
    const clear = await page.locator('.hero-copy .btn').evaluateAll((links) =>
      links.every((link) => {
        const rect = link.getBoundingClientRect()
        const hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + 12)
        return hit && link.contains(hit)
      }),
    )
    expect(clear).toBeTruthy()
    await page.locator('.language').click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await noOverflow(page)
  })
}

for (const route of paths) {
  test(`HTML de ${route} com acesso direto, idioma e tema`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    await page.goto(route)
    await expect(page.locator('#root')).toHaveAttribute('data-page', route)
    await expect(page.locator('h1')).toHaveCount(1)
    await loaded(page)
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      await page.title(),
    )
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/)
    await page.locator('.theme-button').click()
    await page.locator('.language').click()
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('.header-row nav')).toContainText('Projects')
    await expect(page.locator('.contact-band')).toContainText('LinkedIn')
    await loaded(page)
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 840 })
      await noOverflow(page)
    }
    expect(errors).toEqual([])
  })
}
test('teclado, atalhos e navegação entre projetos', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.locator('.skip-link')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.locator('.hero-copy .primary').click()
  await expect(page.locator('#projects')).toBeInViewport()
  await expect(page.locator('.header-row nav [aria-current]')).toHaveText('Projetos')
  await page.locator('.feature-aura .btn').click()
  for (const slug of ['aura', 'hemec', 'cafeserra', 'aura']) {
    await expect(page).toHaveURL(new RegExp('/projects/' + slug + '$'))
    await expect(page.locator('.case-links a').first()).toHaveAttribute(
      'href',
      /^https:\/\/github.com\/GabbeSant\//,
    )
    await page.locator('.next-project').click()
  }
  await page.locator('.header-row .brand').click()
  await page.locator('.strip a').nth(1).click()
  await expect(page).toHaveURL(/projects\/hemec$/)
  await page.locator('.evidence button').first().click()
  await expect(page.locator('.lightbox')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('.evidence button').first()).toBeFocused()
})

test('menu móvel, sobre, contato, mascote e retorno', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/projects/hemec')
  await page.locator('.open-menu').click()
  await expect(page.locator('dialog.menu')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('.open-menu')).toBeFocused()
  for (const id of ['about', 'contact']) {
    await page.locator('.open-menu').click()
    await page.locator(`.menu a[href="/#${id}"]`).click()
    await expect(page.locator('dialog.menu')).toBeHidden()
    await expect(page.locator('#' + id)).toBeInViewport()
  }
  await expect(page.locator('.contact-band a').first()).toHaveAttribute(
    'href',
    /^https:\/\/www.linkedin.com\/in\/gabriel-santoni-espindola\//,
  )
  await page.locator('.mascot').click()
  await expect(page.locator('.mascot')).toHaveAttribute('aria-pressed', 'true')
  await page.locator('.footer-line .text-link').click()
  await expect(page.locator('h1')).toBeInViewport()
})

test('galeria, filtros, teclado e restauração de foco', async ({ page }) => {
  await page.goto('/artwork')
  const work = page.locator('.gallery button')
  const local = Boolean(process.env.TEST_LOCAL_STUDIES)
  await expect(work).toHaveCount(local ? 14 : 9)
  const filters: [string, number][] = [['Tradicional', 7], ['Digital', 2]]
  if (local) filters.push(['Design gráfico', 5])
  else {
    await expect(page.locator('.filters')).not.toContainText('Design gráfico')
    await page.goto('/artwork?filter=design')
    await expect(work).toHaveCount(9)
  }
  for (const [name, count] of filters) {
    await page.getByRole('button', { name, exact: true }).click()
    await expect(work).toHaveCount(count)
    if (count === 5) {
      await expect(work.first()).toContainText('David')
      await expect(work.nth(1)).toContainText('Eren')
    }
  }
  await page.getByRole('button', { name: 'Autoral', exact: true }).click()
  await expect(work).toHaveCount(2)
  await expect(work.first()).toContainText('Coruja japonesa')
  await expect(work.last()).toContainText('Nocti')
  await page.locator('.filters button').last().click()
  await expect(work).toHaveCount(7)
  await work.first().focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#slide-title')).toHaveText('Hollow Knight')
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('#slide-title')).toHaveText('Spike Spiegel')
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('Escape')
  await expect(work.first()).toBeFocused()
})

test('diagramas, competências e caminho desconhecido', async ({ page }) => {
  await page.goto('/projects/cafeserra')
  await page.getByRole('button', { name: 'main', exact: true }).click()
  await page.locator('.pipeline li button').last().click()
  await expect(page.locator('.pipeline [aria-live]')).toContainText('produção')
  await page.getByRole('button', { name: 'develop' }).click()
  await expect(page.locator('.pipeline [aria-live]')).toContainText('homologação')
  await page.goto('/nao-existe')
  await expect(page.locator('h1')).toContainText('404')
  await page.locator('.missing .btn').click()
  const backend = page.getByRole('button', { name: 'Programação & Back-end', exact: true })
  await backend.click()
  await expect(backend).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.skill-grid')).not.toContainText('React')
  await page.locator('.skill-grid').getByRole('button', { name: 'Java', exact: true }).click()
  await expect(page.locator('.skill-detail h3')).toHaveText('Java')
  await expect(page.locator('.skill-detail a[href="/projects/hemec"]')).toBeVisible()
})

test('redução de movimento sem importar o renderizador', async ({ page }) => {
  await page.goto('/')
  await page.locator('.hero-art .crystal').click()
  await expect(page.locator('.hero-art .flat-cube i')).toHaveCount(8)
  await expect(page.locator('.playback')).toBeHidden()
  await page.locator('.skill-grid').getByRole('button', { name: 'Docker', exact: true }).click()
  await expect(page.locator('.skills .flat-cube')).toBeVisible()
  await expect(page.locator('.skill-detail a[href="/projects/cafeserra"]')).toBeVisible()
  expect(
    await page.evaluate(() =>
      performance.getEntriesByType('resource').some((e) => e.name.includes('/scene-')),
    ),
  ).toBe(false)
})

test('fallback sem WebGL e pausa persistente', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(this: HTMLCanvasElement, type: string, ...params: unknown[]) {
        return type.includes('webgl') ? null : Reflect.apply(get, this, [type, ...params])
      },
    })
  })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.mouse.move(760, 356)
  await page.waitForLoadState('networkidle')
  await expect(page.locator('.hero-art .flat-cube')).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.locator('.skill-grid').getByRole('button', { name: 'Python', exact: true }).click()
  await expect(page.locator('.skills .flat-cube')).toBeVisible()
  await expect(page.locator('.skill-detail h3')).toHaveText('Python')
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.locator('.playback').click()
  await page.reload()
  await expect(page.locator('.playback')).toHaveAccessibleName('Retomar animações')
})

test('cubo WebGL, recuperação de contexto, scroll e pausa', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.mouse.move(761, 356)
  const live = page.locator('.hero-art [data-live=true]')
  await expect(live).toBeVisible()
  await page.locator('.hero-art .crystal').click()
  await expect(page.locator('.hero-art .crystal')).toHaveAttribute('data-split', 'true')
  const simulated = await page.locator('canvas').evaluate((el: HTMLCanvasElement) => {
    const ext = el.getContext('webgl2')?.getExtension('WEBGL_lose_context')
    if (!ext) return false
    ext.loseContext()
    setTimeout(() => ext.restoreContext(), 900)
    return true
  })
  expect(simulated).toBeTruthy()
  await expect(page.locator('.hero-art .flat-cube')).toBeVisible()
  await expect(live).toBeVisible()
  await page.locator('.skills').scrollIntoViewIfNeeded()
  await expect(page.locator('.skills [data-live=true]')).toBeVisible()
  await page.locator('.skill-grid').getByRole('button', { name: 'Java', exact: true }).click()
  await expect(page.locator('.skills .crystal')).toHaveAttribute('data-category', 'backend')
  await expect(page.locator('.skills .crystal')).toHaveAttribute('data-technology', 'java')
  await expect(page.locator('.skills [data-live=true] canvas')).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(1)
  await page.locator('.playback').click()
  await expect(page.locator('canvas')).toHaveCount(0)
  await page.locator('.playback').click()
  await expect(page.locator('canvas')).toHaveCount(1)
})

test('documentos pré-renderizados e âncoras antes da hidratação', async ({ page }) => {
  await page.goto('/')
  const broken = await page.evaluate(async (routes) => {
    const pages = new Map<string, Document>()
    const failures: string[] = []
    for (const path of routes) {
      const response = await fetch(path)
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html')
      const valid = response.ok || (path === '/404' && response.status === 404)
      const prerendered = doc.getElementById('root')?.dataset.page === path && doc.querySelector('h1')
      if (!valid || !prerendered) failures.push(path)
      pages.set(path, doc)
    }
    for (const [path, doc] of pages) {
      for (const link of doc.querySelectorAll('a[href]')) {
        const url = new URL(link.getAttribute('href')!, location.origin + path)
        if (url.origin !== location.origin) continue
        if (url.pathname.endsWith('.pdf')) {
          const pdf = await fetch(url, { method: 'HEAD' })
          if (!pdf.ok || !pdf.headers.get('content-type')?.includes('application/pdf')) {
            failures.push(url.href)
          }
          continue
        }
        const target = pages.get(url.pathname)
        if (!target || (url.hash && !target.getElementById(url.hash.slice(1)))) {
          failures.push(path + ' → ' + url.href)
        }
      }
    }
    return failures
  }, paths)
  expect(broken).toEqual([])
})

for (const route of paths) {
  test('axe WCAG A e AA ' + route, async ({ page }) => {
    await page.goto(route)
    await loaded(page)
    for (const variant of ['desktop', 'mobile']) {
      if (variant === 'mobile') {
        await page.setViewportSize({ width: 390, height: 844 })
        await page.locator('.language').click()
        await page.locator('.theme-button').click()
      }
      const scan = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      expect(
        scan.violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
        variant,
      ).toEqual([])
    }
  })
}
