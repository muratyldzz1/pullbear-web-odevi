import { strict as assert } from 'node:assert'
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const base = 'http://127.0.0.1:' + (process.env.PORT || '3000')
const table = readFileSync('README.md', 'utf8')
const pages = [...table.matchAll(/^\| (\/[^ ]*) \| (SSR|SSG|CSR) \|/gm)]
const files = readdirSync('pages', { recursive: true }).filter((name) => name.endsWith('.vue'))
const pathFor = (name) => '/' + name.replace(/\.vue$/, '').replace(/(^|\/)index$/, '')
assert.deepEqual(pages.map((row) => row[1]).sort(), files.map(pathFor).sort())
const counts = { SSR: 0, SSG: 0, CSR: 0 }
for (const [, path, mode] of pages) {
  const route = path
    .replace('[id]', path.startsWith('/urun') ? '1009' : 'PB10001')
    .replace('/kategori/[slug]', '/kategori/yeni')
    .replace('/marka/[slug]', '/marka/stwd')
    .replace('/kampanya/[slug]', '/kampanya/party')
  const res = await fetch(base + route)
  assert.equal(res.status, 200, path)
  const html = await res.text()
  assert.equal(existsSync('.output/public' + route + '/index.html'), mode === 'SSG', path)
  assert.equal(html.includes('<main'), mode !== 'CSR', path)
  if (mode !== 'CSR') {
    for (const key of [
      '<title>',
      'property="og:title"',
      'property="og:description"',
      'property="og:image"',
      'name="description"',
    ])
      assert.ok(html.includes(key), path + ' ' + key)
  }
  counts[mode]++
}
// Açılışın doğru vitrini seçtiğini ve çiftli seçimin hâlâ erişilebilir olduğunu denetle.
for (const [path, target] of [['/', '/erkek'], ['/?gender=kadin', '/kadin']]) {
  const result = await fetch(base + path)
  assert.equal(new URL(result.url).pathname, target)
  assert.ok((await result.text()).includes('/kategori/yeni?gender=' + target.slice(1)), target)
}
const picker = await fetch(base + '/?secim=1')
const home = await picker.text()
assert.ok(home.includes('class="hero"') && home.includes('href="/kadin"') && home.includes('href="/erkek"'))
const missing = await fetch(base + '/bilinmeyen-sayfa')
assert.equal(missing.status, 404)
console.log('Tablo, sayfa dosyaları, HTML, meta etiketleri ve 404 doğrulandı.', counts)
