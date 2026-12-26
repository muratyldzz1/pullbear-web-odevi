import assert from 'node:assert/strict'
import { existsSync, readFileSync as read, readdirSync, statSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
// Git kopyasında video kökte, UBS tesliminde kaynak klasörünün yanındadır.
const includeVideo = process.argv.includes('--video')
const text = (path) => read(path, 'utf8')
for (const path of [
  'AGENTS.md',
  'AI-LOG.md',
  'README.md',
  'EKRANLAR.md',
  'DENETIM.md',
  'SAVUNMA.md',
  '.env.example',
  'firestore.rules',
  'rapor.pdf',
  'FOTOGRAFLAR.md',
  'server-api/data/catalog.json',
  'server-api/data/products.json',
  'package-lock.json',
])
  assert.ok(statSync(path).size > 0, path)
const guide = text('README.md')
const inventory = text('EKRANLAR.md')
const routes = [...guide.matchAll(/^\| (\/\S*) \| (SSR|SSG|CSR) \|/gm)]
const pages = readdirSync('pages', { recursive: true })
  .filter((name) => name.endsWith('.vue'))
  .map(
    (name) =>
      '/' +
      name
        .replaceAll('\\', '/')
        .replace(/\.vue$/, '')
        .replace(/(^|\/)index$/, ''),
  )
assert.deepEqual(routes.map((r) => r[1]).sort(), pages.sort(), 'README sayfa listesi')
const compared = [...inventory.matchAll(/^\| \d\d \| (\/\S*) \| (Görsel|Kısmi|Yerel) \|/gm)]
assert.deepEqual(compared.map((r) => r[1]).sort(), pages, 'Ekran tablosu')
const counts = Object.fromEntries(
  ['SSR', 'SSG', 'CSR'].map((mode) => [mode, routes.filter((row) => row[2] === mode).length]),
)
assert.ok(counts.SSR >= 6 && counts.SSG >= 4 && counts.CSR >= 2)
assert.ok(guide.includes(counts.SSG + ' bilgi rotası'), 'README statik sayfa sayısı')
const log = [...text('AI-LOG.md').matchAll(/^(?:\*\*|\| )(\d+) (?:·|\|)/gm)].map((row) =>
  Number(row[1]),
)
assert.ok(log.length >= 10)
assert.deepEqual(
  log,
  Array.from({ length: log.length }, (_, i) => i + 1),
  'AI günlüğü kayıt numaraları',
)
assert.ok(text('DENETIM.md').includes('| Yapay zekâ günlüğü | 10 | ' + log.length + ' |'))
// Projedeki ReportLab çıktısında her sayfanın bir /Page nesnesi bulunur.
const pdf = read('rapor.pdf').toString('latin1')
assert.ok(pdf.startsWith('%PDF-') && pdf.trimEnd().endsWith('%%EOF'), 'PDF dosyası')
assert.equal((pdf.match(/\/Type\s*\/Page\b/g) ?? []).length, 2, 'Rapor sayfa sayısı')
const entries = readdirSync('.', { withFileTypes: true })
const sources = entries
  .filter((entry) => !['node_modules', 'dist', 'coverage', 'public'].includes(entry.name))
  .filter((entry) => !entry.name.startsWith('.'))
  .flatMap((entry) =>
    entry.isDirectory()
      ? readdirSync(entry.name, { recursive: true }).map((file) => entry.name + '/' + file)
      : entry.name,
  )
  .filter((file) => /\.(ts|vue)$/.test(file))
for (const file of sources) {
  const src = text(file)
  assert.doesNotMatch(src, /\bany\b/, file + ' içinde açık any')
  if (file.endsWith('.vue')) assert.match(src, /<script setup lang="ts">/, file)
}
const result = spawnSync(
  process.execPath,
  ['node_modules/vitest/vitest.mjs', 'run', '--reporter=json'],
  { encoding: 'utf8' },
)
if (result.status !== 0) throw Error(result.stderr || result.stdout || 'Vitest çalışmadı')
const tests = JSON.parse(result.stdout)
assert.ok(tests.success && tests.numPassedTests === tests.numTotalTests)
assert.ok(guide.includes(tests.numPassedTests + ' Vitest testi'), 'README test sayısı')
console.log(
  'Sayfa sayısı',
  pages.length,
  counts,
  'Testler',
  tests.numPassedTests,
  'Günlük',
  log.length,
  'Vue dosyaları',
  sources.filter((file) => file.endsWith('.vue')).length,
  'Rapor 2 sayfa',
)
if (includeVideo) {
  const video = existsSync('Demo.mp4') ? 'Demo.mp4' : '../Demo.mp4'
  const data = read(video)
  const movie = data.indexOf('mvhd')
  assert.ok(movie > 0, 'MP4 başlığı bulunamadı')
  const long = data[movie + 4] === 1
  const offset = movie + (long ? 24 : 16)
  const duration =
    (long ? Number(data.readBigUInt64BE(offset + 4)) : data.readUInt32BE(offset + 4)) /
    data.readUInt32BE(offset)
  assert.ok(Number.isFinite(duration) && duration > 0, 'MP4 süresi')
  console.log('MP4 uzunluğu', duration.toFixed(1), 'saniye. Sunum hedefi 450 saniye.')
  if (Math.round(duration) !== 450) {
    console.warn('Kayıt süresi 7 dakika 30 saniyeden farklı. Sunumun süresini ve içeriğini kontrol edin.')
    process.exitCode = 1
  }
} else {
  console.log('Yalnız kaynaklar denetlendi. Kayıt süresi için --video kullanın.')
}
