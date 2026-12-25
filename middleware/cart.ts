export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return
  const cart = useCartStore()
  if (!cart.items.length) return navigateTo('/sepet')
  if (
    to.path !== '/odeme/adres' &&
    !cart.guestAddress &&
    !useAuthStore().addresses.some((x) => x.id === cart.addressId)
  )
    return navigateTo('/odeme/adres')
  if (to.path === '/odeme/odeme' && !cart.readyToShip) return navigateTo('/odeme/kargo')
})
