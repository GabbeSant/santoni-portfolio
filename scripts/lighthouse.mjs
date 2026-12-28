import { execFile } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { promisify } from 'node:util'
import { preview } from 'vite'

const run = promisify(execFile)
const metrics = [
  'first-contentful-paint', 'largest-contentful-paint', 'cumulative-layout-shift',
  'total-blocking-time', 'speed-index', 'total-byte-weight',
]
const profiles = ['mobile', 'desktop']
const rows = { mobile: [], desktop: [] }
const dir = '.qa/lighthouse'
await mkdir(dir, { recursive: true })
const server = await preview({ preview: { host: '127.0.0.1', port: 4182 } })
const report = {}
try {
  for (let i = 1; i <= 3; i++) {
    for (const device of profiles) {
      const out = dir + '/' + device + '-' + i + '.json'
      await run(process.execPath, [
        'node_modules/lighthouse/cli/index.js', server.resolvedUrls.local[0],
        '--quiet', '--output=json', '--output-path=' + out,
        '--only-categories=performance,accessibility,best-practices,seo',
        '--chrome-flags=--headless --disable-extensions',
        ...(device === 'desktop' ? ['--preset=desktop'] : []),
      ], { windowsHide: true })
      const data = JSON.parse(await readFile(out, 'utf8'))
      if (data.runtimeError) throw new Error(data.runtimeError.message)
      report.lighthouse = data.lighthouseVersion
      report.host = data.userAgent
      const row = { time: data.fetchTime }
      for (const [id, entry] of Object.entries(data.categories)) row[id] = Math.round(entry.score * 100)
      for (const key of metrics) row[key] = data.audits[key].numericValue
      rows[device].push(row)
      console.log(device, i, row.performance, row['largest-contentful-paint'])
    }
  }
  report.samples = profiles.map((device) => {
    const median = {}
    for (const key of Object.keys(rows[device][0])) {
      if (key !== 'time') median[key] = rows[device].map((r) => r[key]).sort((a,b) => a - b)[1]
    }
    return { device, rows: rows[device], median }
  })
  await writeFile(dir + '/summary.json', JSON.stringify(report, null, 2) + '\n')
} finally {
  await server.close()
}
