import { readFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'
import sharp from 'sharp'

// A mesma tipografia local do portfólio. Nenhuma requisição à rede.
async function resource(path, mime) {
  const data = await readFile(path, 'base64')
  return 'data:' + mime + ';base64,' + data
}

const root = 'art-sources/archive/'
const covers = ['labs', 'python', 'etegames', 'ronaldo', 'smart']
const selected = process.argv.slice(2)
for (const name of selected) {
  if (!covers.includes(name)) throw new Error('Capa desconhecida — ' + name)
}
const anton = await resource(
  'node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2',
  'font/woff2',
)
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || 'chrome' })
try {
  const page = await browser.newPage({
    viewport: { width: 960, height: 540 },
    deviceScaleFactor: 2,
    offline: true,
    javaScriptEnabled: false,
  })
  for (const name of selected.length ? selected : covers) {
    let svg = await readFile(root + name + '.svg', 'utf8')
    for (const [attr, path] of svg.matchAll(/href="([a-z-]+\.png)"/g)) {
      const image = await resource(root + path, 'image/png')
      svg = svg.replaceAll(attr, 'href="' + image + '"')
    }
    await page.setContent(`<!doctype html><style>
      @font-face { font-family: Anton; src: url(${anton}); }
      body { margin: 0 } svg { display: block }
    </style>${svg}`)
    await page.evaluate(() => document.fonts.ready)
    const art = await page.screenshot()
    for (const width of [480, 960]) {
      const path = `public/artwork/projects/${name}-${width}.webp`
      const { size } = await sharp(art).resize(width).webp({ quality: 83, effort: 6 }).toFile(path)
      console.log(path, (size / 1024).toFixed(1) + ' KiB')
    }
  }
} finally {
  await browser.close()
}
