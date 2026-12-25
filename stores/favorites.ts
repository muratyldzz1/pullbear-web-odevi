import type { Product } from '~/types'
export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<Product[]>([])
  function has(p: Product) {
    return items.value.some((x) => x.id === p.id)
  }
  function toggle(p: Product) {
    items.value = has(p) ? items.value.filter((x) => x.id !== p.id) : [p, ...items.value]
    useUiStore().toast(has(p) ? 'İstek listene eklendi' : 'İstek listenden çıkarıldı')
  }
  return { items, has, toggle }
})
