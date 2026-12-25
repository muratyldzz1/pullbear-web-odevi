export default defineNuxtRouteMiddleware((to) => {
  const cart = useCartStore()
  if (to.path.startsWith('/odeme/') && cart.guestAddress) return
  if (to.path.startsWith('/onay/') && cart.guestOrder?.id === to.params.id) return
  if (import.meta.client && !useAuthStore().user)
    return navigateTo({ path: '/giris', query: { sonra: to.fullPath } })
})
