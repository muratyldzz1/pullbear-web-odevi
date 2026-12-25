import type { Personal, Product } from '~/types'
export default defineNuxtPlugin(async (nuxt) => {
  const cfg = useRuntimeConfig().public,
    auth = useAuthStore(),
    cart = useCartStore(),
    fav = useFavoritesStore(),
    ui = useUiStore()
  const emulator = String(cfg.emulator) === '1',
    offline = !cfg.firebaseApiKey && !emulator
  const prefix = 'pb-' + cfg.reference + '-',
    guestKey = prefix + 'guest',
    session = prefix + 'uid'
  let remote: Awaited<ReturnType<typeof import('~/utils/cloud').cloud>> | undefined
  const read = (uid: string) =>
    remote
      ? remote.read(uid)
      : Promise.resolve(JSON.parse(localStorage.getItem(prefix + uid) || 'null') as Personal | null)
  let pending = Promise.resolve()
  function save() {
    const data = auth.snapshot()
    if (!data) {
      localStorage.setItem(guestKey, JSON.stringify({ cart: cart.items, favorites: fav.items }))
      return Promise.resolve()
    }
    const copy = JSON.parse(JSON.stringify(data)) as Personal
    pending = pending
      .catch(() => {})
      .then(async () => {
        if (remote) await remote.save(copy)
        else if (offline) localStorage.setItem(prefix + copy.profile.uid, JSON.stringify(copy))
      })
    return pending
  }
  async function enter(email: string, password: string, name = '') {
    const demo = email === 'demo@example.com'
    if (!offline && !remote) throw Error('Firebase bağlantısı kurulamadı.')
    const uid = remote ? await remote.login(email, password, !!name) : 'local-' + email
    let data = await read(uid)
    if (offline) {
      if (name && (data || demo)) throw Error('Bu adres kayıtlı.')
      if (password !== 'Demo1234' || (!name && !data && !demo))
        throw Error('Yerel kullanıcı veya örnek parola geçersiz.')
    }
    const profile = { uid, email, name: name || 'Deniz Örnek' }
    if (!data && demo) data = sample(profile, await $fetch<Product>(cfg.apiBase + '/products/1001'))
    auth.restore(data || { profile }, true)
    await save()
    if (offline) localStorage.setItem(session, uid)
    localStorage.removeItem(guestKey)
    ui.open('')
    ui.toast('Hoş geldin, ' + auth.user?.name)
  }
  async function logout() {
    await pending.catch(() => {})
    if (remote) await remote.logout()
    localStorage.removeItem(session)
    auth.restore()
    await navigateTo('/')
  }
  async function reset(email: string) {
    if (remote) await remote.reset(email)
    else if (!offline) throw Error('Bağlantı yok')
  }
  async function init() {
    try {
      if (!offline) {
        const { cloud } = await import('~/utils/cloud')
        remote = await cloud(
          {
            apiKey: cfg.firebaseApiKey || 'demo-only',
            projectId: cfg.firebaseProjectId || 'demo-pullbear',
            authDomain: cfg.firebaseAuthDomain,
            appId: cfg.firebaseAppId || 'demo-app',
          },
          emulator,
        )
      }
      const uid = remote ? remote.current() : localStorage.getItem(session)
      const data = uid ? await read(uid) : JSON.parse(localStorage.getItem(guestKey) || '{}')
      auth.restore(data || {})
      watch(
        () => [cart.items, fav.items, auth.user, auth.addresses, auth.orders, auth.reviews],
        () => {
          save().catch(() => {
            auth.issue = 'Değişiklikler kaydedilemedi.'
          })
        },
        { deep: true },
      )
    } catch {
      auth.issue = 'Hesap yüklenemedi. Bağlantıyı kontrol edip sayfayı yenile.'
    } finally {
      auth.ready = true
    }
  }
  // CSR geçiş korumaları ilk yönlendirmeden önce kullanıcıyı bilmelidir.
  // SSR sayfalarında alt bileşenler de bağlanana kadar sunucu durumunu koru.
  if (nuxt.payload.serverRendered) onNuxtReady(init)
  else await init()
  return { provide: { account: { enter, logout, reset, offline, save } } }
})
