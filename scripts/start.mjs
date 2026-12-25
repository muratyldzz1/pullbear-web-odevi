import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
if (existsSync('.env')) process.loadEnvFile()
const mode = process.argv[2]
const env = {
  ...process.env,
  NUXT_TELEMETRY_DISABLED: '1',
  HOST: '127.0.0.1',
  PORT: process.env.PORT || '3000',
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
  for (let i = 0; i < 80 && !running; i++) {
    await new Promise((r) => setTimeout(r, 125))
    if (api.exitCode !== null) throw Error('3001 portunu kontrol et.')
    running = await fetch('http://127.0.0.1:3001/health')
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
    process.exitCode = code ?? 0
  })
} catch (e) {
  stop()
  throw e
}
