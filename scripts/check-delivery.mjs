import assert from 'node:assert/strict'
import { existsSync, readFileSync as read, readdirSync, statSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
// Git kopyasında video kökte, UBS tesliminde kaynak klasörünün yanındadır.
const video = existsSync('Demo.mp4') ? 'Demo.mp4' : '../Demo.mp4'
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
  video,
  'Demo.srt',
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
// Bu projenin MP4 dosyasındaki standart mvhd kutusundan süreyi oku.
const data = read(video)
const movie = data.indexOf('mvhd')
assert.ok(movie > 0, 'MP4 başlığı bulunamadı')
const long = data[movie + 4] === 1
const offset = movie + (long ? 24 : 16)
const duration =
  (long ? Number(data.readBigUInt64BE(offset + 4)) : data.readUInt32BE(offset + 4)) /
  data.readUInt32BE(offset)
assert.ok(duration >= 180 && duration <= 300, 'Video 3–5 dakika olmalı')
const times = [...text('Demo.srt').matchAll(/--> (\d\d):(\d\d):(\d\d),(\d\d\d)/g)]
const last = times.at(-1)
assert.ok(
  last &&
    Math.abs(
      3600 * Number(last[1]) +
        60 * Number(last[2]) +
        Number(last[3]) +
        Number(last[4]) / 1000 -
        duration,
    ) < 0.1,
  'Altyazı süresi',
)
assert.ok(
  guide.includes(
    Math.floor(duration / 60) + ' dakika ' + Math.round(duration % 60) + ' saniyelik demo',
  ),
  'README video süresi',
)
assert.ok(guide.includes(times.length + ' sahne'), 'README sahne sayısı')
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
  'Video',
  duration,
  'saniye',
  times.length,
  'sahne',
)
