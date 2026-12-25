import type { Panel, Product, Address, Gender } from '~/types'
export const useUiStore = defineStore('ui', () => {
  const panel = ref<Panel>(''),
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
