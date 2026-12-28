import sharp from 'sharp'
import { mkdir, readdir, copyFile } from 'node:fs/promises'

async function convert(source, name, widths, quality) {
  for (const width of widths) {
    const target = `public/artwork/${name}-${width}.webp`
    const info = await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5, alphaQuality: 95 })
      .toFile(target)
    console.log(target, info.width, info.height, Math.round(info.size / 1024), 'KiB')
  }
}

for (const folder of ['characters', 'projects', 'illustrations']) {
  await mkdir('public/artwork/' + folder, { recursive: true })
}
await convert('art-sources/gabriel.png', 'characters/gabriel', [540, 690], 80)
await convert('art-sources/gabriel.png', 'characters/gabriel', [860, 1254], 86)
await convert('art-sources/pet.png', 'characters/ourico', [400, 860], 87)
await convert('art-sources/coffee.png', 'projects/coffee', [240, 720, 1440], 79)

const names = ['shadows', 'japanese-owl', 'sonic', 'goku', 'sonic-exe', 'undertale', 'spike', 'rick']
const refs = (await readdir('references/illustrations')).filter((file) => file.endsWith('.webp')).sort()
for (const [i, name] of names.entries()) {
  const original = 'references/illustrations/' + refs[i]
  const slug = 'illustrations/' + name
  await copyFile(original, `public/artwork/${slug}.webp`)
  await convert(original, slug, [420], 84)
}
