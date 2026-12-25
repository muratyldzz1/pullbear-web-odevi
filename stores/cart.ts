import type { Product, CartItem } from '~/types'
export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]),
    addressId = ref(''),
    shipping = ref(''),
    pickup = ref('')
  const collecting = computed(() => shipping.value === 'Mağazadan teslim')
  const readyToShip = computed(() => Boolean(shipping.value && (!collecting.value || pickup.value)))
  const money = computed(() => totals(items.value))
  const fee = computed(() => (shipping.value === 'Hızlı teslimat' ? 99 : 0))
  const total = computed(() => money.value.net + fee.value)
  function add(product: Product, size: string) {
    if (!product.sizes.includes(size)) return
    items.value = mergeLines(items.value, [{ product, qty: 1, size }])
    useUiStore().open('cart')
  }
  function change(row: CartItem, qty: number) {
    if (qty > 0) row.qty = Math.min(qty, 9)
    else items.value = items.value.filter((r) => lineKey(r) !== lineKey(row))
  }
  function clear() {
    items.value = []
    addressId.value = ''
    shipping.value = ''
    pickup.value = ''
  }
  return {
    items,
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
