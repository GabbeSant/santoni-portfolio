import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { render, paths, metadata } from '../.cache/server/server.js'

const base = await readFile('dist/index.html', 'utf8')
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const urls = []
await mkdir('dist/projects', { recursive: true })
for (const path of paths) {
  const { title, description, image, url, locale, ld, is404 } = metadata(path, 'pt')
  if (url && !/^https?:\/\//.test(url)) throw new Error('VITE_SITE_URL precisa de uma URL absoluta.')
  if (url) urls.push(url)
  const head = [
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:locale" content="${locale}">`,
    `<meta property="og:image" content="${escape(image)}">`,
    `<meta name="twitter:title" content="${escape(title)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    `<meta name="twitter:image" content="${escape(image)}">`,
    url &&
      `<link rel="canonical" href="${escape(url)}"><meta property="og:url" content="${escape(url)}">`,
    is404 && '<meta name="robots" content="noindex">',
    `<script id="schema" type="application/ld+json">${ld.replaceAll('<', '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
  const html = base
    .replace(/<title>.*?<\/title>/, '<title>' + escape(title) + '</title>')
    .replace(
      /<meta name="description".*?>/,
      `<meta name="description" content="${escape(description)}">`,
    )
    .replace('<!--metadata-->', head)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${path}">${render(path)}</div>`)
  await writeFile('dist' + (path === '/' ? '/index' : path) + '.html', html)
}
if (urls.length) {
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => '<url><loc>' + escape(u) + '</loc></url>').join('')}</urlset>`,
  )
  await writeFile(
    'dist/robots.txt',
    'User-agent: *\nAllow: /\nSitemap: ' + new URL('/sitemap.xml', urls[0]).href + '\n',
  )
}
console.log(paths.length, 'páginas pré-renderizadas.')
