import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Locator, type Page } from '@playwright/test'

const archive = ['labs', 'python', 'etegames', 'ronaldo', 'smart']
const all = ['aura', 'hemec', 'cafeserra', ...archive]

async function slugs(cards: Locator) {
  return cards.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-slug')))
}

async function checkWidth(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  expect(overflow).toBeLessThanOrEqual(1)
}

test.afterEach(async ({ page }) => {
  const logs = await page.consoleMessages()
  expect(logs.filter((m) => m.type() === 'error').map((m) => m.text())).toEqual([])
  expect(await page.pageErrors()).toEqual([])
})

test('grade, cristal e catálogo em doze larguras e com texto ampliado', async ({ page }) => {
  const sizes = [
    [320, 568], [360, 800], [375, 812], [390, 844], [430, 932], [768, 1024], [1024, 768],
    [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440],
  ]
  await page.goto('/#skills')
  await page.evaluate(() => document.fonts.ready)
  const cube = page.locator('#skills .crystal')
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height })
    await checkWidth(page)
    await cube.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await cube.click()
    await expect(cube).toHaveAttribute('data-split', 'false')
    await cube.click()
    const below = await page.locator('.skill-copy p').evaluate((el) =>
      el.getBoundingClientRect().top - document.querySelector('.skills .crystal')!.getBoundingClientRect().bottom,
    )
    if (width <= 520) expect(below).toBeGreaterThanOrEqual(0)
  }
  await page.locator('.language').click()
  await page.goto('/projects')
  for (const view of ['grid', 'list']) {
    await page.locator('button[data-view=' + view + ']').click()
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height })
      await checkWidth(page)
    }
  }
  await page.setViewportSize({ width: 768, height: 1024 })
  await page.addStyleTag({ content: 'html { font-size: 125% }' })
  await checkWidth(page)
})

test('competências visíveis, ícones locais e filtros que cobrem a grade inteira', async ({ page }) => {
  await page.goto('/#skills')
  const controls = page.locator('.skill-filters')
  const grid = page.locator('.skill-grid')
  const skills = grid.locator('button')
  await expect(skills).toHaveCount(35)
  const initial = await skills.allTextContents()
  for (const name of ['React', 'Java', 'Python', 'Docker', 'AWS']) {
    await expect(grid.getByRole('button', { name, exact: true })).toBeVisible()
  }
  await expect(page.locator('.skill-detail h3')).toHaveText('React')
  // Um <use> cujo símbolo não existe ainda ocupa uma caixa SVG, mas sem desenho.
  await expect.poll(() => skills.evaluateAll((buttons) =>
    buttons.filter((button) => {
      const icon = button.querySelector('svg use')
      return icon instanceof SVGUseElement && icon.getBBox().width > 0
    }).length,
  )).toBe(initial.length)

  const combined: string[] = []
  for (const [name, sample] of [
    ['Front-end', 'React'],
    ['Programação & Back-end', 'Python'],
    ['Dados', 'SQLite'],
    ['Cloud & DevOps', 'Docker'],
    ['Automação', 'Rockwell'],
    ['Criatividade', 'Ilustração'],
  ]) {
    const filter = controls.getByRole('button', { name, exact: true })
    await filter.click()
    await expect(filter).toHaveAttribute('aria-pressed', 'true')
    await expect(controls.locator('[aria-pressed=true]')).toHaveCount(1)
    await expect(grid).toContainText(sample)
    await expect(grid.locator('[aria-pressed=true]')).toHaveCount(1)
    if (name === 'Dados' || name === 'Criatividade') {
      const tool = name === 'Dados' ? 'Microsoft Excel' : 'Canva'
      await grid.getByRole('button', { name: tool, exact: true }).click()
      await expect(page.locator('.skill-detail h3')).toHaveText(tool)
      if (tool === 'Canva') {
        const links = page.locator('.skill-detail a')
        if (process.env.TEST_LOCAL_STUDIES) await expect(links).toHaveAttribute('href', '/artwork?filter=design')
        else await expect(links).toHaveCount(0)
      }
    }
    if (name === 'Programação & Back-end' || name === 'Automação') {
      const entries = name === 'Automação'
        ? [['Structured Text (ST)', 'st', 'RSLogix 5000']]
        : [['C', 'c', 'primeiro semestre'], ['PHP', 'php', 'terceiro semestre']]
      for (const [label, id, context] of entries) {
        await grid.getByRole('button', { name: label, exact: true }).press('Enter')
        await expect(page.locator('.skill-detail p')).toContainText(context)
        await expect(page.locator('.skills .flat-cube use')).toHaveAttribute('href', '/technology.svg#' + id)
        if (id === 'st') {
          await page.locator('.skill-detail button').filter({ hasText: 'RonaldoV4' }).click()
          await expect(page.locator('.project-dialog img')).toHaveAttribute('src', /industrial-automation-station/)
          await page.keyboard.press('Escape')
        }
      }
    }
    combined.push(...await skills.allTextContents())
  }
  expect(combined.sort()).toEqual([...initial].sort())
  await controls.getByRole('button', { name: 'Todas', exact: true }).click()
  await expect(skills).toHaveText(initial)
})

