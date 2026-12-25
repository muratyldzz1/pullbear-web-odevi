import type { Product } from '~/types'

export function useProduct(id: string) {
  const baseURL = useRuntimeConfig().public.apiBase
  const path = '/products/' + encodeURIComponent(id)
  return useAsyncData('product:' + id, async () => {
    const p = await $fetch<Product>(path, { baseURL })
    const similar = await $fetch<Product[]>(path + '/similar', { baseURL })
    const picks = await $fetch<{ items: Product[] }>('/products', {
      baseURL,
      query: { gender: p.gender, limit: 32 },
    })
    const look = picks.items
      .filter((x) => x.category !== p.category && !similar.some((s) => s.id === x.id))
      .slice(0, 4)
    return { p, similar, look }
  })
}
