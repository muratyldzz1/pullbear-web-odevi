import { expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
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
