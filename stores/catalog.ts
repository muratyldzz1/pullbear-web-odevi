import type { Catalog } from '~/types'
export const useCatalogStore = defineStore('catalog', () => {
  const data = shallowRef<Catalog>(),
    error = ref(false)
  const api = useRuntimeConfig().public.apiBase
  async function load() {
    error.value = false
    try {
      data.value = await $fetch<Catalog>('/catalog', { baseURL: api })
    } catch {
      error.value = true
    }
  }
  return { data, load, error }
})
