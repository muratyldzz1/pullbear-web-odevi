import type { Order } from '~/types'
export function useCheckout() {
  const auth = useAuthStore(),
    cart = useCartStore(),
    { $account } = useNuxtApp()
  const address = computed(
    () => cart.guestAddress ?? auth.addresses.find((a) => a.id === cart.addressId),
  )
  const busy = ref(false),
    error = ref('')
  async function finish() {
    if (!address.value || !cart.items.length || !cart.readyToShip || busy.value) return
    busy.value = true
    const order: Order = {
      id: 'PB' + Date.now().toString().slice(-9),
      date: new Date().toISOString().slice(0, 10),
      address: { ...address.value },
      items: cart.items.map((r) => ({ ...r })),
      shipping: cart.shipping,
      ...(cart.collecting ? { pickup: cart.pickup } : {}),
      fee: cart.fee,
      total: cart.total,
      status: 'Hazırlanıyor',
    }
    if (!auth.user) {
      cart.guestOrder = order
      cart.clear()
      await navigateTo('/onay/' + order.id, { replace: true })
      return
    }
    const previous = cart.items
    auth.orders.unshift(order)
    cart.items = []
    try {
      await $account.save()
    } catch {
      auth.orders.shift()
      cart.items = previous
      busy.value = false
      error.value = 'Sipariş kaydedilemedi, tekrar dene.'
      return
    }
    cart.clear()
    await navigateTo('/onay/' + order.id, { replace: true })
  }
  return { address, busy, finish, error }
}
