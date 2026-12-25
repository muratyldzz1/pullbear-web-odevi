import { expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import items from '../server-api/data/products.json'
function digest(path: string) {
  const bytes = readFileSync('public' + path)
  expect(bytes.length).toBeGreaterThan(128)
  return createHash('sha256').update(bytes).digest('hex')
}
it('her ürün için en az iki ayrı fotoğraf sağlar', () => {
  for (const p of items) {
    expect(p.images.length).toBeGreaterThanOrEqual(2)
    expect(new Set(p.images.map(digest)).size, p.id).toBe(p.images.length)
  }
})
it('80 giyim ürününün ikinci kareleri birbiriyle ve ilk pozlarla aynı değildir', () => {
  const models = items.filter((p) => p.images[1].startsWith('/gallery/'))
  const extras = new Set(models.map((p) => digest(p.images[1])))
  expect(extras.size).toBe(80)
  for (const p of models) expect(extras.has(digest(p.images[0]))).toBe(false)
})

it('giysi ve vitrin fotoğraflarının ilk ve ikinci karelerinde 1080 piksel genişliği korur', () => {
  const paths = new Set([
    '/img/hero0.webp',
    '/img/hero1.webp',
    ...items.filter((p) => p.images[1].startsWith('/gallery/')).flatMap((p) => p.images),
  ])
  expect(paths.size).toBe(128)
  for (const path of paths) {
    const bytes = readFileSync('public' + path)
    expect(bytes.toString('ascii', 8, 12)).toBe('WEBP')
    const code = bytes.toString('ascii', 12, 16)
    const width =
      code === 'VP8X'
        ? bytes.readUIntLE(24, 3) + 1
        : code === 'VP8L'
          ? (bytes.readUInt16LE(21) & 0x3fff) + 1
          : bytes.readUInt16LE(26) & 0x3fff
    expect(width, path).toBeGreaterThanOrEqual(1080)
  }
})

if (existsSync('public/yerel/selection.json')) {
  it('Türkiye kataloğunda tekil ürünler, ayrı fotoğraflar ve geçerli renk geçişleri var', () => {
    const rows = JSON.parse(
      readFileSync('public/yerel/selection.json', 'utf8'),
    ) as import('../types').Product[]
    expect(rows.length).toBeGreaterThanOrEqual(100)
    expect(new Set(rows.map(p => p.id)).size).toBe(rows.length)
    expect(new Set(rows.map(p => p.reference)).size).toBe(rows.length)
    expect(new Set(rows.map(p => p.category)).size).toBeGreaterThanOrEqual(10)
    expect(new Set(rows.map(p => p.brand)).size).toBeGreaterThanOrEqual(8)
    const photos = new Set(rows.flatMap(p => [...p.images, ...(p.gallery || [])]))
    expect(new Set([...photos].map(digest)).size).toBe(photos.size)
    for (const gender of ['kadin', 'erkek'] as const) {
      const menu = rows.filter(p => p.gender === gender)
      for (const group of ['triko', 'sweatshirt', 'parfum', 'tisort', 'ayakkabi', 'canta'])
        expect(menu.some(p => p.category === group), gender + '/' + group).toBe(true)
    }
    for (const p of rows) {
      expect(p.reference).toBeTruthy()
      if (p.alternate) expect(rows.find(q => q.id === p.alternate?.id)?.name).toBe(p.name)
      for (const files of [p.images, p.gallery || []]) {
        expect(files.length, p.id).toBeGreaterThanOrEqual(2)
        for (const path of files) expect(path).toMatch(/^\/yerel\/[\w-]+\.(webp|jpg)$/)
        expect(new Set(files.map(digest)).size, p.id).toBe(files.length)
      }
    }
  })
}
