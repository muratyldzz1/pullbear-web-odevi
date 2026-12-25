const group = (routes: string[], rules: { ssr?: boolean; prerender?: boolean }) =>
  Object.fromEntries(routes.map((path) => [path, rules]))
export default defineNuxtConfig({
  compatibilityDate: '2025-09-01',
  devtools: { enabled: false },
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
  nitro: { prerender: { crawlLinks: false, failOnError: true } },
  sourcemap: { server: false, client: false },
})
