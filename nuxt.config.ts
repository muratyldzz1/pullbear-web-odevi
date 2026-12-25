import type { NitroConfig } from 'nitropack'
import { fileURLToPath } from 'node:url'
const group = (routes: string[], rules: { ssr?: boolean; prerender?: boolean }) =>
  Object.fromEntries(routes.map((path) => [path, rules]))
const nitro = {
  publicAssets:
    process.env.NUXT_PUBLIC_REFERENCE === '1'
      ? [
          {
            dir: fileURLToPath(new URL('../Karsilastirma/', import.meta.url)),
            baseURL: '/yerel',
            maxAge: 0,
          },
        ]
      : [],
  prerender: {
    crawlLinks: false,
    failOnError: true,
    routes:
      process.env.PB_STATIC === '1'
        ? ['/', '/kadin', '/erkek', '/kategori/yeni', '/markalar', '/magazalar']
        : [],
  },
} satisfies NitroConfig
export default defineNuxtConfig({
  compatibilityDate: '2025-09-01',
  devtools: { enabled: false },
  hooks: {
    'vite:extendConfig'(config, { isServer, isClient }) {
      // İlk çalıştırmada manifesti Nitro üretir. Giriş dosyalarını Nuxt, derleme bitince hazırlar.
      if (config.server?.warmup) config.server.warmup = {}
      // Tarayıcı canlı yenilemeyi Nuxt üzerinden alır. Ayrı SSR sunucusu ikinci bir port açmasın.
      if (isServer && !isClient && config.server) config.server.ws = false
    },
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('/@firebase/firestore/')) return 'firebase-firestore'
            if (id.includes('/@firebase/auth/')) return 'firebase-auth'
          },
        },
      },
    },
  },
  modules: ['@pinia/nuxt'],
  typescript: { strict: true },
  components: [{ path: '~/components', pathPrefix: false }],
  css: ['~/assets/style.css'],
  app: {
    head: { htmlAttrs: { lang: 'tr' }, link: [{ rel: 'icon', href: '/icon.svg' }] },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  runtimeConfig: {
    public: {
      apiBase: 'http://127.0.0.1:3001',
      siteUrl: 'http://127.0.0.1:3000',
      reference: '0',
      firebaseApiKey: '',
      firebaseProjectId: '',
      firebaseAuthDomain: '',
      firebaseAppId: '',
      emulator: '0',
    },
  },
  routeRules: {
    ...group(
      [
        '/',
        '/kadin',
        '/erkek',
        '/kategori/**',
        '/arama',
        '/urun/**',
        '/marka/**',
        '/kampanya/**',
        '/magazalar',
        '/markalar',
      ],
      { ssr: true },
    ),
    ...group(
      [
        '/hakkimizda',
        '/yardim',
        '/hizmetler',
        '/magaza-fisi',
        '/uygulama',
        '/cerez-politikasi',
        '/yapay-zeka',
        '/iletisim',
        '/gizlilik',
        '/iade',
        '/kosullar',
        '/hediye-karti',
        '/teslimat',
      ],
      { prerender: true },
    ),
    ...group(
      [
        '/sepet',
        '/odeme/**',
        '/onay/**',
        '/hesabim',
        '/hesabim/**',
        '/giris',
        '/kayit',
        '/sifremi-unuttum',
        '/favoriler',
      ],
      { ssr: false },
    ),
  },
  nitro,
  sourcemap: { server: false, client: false },
})
