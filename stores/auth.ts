import type { Profile, Order, Address, Review, Personal } from '~/types'
export const useAuthStore = defineStore('auth', () => {
  const user = ref<Profile>(),
    orders = ref<Order[]>([]),
    addresses = ref<Address[]>([]),
    reviews = ref<Review[]>([]),
    ready = ref(false),
    issue = ref(''),
    busy = ref(false)
  const cart = useCartStore(),
    fav = useFavoritesStore()
  function restore(data?: Partial<Personal>, merge = false) {
    const guest = merge && !user.value
    cart.guestAddress = undefined
    cart.guestOrder = undefined
    if (!guest) cart.coupon = false
    user.value = data?.profile
    addresses.value = data?.addresses || []
    orders.value = data?.orders || []
    reviews.value = data?.reviews || []
    cart.items = mergeLines(data?.cart || [], guest ? cart.items : [])
    fav.items = [
      ...new Map(
        [...(data?.favorites || []), ...(guest ? fav.items : [])].map((p) => [p.id, p]),
      ).values(),
    ]
    cart.addressId = addresses.value[0]?.id || ''
    cart.shipping = ''
    cart.pickup = ''
  }
  function snapshot(): Personal | undefined {
    if (!user.value) return
    return {
      profile: user.value,
      cart: cart.items,
      favorites: fav.items,
      addresses: addresses.value,
      orders: orders.value,
      reviews: reviews.value,
    }
  }
  return { user, orders, addresses, reviews, ready, busy, issue, restore, snapshot }
})
