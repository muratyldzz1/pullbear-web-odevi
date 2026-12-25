// Yalnızca Firebase CLI tarafından başlatılan yalıtılmış örnek proje.
if (!process.env.FIRESTORE_EMULATOR_HOST || !process.env.FIREBASE_AUTH_EMULATOR_HOST)
  throw Error('Önce Auth ve Firestore emülatörlerini başlat.')
process.env.NUXT_PUBLIC_EMULATOR = '1'
process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID = 'demo-pullbear'
process.env.NUXT_PUBLIC_FIREBASE_API_KEY = 'demo-only'
process.env.NUXT_PUBLIC_FIREBASE_APP_ID = 'demo-app'
process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN = 'localhost'
process.env.NUXT_PUBLIC_REFERENCE = '0'
await import('./verify-firebase.mjs')
process.argv[2] = 'dev'
await import('./start.mjs')
