import { createServer } from 'node:net'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
if (existsSync('.env')) process.loadEnvFile()
const requested = process.argv[2]
// The local course pack ships separately from the public Git repository.
const packed = existsSync('public/yerel/selection.json')
const comparison = !packed && process.env.NUXT_PUBLIC_REFERENCE === '1'
if (packed) process.env.NUXT_PUBLIC_REFERENCE = 'local'
// Önceden derlenmiş bilgi sayfaları ders projesinin ayarlarını içerir.
// Ayrı karşılaştırma her zaman kendi ortamında, statik çıktı kullanmadan açılır.
const mode = comparison && requested === 'preview' ? 'dev' : requested
if (comparison && mode !== 'dev')
  throw Error('Karşılaştırma yalnız yerel geliştirme modunda açılır.')
if (comparison && !existsSync('../Karsilastirma/selection.json')) {
  throw Error(
    'Karşılaştırma dosyaları bulunamadı. Normal mod için NUXT_PUBLIC_REFERENCE değişkenini kaldır.',
  )
}
const port = process.env.PORT || (comparison ? '3100' : '3000')
const apiPort = process.env.PB_API_PORT || (comparison ? '3101' : '3001')
const ports = [port, apiPort].map(Number)
if (ports.some((n) => !Number.isInteger(n) || n < 1 || n > 65535) || new Set(ports).size !== 2)
  throw Error('Web ile katalog için iki farklı geçerli port seç.')
// Açık bir önizlemenin /health yanıtını yeni katalog süreciyle karıştırma.
await new Promise((resolve, reject) => {
  const probe = createServer()
  probe.once('error', () => reject(Error(apiPort + ' portu kullanılıyor. Önce diğer kataloğu durdurun.')))
  probe.listen(Number(apiPort), '127.0.0.1', () => probe.close(resolve))
})
const apiUrl = 'http://127.0.0.1:' + apiPort
const env = {
  ...process.env,
  NUXT_TELEMETRY_DISABLED: '1',
  PB_STATIC: mode === 'generate' ? '1' : '0',
  HOST: '127.0.0.1',
  PORT: port,
  PB_API_PORT: apiPort,
  NUXT_PUBLIC_API_BASE:
    comparison || process.env.PB_API_PORT ? apiUrl : process.env.NUXT_PUBLIC_API_BASE || apiUrl,
  NUXT_PUBLIC_SITE_URL:
    comparison || process.env.PORT
      ? 'http://127.0.0.1:' + port
      : process.env.NUXT_PUBLIC_SITE_URL || 'http://127.0.0.1:' + port,
}
// Yerel karşılaştırma ve emülatör, ders projesinin gerçek hesabını kullanmamalı.
if (comparison || env.NUXT_PUBLIC_EMULATOR === '1') {
  const fake = comparison ? '' : 'demo-pullbear'
  env.NUXT_PUBLIC_FIREBASE_PROJECT_ID = fake
  env.NUXT_PUBLIC_FIREBASE_API_KEY = comparison ? '' : 'demo-only'
  env.NUXT_PUBLIC_FIREBASE_APP_ID = comparison ? '' : 'demo-app'
  env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN = comparison ? '' : 'localhost'
  env.NUXT_PUBLIC_EMULATOR = comparison ? '0' : '1'
}
const start = (...args) => spawn(process.execPath, args, { stdio: 'inherit', env })
const api = start('--import', 'tsx', 'server-api/start.ts')
let web
function stop() {
  web?.kill()
  api.kill()
}
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, stop)
try {
  let running = false
  for (let i = 0; i < 240 && !running; i++) {
    await new Promise((r) => setTimeout(r, 125))
    if (api.exitCode !== null) throw Error(apiPort + ' portunu kontrol et.')
    running = await fetch(apiUrl + '/health', { signal: AbortSignal.timeout(1000) })
      .then((r) => r.ok)
      .catch(() => false)
  }
  if (!running) throw Error('Katalog başlatılamadı.')
  web =
    mode === 'preview'
      ? start('.output/server/index.mjs')
      : start(
          'node_modules/nuxt/bin/nuxt.mjs',
          mode,
          ...(mode === 'dev' ? ['--host', '127.0.0.1', '--port', env.PORT] : []),
        )
  api.on('exit', () => web.kill())
  web.on('exit', (code) => {
    api.kill()
    process.exitCode = code ?? 1
  })
} catch (e) {
  stop()
  throw e
}
