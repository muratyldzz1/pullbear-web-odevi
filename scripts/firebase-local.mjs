// Gerçek Firebase yapılandırması gerektirmeyen ders denemesi.
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { createServer } from 'node:net'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const check = process.argv[2] === 'check'
const java = spawnSync('java', ['-version'], { encoding: 'utf8' })
const version = Number((java.stderr || '').match(/version "(\d+)/)?.[1])
if (java.status !== 0 || !(version >= 21)) {
  console.error('Firebase denemesi için JDK 21 veya üzeri gerekiyor. Yerel mağaza için npm run dev kullanın.')
  process.exit(1)
}
for (const port of [9099, 8080]) {
  await new Promise((resolve) => {
    const server = createServer()
    server.once('error', () => {
      console.error(port + ' portu kullanılıyor. Diğer emülatörü kapatıp tekrar deneyin.')
      process.exit(1)
    })
    server.listen(port, '127.0.0.1', () => server.close(resolve))
  })
}
const script = check ? 'verify-firebase.mjs' : 'emulator-demo.mjs'
const args = [
  'emulators:exec', '--project', 'demo-pullbear', '--only', 'auth,firestore',
  'node scripts/' + script,
]
const options = { stdio: 'inherit', env: { ...process.env, FIREBASE_CLI_DISABLE_UPDATE_CHECK: '1' } }
const npm = process.env.npm_execpath
const local = process.platform !== 'win32' &&
  spawnSync('firebase', ['--version'], { encoding: 'utf8' }).stdout?.trim() === '14.24.2'
if (!local && !npm) throw Error('Bu komutu npm run ile çalıştırın.')
const run = local
  ? spawnSync('firebase', args, options)
  : spawnSync(process.execPath, [
      npm, 'exec', '--yes', '--package=firebase-tools@14.24.2', '--', 'firebase', ...args,
    ], options)
if (run.error) throw run.error
process.exitCode = run.status ?? 1
