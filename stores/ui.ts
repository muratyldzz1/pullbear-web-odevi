import type { Panel, Product, Address, Gender, CartItem } from '~/types'
export const useUiStore = defineStore('ui', () => {
  const panel = ref<Panel>(''),
    added = ref<CartItem>(),
    quick = ref<Product>(),
    stock = ref<{ item: Product; selected: string }>(),
    editing = ref<Address>(),
    notice = ref(''),
    gender = ref<Gender>('kadin')
  const promo = ref(true),
    large = ref(false),
    contrast = ref(false)
  let timer: ReturnType<typeof setTimeout>
  function toast(message: string) {
    notice.value = message
    clearTimeout(timer)
    timer = setTimeout(() => (notice.value = ''), 3200)
  }
  function open(value: Panel) {
    added.value = undefined
    panel.value = value
  }
  function preview(p: Product) {
    quick.value = p
    open('quick')
  }
  function detail(panel: 'sizes' | 'shipping' | 'stores', item: Product, selected: string) {
    stock.value = { item, selected }
    open(panel)
  }
  function address(a?: Address) {
    editing.value = a
    open('address')
  }
  return {
    panel,
    notice,
    added,
    quick,
    stock,
    detail,
    editing,
    gender,
    promo,
    large,
    contrast,
    toast,
    open,
    preview,
    address,
  }
})
