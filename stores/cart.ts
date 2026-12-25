import type { Product, CartItem, Address, Order } from '~/types'
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]),
    addressId = ref(''),
    shipping = ref(''),
    pickup = ref('')
  const guestAddress = ref<Address>(),
    guestOrder = ref<Order>(),
    coupon = ref(false)
  function startGuest() {
    guestAddress.value = {
      id: 'demo',
      name: 'Deniz Örnek',
      title: 'Örnek adres',
      phone: '05000000000',
      line: 'Örnek Mahallesi, Deneme Sokak No. 1',
      district: 'Kadıköy',
      city: 'İstanbul',
    }
    addressId.value = 'demo'
  }
  function resize(row: CartItem, size: string) {
    if (!row.product.sizes.includes(size) || row.size === size) return
    const rest = items.value.filter((r) => lineKey(r) !== lineKey(row))
    items.value = mergeLines(rest, [{ ...row, size }])
  }
  function choose(method: string) {
    if (shipping.value !== method) pickup.value = ''
    shipping.value = method
  }
  const collecting = computed(() => ['Mağazadan teslim', 'Teslimat noktası'].includes(shipping.value))
  const readyToShip = computed(() => Boolean(shipping.value && (!collecting.value || pickup.value)))
  const money = computed(() => totals(items.value, coupon.value))
  const fee = computed(() => (shipping.value === 'Hızlı teslimat' ? 99 : 0))
  const total = computed(() => money.value.net + fee.value)
  function add(product: Product, size: string) {
    if (!product.sizes.includes(size)) return
    items.value = mergeLines(items.value, [{ product, qty: 1, size }])
    const ui = useUiStore()
    ui.open('cart')
    ui.added = { product, qty: 1, size }
  }
  function change(row: CartItem, qty: number) {
    if (qty > 0) row.qty = Math.min(qty, 9)
    else items.value = items.value.filter((r) => lineKey(r) !== lineKey(row))
    if (!items.value.length) clear()
  }
  function clear() {
    guestAddress.value = undefined
    coupon.value = false
    items.value = []
    addressId.value = ''
    shipping.value = ''
    pickup.value = ''
  }
  return {
    items,
    guestAddress,
    guestOrder,
    startGuest,
    choose,
    resize,
    coupon,
    money,
    add,
    change,
    clear,
    addressId,
    shipping,
    pickup,
    collecting,
    readyToShip,
    fee,
    total,
  }
})