test('setas na grade, evidência do ETEGAMES e estudo de caso do HEMEC', async ({ page }) => {
  await page.goto('/#skills')
  const grid = page.locator('.skill-grid')
  const detail = page.locator('.skill-detail')
  const react = grid.getByRole('button', { name: 'React', exact: true })
  const java = grid.getByRole('button', { name: 'Java', exact: true })
  await react.focus()
  await page.keyboard.press('ArrowRight')
  await expect(java).toBeFocused()
  await expect(java).toHaveAttribute('aria-pressed', 'true')
  await expect(detail.locator('h3')).toHaveText('Java')
  const evidence = detail.getByRole('button', { name: /ETEGAMES/ })
  await evidence.press('Enter')
  await expect(page.locator('.project-dialog h2')).toContainText('ETEGAMES')
  await page.keyboard.press('Escape')
  await expect(evidence).toBeFocused()
  await java.press('Home')
  await expect(react).toBeFocused()
  await expect(detail.locator('h3')).toHaveText('React')
  await detail.locator('a[href="/projects/hemec"]').press('Enter')
  await expect(page).toHaveURL(/\/projects\/hemec$/)
  await expect(page.locator('h1')).toHaveText('HEMEC')
})

test('cinco projetos adicionais com capas, detalhes, repositórios e retorno do foco', async ({ page }) => {
  await page.goto('/#archive')
  const cards = page.locator('#archive .project-card')
  await expect.poll(() => slugs(cards)).toEqual(archive)
  const dialog = page.locator('dialog.project-dialog')
  for (const slug of archive) {
    const card = page.locator('#archive [data-slug="' + slug + '"]')
    const action = card.locator('button.card-action')
    await expect(card.locator('img').first()).toHaveAttribute('alt', /\S/)
    await action.press('Enter')
    await expect(dialog).toBeVisible()
    await expect(dialog.locator('h2')).toContainText(new RegExp(slug, 'i'))
    await expect(dialog.locator('a[href^="https://github.com/GabbeSant/"]')).toHaveCount(
      slug === 'ronaldo' ? 0 : 1,
    )
    expect(await dialog.evaluate((node) => node.contains(document.activeElement))).toBe(true)
    await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden')
    await dialog.evaluate((node) =>
      Promise.all([...node.querySelectorAll('img')].map((image) => image.decode())),
    )
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(action).toBeFocused()
  }
})

