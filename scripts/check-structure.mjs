import { strict as assert } from 'node:assert'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
const read = (path) => readFileSync(path, 'utf8')
const files = (dir) =>
  readdirSync(dir, { recursive: true }).filter((x) => x.endsWith('.vue') || x.endsWith('.ts'))
for (const [dir, minimum] of Object.entries({
  pages: 15,
  layouts: 4,
  'components/atoms': 15,
  'components/molecules': 12,
  'components/organisms': 8,
  stores: 5,
  composables: 6,
  middleware: 3,
})) {
  const items = files(dir)
  assert.ok(items.length >= minimum, dir)
  console.log(dir, items.length)
  for (const name of items) {
    const path = dir + '/' + name,
      src = read(path)
    if (name.endsWith('.vue')) assert.match(src, /<script setup lang="ts">/, path)
    if (['components/atoms', 'components/molecules'].includes(dir)) {
      assert.doesNotMatch(src, /use\w*Store\(|\$fetch\(|useFetch\(|useAsyncData\(/, path)
      const upper = dir.endsWith('atoms') ? ['molecules', 'organisms'] : ['organisms']
      for (const layer of upper)
        for (const child of files('components/' + layer)) {
          assert.ok(
            !src.includes('<' + child.replace('.vue', '') + ' ') &&
              !src.includes('<' + child.replace('.vue', '') + '>'),
            path + ' ← ' + child,
          )
        }
    }
  }
}
const dynamic = files('pages').filter((f) => f.includes('['))
assert.ok(dynamic.length >= 4)
console.log('Dinamik rotalar', dynamic.length)
const products = JSON.parse(read('server-api/data/products.json'))
const { brands, categories } = JSON.parse(read('server-api/data/catalog.json'))
const ids = new Set(products.map((p) => p.id))
assert.ok(
  ids.size === products.length && ids.size >= 100 && brands.length >= 8 && categories.length >= 10,
)
for (const p of products) {
  assert.ok(
    categories.some((c) => c.slug === p.category) && brands.some((b) => b.slug === p.brand),
    p.id,
  )
  if (p.alternate) assert.ok(ids.has(p.alternate.id))
  assert.ok(
    p.sizes.length &&
      p.images.length >= 2 &&
      new Set(p.images).size === p.images.length &&
      p.images.every((im) => existsSync('public' + im)),
    p.id,
  )
}
console.log('Örnek katalog · Ürün', ids.size, 'Kategori', categories.length, 'Marka', brands.length)
if (existsSync('public/yerel/selection.json')) {
  const rows = JSON.parse(read('public/yerel/selection.json'))
  const groups = new Set(rows.map(p => p.category))
  const labels = new Set(rows.map(p => p.brand))
  const urls = new Set(rows.flatMap(p => [...p.images, ...p.gallery]))
  assert.ok(new Set(rows.map(p => p.id)).size === rows.length && rows.length >= 100)
  assert.ok(groups.size >= 10 && labels.size >= 8)
  for (const path of urls) assert.ok(path.startsWith('/yerel/') && existsSync('public' + path), path)
  console.log('Türkiye kataloğu · Ürün', rows.length, 'Kategori', groups.size, 'Marka', labels.size, 'Fotoğraf', urls.size)
}
