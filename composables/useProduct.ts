import type { Product } from '~/types'

export function useProduct(id: string) {
  const baseURL = useRuntimeConfig().public.apiBase
  const path = '/products/' + encodeURIComponent(id)
  return useAsyncData('product:' + id, async () => {
    const p = await $fetch<Product>(path, { baseURL })
    const similar = await $fetch<Product[]>(path + '/similar', { baseURL })
    return { p, similar }
  })
}