test('catálogo combina filtros, busca, lista, limpeza e volta do estudo de caso', async ({ page }) => {
  await page.goto('/projects')
  const catalog = page.locator('.catalog')
  const cards = catalog.locator('.project-card')
  const search = catalog.locator('input[type=search]')
  const tech = catalog.locator('select[name=tech]')
  const category = catalog.locator('button[data-category=backend]')
  await expect.poll(() => slugs(cards)).toEqual(all)
  await category.click()
  await expect(category).toHaveAttribute('aria-pressed', 'true')
  await tech.selectOption('java')
  await expect(catalog.locator('[data-slug=etegames]')).toBeVisible()
  await expect(catalog.locator('[data-slug=labs]')).toHaveCount(0)
  await catalog.locator('button[data-view=list]').click()
  await expect(catalog.locator('.catalog-results')).toHaveAttribute('data-view', 'list')
  await search.fill('eteGames')
  await expect(search).toBeFocused()
  await expect(cards).toHaveCount(1)
  await expect(cards).toHaveAttribute('data-slug', 'etegames')
  await expect(page).toHaveURL(({ searchParams }) =>
    searchParams.get('category') === 'backend' &&
    searchParams.get('tech') === 'java' &&
    searchParams.get('q')?.toLowerCase() === 'etegames' &&
    searchParams.get('view') === 'list',
  )
  await page.reload()
  await expect(tech).toHaveValue('java')
  await expect(cards).toHaveCount(1)
  await expect(catalog.locator('button[data-view=list]')).toHaveAttribute('aria-pressed', 'true')
  await cards.locator('button.card-action').click()
  await expect(page.locator('.project-dialog h2')).toHaveText('ETEGAMES')
  await page.keyboard.press('Escape')
  await expect(cards.locator('button.card-action')).toBeFocused()

  await search.fill('zzzz-inexistente')
  await expect(cards).toHaveCount(0)
  await expect(catalog).toContainText(/nenhum|sem resultados|não encontr|nada/i)
  await catalog.getByRole('button', { name: /Limpar filtros/i }).first().click()
  await expect(search).toHaveValue('')
  await expect(cards).toHaveCount(all.length)
  await expect(page).toHaveURL(({ searchParams }) =>
    ['tech', 'category', 'q'].every((key) => !searchParams.has(key)),
  )
  await catalog.locator('button[data-view=grid]').click()
  await expect(catalog.locator('.catalog-results')).toHaveAttribute('data-view', 'grid')
  await search.fill('cafeserra')
  await expect(cards).toHaveCount(1)
  await cards.locator('a.card-action').click()
  await expect(page).toHaveURL(/\/projects\/cafeserra$/)
  await page.goBack()
  await expect(search).toHaveValue('cafeserra')
  await expect(cards).toHaveCount(1)
  await expect(cards).toHaveAttribute('data-slug', 'cafeserra')
})

test.describe('toque', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } })
  test('competências, lista e diálogo em inglês claro com verificação axe', async ({ page }) => {
    await page.goto('/#skills')
    await page.locator('.language').tap()
    await page.locator('.theme-button').tap()
    await page.locator('.skill-grid').getByRole('button', { name: 'Python', exact: true }).tap()
    await expect(page.locator('.skill-detail h3')).toHaveText('Python')
    await checkWidth(page)
    await page.goto('/projects?view=list&tech=python')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await expect(page.locator('.catalog-results')).toHaveAttribute('data-view', 'list')
    await expect(page.locator('.catalog select[name=tech]')).toHaveValue('python')
    const action = page.locator('.catalog [data-slug=python] button.card-action')
    await action.tap()
    const dialog = page.locator('dialog.project-dialog')
    await expect(dialog).toHaveAccessibleName(/Python/)
    const scan = await new AxeBuilder({ page })
      .include('dialog.project-dialog')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect(scan.violations.map((v) => [v.id, v.nodes.map((n) => n.failureSummary)])).toEqual([])
    for (const width of [320, 360, 390, 430, 768]) {
      await page.setViewportSize({ width, height: 844 })
      expect(await dialog.evaluate((d) => d.scrollWidth - d.clientWidth)).toBeLessThanOrEqual(1)
      await checkWidth(page)
    }
    await dialog.getByRole('button', { name: 'Close' }).tap()
    await expect(action).toBeFocused()
    await checkWidth(page)
  })
})
